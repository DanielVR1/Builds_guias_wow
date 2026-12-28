/*
 * Pruebas de las funciones de la web en un navegador de verdad: buscador, enlaces directos, compartir, copia de seguridad,
 * bocadillo de objeto, teclado, impresión, uso sin conexión, file:// y herramienta de publicación.
 *
 * Uso, desde la carpeta del proyecto (Node 22 o posterior y Google Chrome o Edge instalado):
 *   node tools/pruebas/pruebas-funciones.mjs              todas
 *   node tools/pruebas/pruebas-funciones.mjs bocadillo    solo las que llevan ese texto en el nombre
 *   node tools/pruebas/pruebas-funciones.mjs 1/3          la primera de tres partes (así las reparte comprobar.mjs)
 *
 * Las fichas de Wowhead se simulan: así el resultado no depende de su servidor. Sale con código 1 si algo falla.
 */
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { pathToFileURL } from "node:url";
import { open, ROOT } from "./navegador.mjs";

const part = /^(\d+)\/(\d+)$/.exec(process.argv[2] || ""), filter = part ? "" : (process.argv[2] || "").toLowerCase();
const tests = [];
const test = (name, fn) => tests.push([name, fn]);
const J = JSON.stringify;
const PAGES = ["index", "mapa", "talentos", "habilidades", "mascotas", "profesiones", "equipo", "mazmorras", "clase"];
const MAGO = "?clase=mago&rama=escarcha&faccion=alianza&raza=gnomo&nivel=34";
const web = await open();

const noErrors = p => assert.deepEqual(p.logs, []);
const type = (p, text) => p.eval(`(() => { const i = document.getElementById("srInput"); i.value = ${J(text)}; i.dispatchEvent(new Event("input", { bubbles: true })); })()`);
const results = p => p.eval(`[...document.querySelectorAll("#srList li")].map(l => [l.querySelector(".sr-type").textContent, l.querySelector("b").textContent, (l.querySelector("small") || {}).textContent || ""])`);
const openSearch = async p => { await p.key("k", { modifiers: 2, code: "KeyK" }); await p.until(`document.getElementById("dlgSearch").open && window.WF.profs && window.WF.pets && window.WF.legacy`); };
const visible = sel => `(() => { const e = ${sel}; if (!e) return false; const r = e.getBoundingClientRect(); return r.height > 0 && r.bottom > 0 && r.top < innerHeight; })()`;

/* Responde por Wowhead. fn(id) devuelve el objeto JSON, o null para simular que no hay conexión. */
async function mockWowhead(p, fn) {
  p.asked = [];
  await p.send("Network.setBypassServiceWorker", { bypass: true });
  await p.send("Fetch.enable", { patterns: [{ urlPattern: "https://nether.wowhead.com/*" }] });
  p.onFetch = async e => {
    const id = /item\/(\d+)/.exec(e.request.url)[1], res = fn(id);
    p.asked.push(e.request.url);
    if (!res) return p.send("Fetch.failRequest", { requestId: e.requestId, errorReason: "InternetDisconnected" });
    return p.send("Fetch.fulfillRequest", { requestId: e.requestId, responseCode: 200, responseHeaders: [{ name: "Access-Control-Allow-Origin", value: "*" }, { name: "Content-Type", value: "application/json" }], body: Buffer.from(J(res)).toString("base64") });
  };
}
const hover = async (p, sel) => {
  const r = await p.eval(`(() => { const e = ${sel}; e.scrollIntoView({ block: "center", behavior: "instant" }); const r = e.getBoundingClientRect(); return [r.left + 5, r.top + r.height / 2]; })()`);
  await p.send("Input.dispatchMouseEvent", { type: "mouseMoved", x: 1, y: 1 });
  await p.send("Input.dispatchMouseEvent", { type: "mouseMoved", x: r[0], y: r[1] });
};
const tip = `document.getElementById("objTip")`;
const FICHA = { name: "Cinturón de Arugal", quality: 3, icon: "inv_belt_10", tooltip: '<table><tr><td><b class="q3">Cinturón de Arugal</b><span class="q"><br>Nivel de objeto 29</span><br>Se liga al recogerlo<table width="100%"><tr><td>Cintura</td><th><span class="q1">Tela</span></th></tr></table><span>26 armadura</span><br><span>+10 intelecto</span><img src=x onerror="window.__xss=1"><script>window.__xss=1</' + 'script></td></tr></table><table><tr><td>Necesitas ser de nivel 23<br><span class="q2">Equipar: prueba de efecto.</span><div class="whtt-sellprice">Precio de venta: <span class="moneysilver">8</span> <span class="moneycopper">91</span></div></td></tr></table>' };

/* ---------- Base ---------- */

test("URL manipulada: carga una clase válida", async p => {
  for (const q of ["?clase=constructor", "?clase=mago&rama=constructor&faccion=__proto__&raza=toString&nivel=-9", "?nivel=999", "#%E0%A4%A"]) {
    await p.goto("talentos.html" + q);
    noErrors(p);
    assert.equal(await p.eval(`WF.core.has(WF.classes, WF.core.state.cls) && WF.core.has(WF.core.cls().specs, WF.core.state.spec) && WF.core.state.level >= 1 && WF.core.state.level <= 60`), true, q);
  }
});

test("Error al pintar: se avisa y el resto se pinta", async p => {
  await p.goto("index.html" + MAGO);
  await p.eval(`WF.core.onRender(() => { if (WF.core.state.level === 35) throw new Error("fallo de prueba"); }); WF.core.setLevel(35)`);
  assert.equal(await p.eval(`!document.getElementById("renderError").hidden && document.getElementById("levelNum").textContent`), "35");
  await p.eval(`WF.core.setLevel(36)`);
  assert.equal(await p.eval(`document.getElementById("renderError").hidden`), true);
  assert.match(p.logs.join(), /fallo de prueba/);
});

