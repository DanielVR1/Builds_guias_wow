/*
 * Compara el nombre y la calidad de cada objeto de la guía con su ficha actual de Wowhead (Forever, en español).
 * Uso, desde la carpeta del proyecto (Node 22 o posterior, con conexión):
 *   node tools/datos/contrastar-wowhead.mjs
 *
 * Solo informa: no cambia ningún archivo. No va en las comprobaciones automáticas porque depende de otro servidor.
 * Un nombre entre [corchetes] es un objeto que Forever aún no ha traducido: se deja el de la guía.
 */
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..", "..");
const ctx = { window: { WF: {} } };
ctx.WF = ctx.window.WF;
vm.createContext(ctx);
const scripts = [...fs.readFileSync(path.join(ROOT, "profesiones.html"), "utf8").matchAll(/src="(js\/data[^"]+)"/g)].map(m => m[1]);
for (const f of scripts) vm.runInContext(fs.readFileSync(path.join(ROOT, f), "utf8"), ctx, { filename: f });
const WF = ctx.WF, QUALITY = ["p", "c", "u", "r", "e", "l"];

/* Diferencias a propósito: erratas de la traducción del juego y minerales que allí se llaman igual que su metal. */
const KEEP = new Set(["Bright Baubles", "Raw Longjaw Mud Snapper", "Lesser Healing Potion", "Iron Ore", "Thorium Ore", "Truesilver Ore", "Dark Iron Ore", "Dark Iron Bar"]);

const names = Object.keys(WF.itemInfo).filter(n => WF.itemInfo[n].id), found = {}, missing = [];
let next = 0;
/* Pocas peticiones a la vez, para no cargar su servidor. */
await Promise.all(Array.from({ length: 6 }, async () => {
  while (next < names.length) {
    const en = names[next++], id = WF.itemInfo[en].id;
    try {
      const r = await fetch("https://nether.wowhead.com/forever/tooltip/item/" + id + "?locale=6", { signal: AbortSignal.timeout(10000) });
      const j = r.ok ? await r.json() : null;
      if (j && j.name) found[en] = { n: j.name, q: QUALITY[j.quality] };
      else missing.push(en + " (" + id + "): " + (r.ok ? "no existe en Forever" : "respuesta " + r.status));
    } catch (e) { missing.push(en + " (" + id + "): " + e.message); }
  }
}));

const diffs = [];
const compare = (where, en, n, q) => {
  const w = found[en];
  if (w && !KEEP.has(en) && !/^\[/.test(w.n) && (w.n !== n || w.q !== q)) diffs.push(where + " · " + en + ": la guía dice «" + n + "» (" + q + ") y Wowhead «" + w.n + "» (" + w.q + ")");
};
for (const [k, c] of Object.entries(WF.classes)) c.gear.forEach(b => b.items.forEach(it => { if (it.en) compare(k, it.en, it.n, it.q); }));
for (const [en, x] of Object.entries(WF.profItems)) compare("profesiones", en, x[0], x[2] || "c");

if (diffs.length) console.log(diffs.join("\n") + "\n");
if (missing.length) console.log("Sin ficha:\n  " + missing.sort().join("\n  ") + "\n");
console.log(names.length + " objetos consultados, " + diffs.length + " diferencias, " + missing.length + " sin ficha.");