test("Teclado en la barra: un alto por grupo y el foco se conserva", async p => {
  await p.goto("index.html" + MAGO);
  assert.deepEqual(await p.eval(`["cbClass","cbSpec","cbFaction"].map(g => document.querySelectorAll("#" + g + ' [tabindex="0"]').length)`), [1, 1, 1]);
  await p.eval(`document.querySelector('#cbClass [aria-checked="true"]').focus()`);
  await p.key("ArrowRight");
  assert.deepEqual(await p.eval(`[WF.core.state.cls, document.activeElement.dataset.cls]`), ["brujo", "brujo"]);
  await p.eval(`document.querySelector('#cbSpec [tabindex="-1"]').focus(); document.activeElement.click()`);
  assert.equal(await p.eval(`document.activeElement.dataset.spec === WF.core.state.spec`), true);
});

test("Teclado en los selectores de las páginas: flechas y un alto por grupo", async p => {
  const stops = id => p.eval(`document.querySelectorAll('${id} [role="radio"][tabindex="0"]').length`);
  const picked = id => p.eval(`(() => { const e = document.querySelector('${id} [aria-checked="true"]'); return [e.textContent.trim(), e === document.activeElement]; })()`);
  for (const [page, id] of [["talentos", "#talModes"], ["mapa", "#mapViews"], ["habilidades", "#skRange"]]) {
    await p.goto(page + ".html" + MAGO);
    assert.equal(await stops(id), 1, page);
    await p.eval(`document.querySelector('${id} [aria-checked="true"]').focus()`);
    const [before] = await picked(id);
    await p.key("ArrowRight");
    const [after, focused] = await picked(id);
    assert.ok(after !== before && focused, page + ": " + before + " → " + after);
    assert.equal(await stops(id), 1, page);
    await p.key("ArrowLeft");
    assert.equal((await picked(id))[0], before, page);
  }
  noErrors(p);
});

test("Druida: Combate feral se elige entre DPS y tanque", async p => {
  const now = () => p.eval(`[WF.core.state.spec, new URLSearchParams(location.search).get("rama"), document.getElementById("talSpecName").textContent, document.querySelector('#talRoles [aria-checked="true"]').textContent, [...document.querySelectorAll(".tree-pts b")].map(b => b.textContent).join("/")]`);
  /* Un enlace antiguo (rama=feral) sigue abriendo el DPS. */
  await p.goto("talentos.html?clase=druida&rama=feral&faccion=horda&raza=tauren&nivel=60");
  assert.deepEqual((await now()).slice(0, 4), ["feral", "feral", "Druida de Combate feral (DPS)", "DPS en forma felina"]);
  await p.eval(`document.querySelector('#talRoles [data-role="feraltanque"]').click()`);
  assert.deepEqual((await now()).slice(0, 4), ["feraltanque", "feraltanque", "Druida de Combate feral (tanque)", "Tanque en forma de oso"]);
  assert.equal(await p.eval(`document.activeElement.dataset.role`), "feraltanque");
  await p.key("ArrowLeft");
  assert.deepEqual(await p.eval(`[WF.core.state.spec, document.activeElement.dataset.role]`), ["feral", "feral"]);
  /* Cada papel tiene su reparto, su equipo y sus habilidades. */
  const gear = async s => { await p.goto("equipo.html?clase=druida&rama=" + s + "&faccion=horda&raza=tauren&nivel=55"); return p.eval(`document.getElementById("main").innerText`); };
  assert.match(await gear("feral"), /demosaurio/);
  assert.ok(!/demosaurio/.test(await gear("feraltanque")));
  assert.deepEqual(await p.eval(`["shred", "enrage"].map(k => WF.core.prioOf(WF.trainer.druida.info[k], 40))`), ["util", "clave"]);
  /* El selector solo sale donde hace falta. */
  for (const q of ["?clase=druida&rama=equilibrio", "?clase=mago&rama=fuego"]) {
    await p.goto("talentos.html" + q);
    assert.equal(await p.eval(`document.getElementById("talRoles").hidden`), true, q);
  }
  noErrors(p);
});

test("Legado: reparto por rama, puntos y objetivo, y se recuerda", async p => {
  const read = () => p.eval(`({ open: !document.getElementById("viewLegacy").hidden, pts: parseInt(document.querySelector("#lgPts").lastChild.previousSibling.textContent), max: [...document.querySelectorAll("#lgTrees .st-max")].map(b => b.dataset.lg), next: document.getElementById("lgNext").textContent })`);
  await p.goto("talentos.html?clase=druida&rama=feral&nivel=45#legado");
  let r = await read();
  assert.ok(r.open, "el ancla abre la vista");
  assert.equal(r.pts, 7, "un primer personaje a 45 lleva 7 puntos");
  assert.deepEqual(r.max, ["rested"]);
  assert.match(r.next, /Talentoso \(3\/5\)/);
  assert.equal(await p.eval(`document.querySelector("#lgBody .is-now").cells[0].textContent`), "45");
  assert.ok(await p.eval(`[...document.querySelectorAll("#lgBody table")].every(t => t.offsetWidth > 1000)`), "las tablas ocupan el ancho");
  /* De 5 a 6 puntos cambia el reparto y hay que reiniciar. */
  await p.eval(`document.getElementById("lgLess").click(); document.getElementById("lgLess").click()`);
  r = await read();
  assert.deepEqual([r.pts, r.max], [5, ["gourmand"]]);
  assert.match(r.next, /reinicia y pon Bien descansado 5\/5 y Talentoso 1\/5/);
  await p.eval(`document.querySelectorAll('#lgBody [data-pts="16"]')[0].click()`);
  assert.deepEqual((await read()).max, ["rested", "talented", "gourmand"]);
  /* Los puntos son de la cuenta; el reparto, de la rama. */
  await p.eval(`document.querySelector('#cbClass [data-cls="paladin"]').click(); WF.core.setSpec("ret")`);
  r = await read();
  assert.deepEqual([r.pts, r.max], [16, ["rested", "talented", "thrill"]]);
  /* Un Guerrero no gasta componentes de vendedor. */
  await p.eval(`document.querySelector('#lgGoals [data-goal="mazmorras"]').click()`);
  assert.ok((await read()).max.includes("reagent"));
  await p.eval(`document.querySelector('#cbClass [data-cls="guerrero"]').click()`);
  assert.ok(!(await read()).max.includes("reagent"));
  await p.goto("talentos.html?clase=guerrero&nivel=20#legado:honor");
  assert.equal(await p.eval(`[document.activeElement.dataset.lg, document.querySelector('#lgGoals [aria-checked="true"]').dataset.goal].join()`), "honor,mazmorras");
  assert.equal(await p.eval(`document.getElementById("lgTip").hidden`), false);
  await p.eval(`document.getElementById("lgAuto").click()`);
  assert.equal((await read()).pts, 2);
  noErrors(p);
});

test("Talentos de clase y de Legado: menú desplegable, selector y dirección", async p => {
  const now = () => p.eval(`[document.getElementById("viewLegacy").hidden ? "clase" : "legado", document.getElementById("viewClass").hidden, location.hash, document.querySelector('#nav-talentos [aria-current]').dataset.hash, document.getElementById("tal-title").textContent]`);
  const menu = () => p.eval(`getComputedStyle(document.getElementById("nav-talentos")).visibility + document.querySelector(".nav-more").getAttribute("aria-expanded")`);
  /* Con teclado, desde otra página: abrir, cerrar con Escape y entrar en el Legado. */
  await p.goto("index.html?clase=cazador&nivel=30");
  assert.ok(await p.eval(`document.querySelector(".topbar-in").scrollWidth <= document.querySelector(".topbar-in").clientWidth && document.querySelector(".topbar").offsetHeight < 75`), "el menú cabe con el Cazador");
  await p.eval(`document.querySelector(".nav-more").focus()`);
  await p.key("Enter", { text: "\r" });
  await p.until(`getComputedStyle(document.getElementById("nav-talentos")).visibility === "visible"`);
  await p.key("Escape");
  await p.until(`getComputedStyle(document.getElementById("nav-talentos")).visibility === "hidden"`);
  assert.equal(await menu(), "hiddenfalse");
  await p.goto(await p.eval(`document.querySelector('#nav-talentos [data-hash="#legado"]').getAttribute("href")`));
  assert.deepEqual(await now(), ["legado", true, "#legado", "#legado", "Legado de Cazador de Bestias"]);
  /* En la misma página, el menú cambia de vista sin recargar. */
  await p.eval(`window.__same = 1; document.querySelector('#nav-talentos [data-hash="#clase"]').click()`);
  await p.until(`document.getElementById("viewLegacy").hidden`);
  assert.deepEqual((await now()).slice(0, 4), ["clase", false, "", "#clase"]);
  await p.eval(`document.querySelector('#nav-talentos [data-hash="#legado"]').click()`);
  await p.until(`!document.getElementById("viewLegacy").hidden`);
  assert.equal(await p.eval(`window.__same`), 1);
  /* El selector, con flechas, y el enlace a un talento de clase sale del Legado. */
  await p.eval(`document.getElementById("swLegacy").focus()`);
  await p.key("ArrowLeft");
  assert.deepEqual([(await now())[0], await p.eval(`document.activeElement.id`)], ["clase", "swClass"]);
  await p.key("ArrowRight");
  assert.deepEqual((await now()).slice(0, 3), ["legado", true, "#legado"]);
  await p.eval(`location.hash = "#talento:" + WF.talentTrees.cazador[0].talents[0].id`);
  await p.until(`document.getElementById("viewLegacy").hidden`);
  noErrors(p);
});

test("Legado en el Plan: cada reto a su nivel y las casillas guardadas no se mueven", async p => {
  await p.goto("index.html?clase=mago&rama=fuego&nivel=25");
  const steps = () => p.eval(`[...document.querySelectorAll("#steps input")].map(i => [+i.dataset.i, document.getElementById(i.id + "-t").textContent]).filter(x => /Reto de Legado/.test(x[1]))`);
  let s = await steps();
  assert.equal(s.length, 1);
  assert.match(s[0][1], /25 con tu primer Mago\. Pon el punto 3 en Emoción de la aventura \(3\/5\)/);
  assert.equal(s[0][0], await p.eval(`document.querySelectorAll("#steps input").length - 1`), "va el último de la numeración");
  await p.eval(`WF.core.setLevel(43)`);
  assert.match((await steps())[0][1], /Reinicia el Legado .* Bien descansado 5\/5 y Talentoso 1\/5/);
  await p.eval(`WF.core.setLevel(26)`);
  assert.equal((await steps()).length, 0);
  assert.match(await p.eval(`document.getElementById("legacy").textContent`), /Emoción de la aventura.*Punto 3 de 16/);
  noErrors(p);
});

test("Barra de personaje en una fila en el peor caso", async p => {
  await p.goto("index.html?clase=druida&rama=feraltanque&faccion=horda&raza=sky_h&nivel=60");
  assert.equal(await p.eval(`new Set([...document.querySelectorAll(".charbar-in > *")].map(e => Math.round(e.getBoundingClientRect().top))).size`), 1);
  assert.equal(await p.eval(`document.documentElement.scrollWidth <= innerWidth`), true);
});

test("Iconos de interfaz: todos existen en Lucide", async p => {
  await p.goto("index.html" + MAGO);
  if (!await p.eval(`!!window.lucide`)) return "sin conexión con unpkg";
  for (const d of ["search", "progress", "help"]) {
    await p.eval(`document.querySelector('[data-tool="${d}"]').click()`);
    assert.equal(await p.eval(`document.querySelectorAll("i[data-lucide]").length`), 0);
    await p.eval(`document.querySelector("dialog[open]").close()`);
  }
});

/* ---------- Buscador y enlaces directos ---------- */

test("Buscador: todo tipo de resultado, sin tildes y en inglés", async p => {
  await p.goto("index.html" + MAGO);
  await openSearch(p);
  for (const [q, kind, name] of [["bola de fuego", "Habilidad", "Bola de Fuego"], ["fireball", "Habilidad", "Bola de Fuego"], ["sima ignea", "Mazmorra", "Sima Ígnea"], ["alquimia", "Profesión", "Alquimia"],
    ["tuercespina", "Zona", "Vega de Tuercespina"], ["cima hyjal", "Banda", "Cima Hyjal"], ["paladin", "Clase", "Paladín"], ["paladin reprension", "Rama", "Paladín Reprensión"], ["varita magica superior", "Equipo", ""], ["talentos", "Página", "Talentos"], ["well rested", "Legado", "Bien descansado"], ["legado", "Página", "Talentos de Legado"], ["nivel 12", "Nivel", "Ponerme a nivel 12"]]) {
    await type(p, q);
    const r = await results(p);
    assert.ok(r.some(x => x[0] === kind && (!name || x[1] === name)), q + " → " + J(r.slice(0, 4)));
  }
  await type(p, "zzzz");
  assert.equal(await p.eval(`!document.getElementById("srEmpty").hidden`), true);
  await type(p, "<img src=x onerror=window.__xss=1>");
  assert.equal(await p.eval(`window.__xss`), undefined);
  noErrors(p);
});

test("Buscador: abre una habilidad de otra clase y la señala", async p => {
  await p.goto("index.html" + MAGO);
  await openSearch(p);
  await type(p, "Descarga de las Sombras");
  assert.equal((await results(p))[0][0], "Habilidad");
  await p.key("ArrowDown"); await p.key("ArrowUp");
  const l = p.loaded();
  await p.key("Enter", { text: "\r" });
  await l;
  await p.until(visible(`document.querySelector(".sk.is-spot")`));
  assert.deepEqual(await p.eval(`[document.body.dataset.class, document.body.dataset.page]`), ["brujo", "habilidades"]);
  noErrors(p);
});

test("Buscador: en la misma página no recarga, y cambia el nivel", async p => {
  await p.goto("mapa.html" + MAGO);
  await p.eval(`window.__same = 1`);
  await openSearch(p);
  await type(p, "Silithus");
  await p.key("Enter", { text: "\r" });
  await p.until(`document.querySelector("#mapDetail h2").textContent === "Silithus"`);
  await openSearch(p);
  await type(p, "41");
  await p.key("Enter", { text: "\r" });
  assert.deepEqual(await p.eval(`[window.__same, WF.core.state.level]`), [1, 41]);
});

test("Enlaces directos: cada habilidad y cada talento de las 9 clases", async p => {
  await p.goto("habilidades.html" + MAGO);
  const bad = await p.eval(`(async () => {
    const C = WF.core, out = []; C.spot = () => {}; let msg = ""; C.toast = t => { msg = t; };
    for (const cls of C.CLASS_ORDER) {
      document.querySelector('[data-cls="' + cls + '"]').click();
      for (const id of Object.keys(WF.trainer[cls].info)) {
        const inf = WF.trainer[cls].info[id];
        if (!WF.trainer[cls].train.some(r => r[1] === id)) continue;
        msg = ""; C.openAnchor("#habilidad:" + id);      // sin tocar la URL: Chrome limita los cambios seguidos
        const shown = [...document.querySelectorAll("[data-card]")].some(x => x.dataset.card.split(":")[0] === id);
        const side = C.state.faction === "horda" ? "a" : "h";
        const foreign = (inf.race && !inf.race.includes(C.state.race)) || WF.trainer[cls].train.filter(r => r[1] === id).every(r => r[4] === side);
        if (shown === !!foreign || !!msg !== !!foreign) out.push(cls + ":" + id);
      }
    }
    return out;
  })()`);
  assert.deepEqual(bad, []);
  noErrors(p);
  await p.goto("talentos.html" + MAGO + "#talento:" + await p.eval(`WF.talentTrees.mago[2].talents[5].id`));
  await p.until(visible(`document.querySelector("#trees .tal.is-spot")`));
});

test("Enlaces directos: mazmorra, banda, objeto y mascota", async p => {
  await p.goto("mazmorras.html" + MAGO + "#sima");
  assert.equal(await p.eval(`document.querySelector("#dngDetail h2").textContent`), "Sima Ígnea");
  await p.eval(`location.hash = "bandas"`);
  await p.until(visible(`document.querySelector("#raids.is-spot")`));
  await p.goto("equipo.html" + MAGO + "#objeto:" + encodeURIComponent(await p.eval(`WF.classes.mago.gear.slice(-1)[0].items[0].n`)));
  await p.until(visible(`document.querySelector("#gearAll details[open] li.is-spot")`));
  await p.goto("mascotas.html?clase=cazador#familia:Lobo");
  await p.until(visible(`document.querySelector(".fam-card.is-spot")`));
  noErrors(p);
});

/* ---------- Compartir ---------- */

test("Copiar enlace: lleva el personaje", async p => {
  await p.goto("equipo.html" + MAGO);
  await web.call(undefined, "Browser.grantPermissions", { permissions: ["clipboardReadWrite", "clipboardSanitizedWrite"], browserContextId: p.browserContextId });
  await p.send("Page.bringToFront");
  await p.eval(`document.querySelector('[data-tool="link"]').click()`);
  await p.until(`document.getElementById("toast").classList.contains("is-on")`);
  assert.match(await p.eval(`document.getElementById("toast").textContent`), /^Enlace copiado/);
  assert.equal(await p.eval(`navigator.clipboard.readText()`), web.BASE + "/equipo.html" + MAGO);
});

test("Reparto libre compartido: se reconstruye, se valida y no pisa el tuyo", async p => {
  await p.goto("talentos.html" + MAGO);
  /* Reparto legal: el de la propia rama a nivel 34. */
  await p.eval(`document.querySelector('[data-mode="libre"]').click()`);
  const hash = await p.eval(`WF.core.shareHash()`);
  assert.match(hash, /^#puntos:/);
  const mine = J({ mode: "libre", pts: { x: 1 } });
  await p.eval(`localStorage.setItem("wf:talents:mago:escarcha", ${J(mine)})`);
  await p.goto("talentos.html" + MAGO + hash);
  assert.equal(await p.eval(`WF.core.shareHash()`), hash);
  assert.equal(await p.eval(`localStorage.getItem("wf:talents:mago:escarcha")`), mine);
  const ids = await p.eval(`WF.talentTrees.mago.flatMap(t => t.talents).map(t => t.id)`);
  await p.goto("talentos.html" + MAGO + "#puntos:" + ids.map(i => i + ".99").join("-") + "-constructor.5");
  assert.ok(await p.eval(`WF.core.shareHash().split("-").reduce((a, x) => a + +x.split(".").pop(), 0)`) <= 51);
  noErrors(p);
});

/* ---------- Progreso ---------- */

const SAVED = {
  "wf:bought:mago": ["ai:1", "ai:2"], "wf:done:mago": [1, 2, 3], "wf:prof:mago": { sel: "alquimia", have: { alquimia: 120 } },
  "wf:steps:mago:escarcha:alianza:gnomo:34": [0, 2], "wf:talents:mago:escarcha": { mode: "final" }, "wf:skills:opts": { range: "todos", all: true, offBuild: false }, "wf:done:brujo": [7]
};
const seed = p => p.eval(`localStorage.clear(); for (const [k, v] of Object.entries(${J(SAVED)})) localStorage.setItem(k, JSON.stringify(v))`);
const dump = p => p.eval(`Object.fromEntries(Object.keys(localStorage).sort().map(k => [k, JSON.parse(localStorage.getItem(k))]))`);
const give = (p, text) => p.eval(`(() => { const d = new DataTransfer(); d.items.add(new File([${J(text)}], "copia.json")); const i = document.getElementById("pgFile"); i.files = d.files; i.dispatchEvent(new Event("change", { bubbles: true })); })()`);
const openProgress = p => p.eval(`document.querySelector('[data-tool="progress"]').click()`);

test("Copia de seguridad: guardar, borrar y restaurar deja lo mismo", async p => {
  await p.goto("index.html" + MAGO);
  await seed(p);
  await p.goto("index.html" + MAGO);
  const before = await dump(p);
  await openProgress(p);
  assert.equal(await p.eval(`document.querySelectorAll("#pgBody tbody tr").length`), 2);
  await p.eval(`window.__b = null; const o = URL.createObjectURL; URL.createObjectURL = b => { window.__b = b; return o(b); }; HTMLAnchorElement.prototype.click = function () { window.__name = this.download; }; document.querySelector('[data-pg="export"]').click()`);
  const copy = await p.eval(`window.__b.text()`);
  assert.match(await p.eval(`window.__name`), /^bitacora-leveo-\d{4}-\d\d-\d\d\.json$/);

  await p.eval(`document.querySelector('[data-del="todo"]').click()`);
  assert.deepEqual(await dump(p), before, "no borra sin confirmar");
  let l = p.loaded();
  await p.eval(`document.querySelector('[data-pg="yes"]').click()`);
  await l;
  assert.equal((await dump(p))["wf:done:mago"], undefined);

  await openProgress(p);
  await give(p, copy);
  await p.until(`document.querySelector('[data-pg="yes"]')`);
  l = p.loaded();
  await p.eval(`document.querySelector('[data-pg="yes"]').click()`);
  await l;
  assert.deepEqual(await dump(p), before);
  assert.deepEqual(await p.eval(`[WF.core.state.cls, WF.core.state.level]`), ["mago", 34]);
  noErrors(p);
});

test("Copia de seguridad: rechaza archivos ajenos y limpia los manipulados", async p => {
  await p.goto("index.html" + MAGO);
  await openProgress(p);
  for (const t of ["hola", "[]", '{"app":"otra","version":1,"data":{}}', '{"app":"bitacora-leveo","version":9,"data":{"wf:cls":"mago"}}', '{"app":"bitacora-leveo","version":1,"data":{"otra":1}}']) {
    await p.eval(`document.querySelector(".pg-error")?.remove()`);
    await give(p, t);
    await p.until(`document.querySelector(".pg-error")`);
  }
  await give(p, J({ app: "bitacora-leveo", version: 1, data: { "wf:cls": "mago", "wf:char:mago": { spec: "escarcha", faction: "alianza", race: "<img onerror=1>", level: 3 }, "wf:done:constructor": [1], "wf:bought:mago": ['"><b>'], "wf:done:mago": [5] } }));
  await p.until(`document.querySelector('[data-pg="yes"]')`);
  assert.match(await p.eval(`document.getElementById("pgBody").textContent`), /Se ignorarán 3 datos/);
});

test("Borrar una sola clase no toca las demás", async p => {
  await p.goto("index.html" + MAGO);
  await seed(p);
  await openProgress(p);
  await p.eval(`document.querySelector('[data-del="mago"]').click()`);
  const l = p.loaded();
  await p.eval(`document.querySelector('[data-pg="yes"]').click()`);
  await l;
  const d = await dump(p);
  assert.deepEqual([d["wf:done:mago"], d["wf:talents:mago:escarcha"], d["wf:done:brujo"]], [undefined, undefined, [7]]);
});

test("Atajos de una tecla: funcionan y se pueden desactivar", async p => {
  await p.goto("index.html" + MAGO);
  await p.key("+", { text: "+" });
  assert.equal(await p.eval(`WF.core.state.level`), 35);
  await p.key("?", { text: "?" });
  await p.until(`document.getElementById("dlgHelp").open`);
  await p.eval(`document.getElementById("hlKeys").click()`);
  await p.key("Escape");
  await p.until(`!document.querySelector("dialog[open]")`);
  await p.key("+", { text: "+" });
  assert.equal(await p.eval(`WF.core.state.level`), 35);
});

/* ---------- Bocadillo de objeto ---------- */

const BRUJO = "equipo.html?clase=brujo&rama=sombras&faccion=horda&raza=orco&nivel=24";
const ARUGAL = `[...document.querySelectorAll("#gearAll [data-obj]")].find(e => e.dataset.obj === "Cinturón de Arugal")`;
const showArugal = async p => {
  await p.goto(BRUJO);
  const spec = await p.eval(`(() => { const C = WF.core; for (const s of Object.keys(C.cls().specs)) { C.setSpec(s); const e = ${ARUGAL}; if (e) { e.closest("details").open = true; return s; } } })()`);
  assert.ok(spec, "ninguna rama del Brujo enseña el Cinturón de Arugal");
  await hover(p, ARUGAL);
};

test("Bocadillo: ficha de Wowhead y lo que dice la guía, sin ejecutar su HTML", async p => {
  await mockWowhead(p, () => FICHA);
  await showArugal(p);
  await p.until(`/26 armadura/.test(${tip}.textContent)`);
  const t = await p.eval(`${tip}.innerText`);
  for (const s of ["Cinturón de Arugal", "Belt of Arugal", "Raro", "Nivel de objeto 29", "Tela", "+10 intelecto", "Equipar: prueba de efecto.", "8 plata 91 cobre", "Castillo de Colmillo Oscuro", "datos de Forever"]) assert.ok(t.includes(s), "falta «" + s + "» en: " + t);
  assert.equal(await p.eval(`window.__xss`), undefined);
  await openSearch(p);
  assert.equal(await p.eval(`${tip}.hidden`), true, "sigue abierto detrás del buscador");
  await p.key("Escape");
  await hover(p, ARUGAL);
  await p.until(`/26 armadura/.test(${tip}.textContent)`);
  assert.match(p.asked[0], /\/forever\/tooltip\/item\/6392\?locale=6$/);
  assert.equal(await p.eval(`(() => { const r = ${tip}.getBoundingClientRect(); return r.top >= 0 && r.left >= 0 && r.bottom <= innerHeight && r.right <= innerWidth; })()`), true);
  await p.key("Escape");
  assert.equal(await p.eval(`${tip}.hidden`), true);
  noErrors(p);
});

test("Bocadillo: sin Wowhead sale la ficha guardada, con su aviso", async p => {
  await mockWowhead(p, () => null);
  await showArugal(p);
  await p.until(`/26 armadura/.test(${tip}.textContent)`);
  assert.match(await p.eval(`${tip}.innerText`), /Sin respuesta de Wowhead: ficha guardada de WoW Classic/);
});

test("Bocadillo: se puede entrar en él y se cierra al salir", async p => {
  await mockWowhead(p, () => FICHA);
  await showArugal(p);
  await p.until(`/26 armadura/.test(${tip}.textContent)`);
  const r = await p.eval(`(() => { const r = ${tip}.getBoundingClientRect(); return [r.left + 20, r.top + 20]; })()`);
  await p.send("Input.dispatchMouseEvent", { type: "mouseMoved", x: r[0], y: r[1] });
  await new Promise(x => setTimeout(x, 400));      // más que el retardo de cierre
  assert.equal(await p.eval(`${tip}.hidden`), false);
  await p.send("Input.dispatchMouseEvent", { type: "mouseMoved", x: 2, y: 300 });
  await p.until(`${tip}.hidden`);
});

test("Bocadillo: con el tabulador, en conjuntos y en consejos generales", async p => {
  await mockWowhead(p, id => ({ name: "Pieza " + id, quality: 3, icon: "inv_belt_10", tooltip: "<table><tr><td>Pecho<br><span>(2) Conjunto : bonus de prueba</span></td></tr></table>" }));
  await p.goto("equipo.html?clase=cazador&nivel=60");
  const at = n => `[...document.querySelectorAll("#gearAll [data-obj]")].find(e => WF.core.cls().gear.some(b => b.items.some(i => i.n === e.dataset.obj && i.en === ${J(n)})))`;
  await p.eval(`document.querySelectorAll("#gearAll details").forEach(d => d.open = true)`);
  await p.eval(`(() => { const all = [...document.querySelectorAll("a[href], button, [tabindex='0'], summary, input")].filter(e => e.offsetParent && e.tabIndex >= 0); all[all.indexOf(${at("Beaststalker")}) - 1].focus(); })()`);
  await p.key("Tab");
  await p.until(`/bonus de prueba/.test(${tip}.textContent)`);
  assert.equal(p.asked.filter(u => /item\/166(7[4-9]|8[01])\?/.test(u)).length, 8);
  assert.equal(await p.eval(`document.activeElement.getAttribute("aria-describedby")`), "objTip");
  await hover(p, `[...document.querySelectorAll("#gearAll [data-obj]")].find(e => /del Mono/.test(e.dataset.obj))`);
  await p.until(`/agilidad y aguante/.test(${tip}.textContent)`);
});

test("Bocadillo: profesiones y mazmorras", async p => {
  await mockWowhead(p, () => FICHA);
  await p.goto("profesiones.html" + MAGO + "#herreria");
  await hover(p, `document.querySelector('#pfDetail [data-obj="Rough Sharpening Stone"]')`);
  await p.until(`/Materiales/.test(${tip}.textContent)`);
  assert.match(await p.eval(`${tip}.innerText`), /Se fabrica\s+Herrería/);
  assert.equal(await p.eval(`document.querySelectorAll(".it[title]").length`), 0);
  await p.goto("mazmorras.html?clase=brujo&rama=afliccion&faccion=horda&raza=orco&nivel=24#colmillo");
  await p.eval(`(() => { for (const b of document.querySelectorAll("[data-dng]")) { if (document.querySelector("#dngDetail [data-obj]")) break; b.click(); } })()`);
  await hover(p, `document.querySelector("#dngDetail [data-obj]")`);
  await p.until(`!${tip}.hidden`);
  noErrors(p);
});

test("Bocadillo: todos los objetos de la guía tienen contenido", async p => {
  await mockWowhead(p, () => null);
  await p.goto("profesiones.html" + MAGO);
  const bad = await p.eval(`(async () => {
    const C = WF.core, out = [], main = document.getElementById("main"), t = ${tip};
    const keys = new Set(Object.keys(WF.profItems)), s = document.createElement("span");
    main.prepend(s); window.fetch = () => Promise.reject(new Error("sin red"));
    const check = async (k, cls) => {
      s.dataset.obj = k; document.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape" }));
      s.tabIndex = 0; s.textContent = k;
      const m = s.matches.bind(s); s.matches = x => x === ":focus-visible" || m(x);
      s.dispatchEvent(new FocusEvent("focusin", { bubbles: true }));
      for (let i = 0; i < 20; i++) await null;
      if (t.hidden || /undefined|NaN|null|\\[object/.test(t.innerText) || !t.querySelector(".ot-src") || /Consultando/.test(t.innerText)) out.push(cls + ": " + k);
    };
    for (const k of keys) await check(k, "profesiones");
    for (const cls of C.CLASS_ORDER) {
      document.querySelector('[data-cls="' + cls + '"]').click();
      for (const b of WF.classes[cls].gear) for (const it of b.items) await check(it.n, cls);
    }
    return out;
  })()`);
  assert.deepEqual(bad, []);
});

/* ---------- Impresión, file:// y sin conexión ---------- */

test("Enlaces a Wowhead: cada cosa del juego lleva a su página", async p => {
  const WH = "https://www.wowhead.com/forever/";
  const all = () => p.eval(`[...document.querySelectorAll('a[href*="wowhead.com"]')].map(a => ({ t: a.textContent, h: a.href, tg: a.target, r: a.rel }))`);
  const check = async (page, wants) => {
    await p.goto(page);
    const got = await all();
    assert.ok(got.length, page + ": sin enlaces");
    for (const a of got) {
      assert.ok(a.h.startsWith(WH), page + ": no es de Forever: " + a.h);
      assert.equal(a.tg, "_blank", page + ": " + a.h);
      assert.equal(a.r, "noopener noreferrer", page + ": " + a.h);
    }
    for (const w of wants) assert.ok(got.some(a => decodeURI(a.h) === decodeURI(WH + w)), page + ": falta " + w);
    return got;
  };
  await check("equipo.html?clase=brujo&rama=afliccion&faccion=horda&raza=orco&nivel=24", ["es/item=6392"]);
  assert.equal(await p.eval(`(${ARUGAL}).tagName`), "A");
  /* Un consejo general no es un objeto: sin enlace, pero con bocadillo y alcanzable con el tabulador. */
  await p.goto("equipo.html?clase=cazador&nivel=45");
  assert.equal(await p.eval(`[...document.querySelectorAll("[data-obj]")].filter(e => e.tagName !== "A").every(e => e.tabIndex === 0)`), true);
  await check("equipo.html?clase=cazador&nivel=60", ["search?q=Beaststalker"]);
  await check("habilidades.html?clase=brujo&nivel=1", ["es/search?q=Descarga%20de%20las%20Sombras"]);
  await check("talentos.html?clase=cazador&rama=bm", ["es/search?q=Aspectos%20letales"]);
  await check("talentos.html?clase=druida&rama=feral#legado", ["es/spell=1225474"]);
  await check("mapa.html?clase=guerrero&faccion=alianza&raza=humano&nivel=8#zona:Bosque de Elwynn", ["es/search?q=Bosque%20de%20Elwynn"]);
  await check("mazmorras.html?clase=mago&nivel=20#cuevas", ["es/search?q=Cuevas%20de%20los%20Lamentos", "es/search?q=Guarida%20de%20Onyxia"]);
  await check("mascotas.html?clase=cazador&nivel=60", ["es/npcs/name:Ta'shkal"]);
  await p.goto("profesiones.html?clase=mago&nivel=34#herreria");
  await p.eval(`document.querySelector('[data-view="instructores"]').click()`);
  const prof = await all();
  assert.ok(prof.some(a => a.h === WH + "es/item=2862" && a.t.startsWith("Piedra de afilar")), "objeto de profesión");
  assert.ok(prof.some(a => decodeURI(a.h) === WH + "npcs/name:Ug'thok"), "instructor");
  assert.ok(prof.every(a => a.r === "noopener noreferrer"));
});

test("Impresión: papel blanco y sin controles", async p => {
  await p.goto("equipo.html" + MAGO);
  await p.send("Emulation.setEmulatedMedia", { media: "print" });
  assert.deepEqual(await p.eval(`[".topbar", ".charbar", ".subbar"].map(s => getComputedStyle(document.querySelector(s)).display).concat(getComputedStyle(document.body).backgroundColor, getComputedStyle(document.body).color)`),
    ["none", "none", "none", "rgb(255, 255, 255)", "rgb(17, 17, 17)"]);
  await p.send("Emulation.setEmulatedMedia", { media: "" });
});

test("Doble clic en el archivo (file://)", async p => {
  for (const f of PAGES) {
    await p.goto(pathToFileURL(path.join(ROOT, f + ".html")).href + MAGO);
    noErrors(p);
    assert.ok(await p.eval(`document.getElementById("main").innerText.length`) > 80, f);
  }
  assert.equal(await p.eval(`document.querySelector('link[rel="manifest"]')`), null);
  await openSearch(p);
  await type(p, "alquimia");
  assert.ok((await results(p)).some(x => x[0] === "Profesión"));
});

test("Archivos sin conexión: la lista coincide con los de la web", async () => {
  const list = [...fs.readFileSync(path.join(ROOT, "sw.js"), "utf8").split("var FILES = [")[1].split("];")[0].matchAll(/"([^"]+)"/g)].map(m => m[1]);
  const walk = d => fs.readdirSync(path.join(ROOT, d), { withFileTypes: true }).flatMap(e => e.isDirectory() ? walk(d + "/" + e.name) : [d + "/" + e.name]);
  const real = [...PAGES.map(p => p + ".html"), ...walk("css"), ...walk("js"), "manifest.webmanifest", "img/icono.svg", "img/icono-192.png", "img/icono-512.png"];
  assert.deepEqual([...list].sort(), real.sort());
});

test("Publicar: direcciones en las páginas, sitemap y repetible", async () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "bitacora-publicar-"));
  try {
    for (const f of [...PAGES.map(p => p + ".html"), "404.html"]) fs.copyFileSync(path.join(ROOT, f), path.join(dir, f));
    const run = u => execFileSync(process.execPath, [path.join(ROOT, "tools/publicar.mjs"), u], { env: { ...process.env, RAIZ: dir }, stdio: "pipe" });
    const read = f => fs.readFileSync(path.join(dir, f), "utf8");
    run("https://uno.example/guia");
    run("https://dos.example/guia");
    const once = read("mapa.html");
    run("https://dos.example/guia");
    assert.equal(read("mapa.html"), once);
    assert.equal(once.match(/rel="canonical"/g).length, 1);
    assert.ok(once.includes('href="https://dos.example/guia/mapa.html"') && once.includes('content="https://dos.example/guia/img/compartir.png"'));
    assert.equal(read("sitemap.xml").match(/<loc>/g).length, 9);
    assert.ok(!read("404.html").includes("canonical"));
  } finally { fs.rmSync(dir, { recursive: true, force: true }); }
});

test("Tras publicar: con los archivos antiguos guardados, la página nueva no se mezcla", async p => {
  const css = fs.readFileSync(path.join(ROOT, "css/styles.css"), "utf8"), dir = fs.mkdtempSync(path.join(os.tmpdir(), "bitacora-version-"));
  try {
    /* Sin service worker: es quien entra por primera vez o recarga a fondo. */
    await p.send("Network.setBypassServiceWorker", { bypass: true });
    web.http.cache = true;
    web.override["css/styles.css"] = css + "\n:root { --prueba: antigua; }";
    await p.goto("index.html" + MAGO);
    for (const f of ["css", "js"]) fs.cpSync(path.join(ROOT, f), path.join(dir, f), { recursive: true });
    fs.copyFileSync(path.join(ROOT, "talentos.html"), path.join(dir, "talentos.html"));
    const nueva = css + "\n:root { --prueba: nueva; }";
    fs.writeFileSync(path.join(dir, "css/styles.css"), nueva);
    execFileSync(process.execPath, [path.join(ROOT, "tools/versiones.mjs")], { env: { ...process.env, RAIZ: dir }, stdio: "pipe" });
    web.override["css/styles.css"] = nueva;
    web.override["talentos.html"] = fs.readFileSync(path.join(dir, "talentos.html"), "utf8");
    await p.goto("talentos.html" + MAGO + "#legado");
    assert.equal(await p.eval(`getComputedStyle(document.documentElement).getPropertyValue("--prueba").trim()`), "nueva");
    noErrors(p);
  } finally {
    web.http.cache = false;
    delete web.override["css/styles.css"]; delete web.override["talentos.html"];
    fs.rmSync(dir, { recursive: true, force: true });
  }
});

/* La última: apaga el servidor. */
test("Sin conexión: las 9 páginas abren, y con red manda la versión nueva", async p => {
  web.http.cache = true;      // como GitHub Pages: diez minutos de caché
  await p.goto("index.html" + MAGO);
  await p.eval(`navigator.serviceWorker.ready.then(r => new Promise(ok => { const t = () => navigator.serviceWorker.controller ? ok(1) : setTimeout(t, 30); t(); }))`);
  const real = fs.readFileSync(path.join(ROOT, "js/core/core.js"), "utf8");
  web.override["js/core/core.js"] = real + "\nwindow.__nueva = 1;";
  await p.goto("index.html" + MAGO);
  assert.equal(await p.eval(`window.__nueva`), 1, "se sirve una copia antigua");
  delete web.override["js/core/core.js"];
  await web.stopServer();
  for (const f of PAGES) {
    await p.goto(f + ".html" + MAGO);
    assert.ok(await p.eval(`document.getElementById("main").innerText.length`) > 80, f);
    noErrors(p);
  }
  await p.goto("");
  assert.equal(await p.eval(`document.body.dataset.page`), "plan");
});

/* ---------- Ejecución ---------- */

let failed = 0, ran = 0;
for (const [i, [name, fn]] of tests.entries()) {
  if (filter && !name.toLowerCase().includes(filter)) continue;
  if (part && i % part[2] !== part[1] - 1) continue;
  ran++;
  const p = await web.newPage({ isolated: true });
  try { const note = await fn(p); console.log("✓ " + name + (note ? " (saltada: " + note + ")" : "")); }
  catch (e) { failed++; console.log("✗ " + name + "\n    " + String(e.message).split("\n").slice(0, 14).join("\n    ") + (p.logs.length ? "\n    consola: " + p.logs.join(" | ") : "")); }
  await p.close().catch(() => {});
}
console.log("\n" + (ran - failed) + " de " + ran + " pruebas correctas.");
await web.close();
process.exit(failed ? 1 : 0);
