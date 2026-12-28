/*
 * Comprueba que los datos de clase son coherentes. Uso, desde la carpeta del proyecto:
 *   node tools/datos/validar-datos.js            todas las clases
 *   node tools/datos/validar-datos.js brujo      solo una
 * Revisa razas, árboles (celdas, flechas de requisito), repartos de cada rama nivel a nivel
 * (puntos por fila, requisitos, rangos máximos, del 10 al 60 sin huecos), consejos del 1 al 60, equipo (que la clase
 * pueda llevarlo y que ninguna rama se quede sin nada en un tramo) e instructor.
 * Sin clase indicada revisa también el Legado (repartos punto a punto de las 28 ramas), las noticias, que un objeto se llame igual en todas las clases y las profesiones: rutas sin huecos, lista de la compra igual a la suma
 * de materiales, instructores, objetos @{…} con su traducción y recomendaciones por clase.
 * Sale con código 1 si hay errores; los avisos no cuentan como error.
 */
const fs = require("fs"), path = require("path"), vm = require("vm");
const root = path.join(__dirname, "..", ".."), only = process.argv[2];
const ctx = { window: {}, console };
ctx.window.WF = {}; ctx.WF = ctx.window.WF;
vm.createContext(ctx);
const files = ["mundo/world.js", "mundo/legado.js", "cazador-paladin/classes.js", "cazador-paladin/talents.js", "cazador-paladin/spells.js"].map(f => "js/data/" + f)
  .concat(fs.readdirSync(path.join(root, "js/data/clases")).map(f => "js/data/clases/" + f), ["js/data/profesiones/professions.js", "js/data/profesiones/prof-rutas.js", "js/data/objetos.js"]);
for (const f of files) vm.runInContext(fs.readFileSync(path.join(root, f), "utf8"), ctx, { filename: f });
const WF = ctx.WF;
let errors = 0, warns = 0;
const err = (c, m) => { errors++; console.log("ERROR [" + c + "] " + m); };
const warn = (c, m) => { warns++; console.log("aviso [" + c + "] " + m); };

/* Lo que puede llevar cada clase: la armadura más pesada y sus armas. «1» y «2», solo a una o a dos manos. */
const ARMOR = ["Tela", "Cuero", "Malla", "Placas"];
const WEARS = {
  guerrero: ["Placas", "Hacha Maza Espada Daga Bastón Asta Puño Escudo Arco Ballesta Fuego"],
  paladin: ["Placas", "Hacha Maza Espada Asta Escudo"],
  cazador: ["Malla", "Hacha Espada Daga Bastón Asta Puño Arco Ballesta Fuego"],
  picaro: ["Cuero", "Maza1 Espada1 Daga Puño Arco Ballesta Fuego"],
  sacerdote: ["Tela", "Maza1 Daga Bastón Varita"],
  chaman: ["Malla", "Hacha Maza Daga Bastón Puño Escudo"],
  mago: ["Tela", "Espada1 Daga Bastón Varita"],
  brujo: ["Tela", "Espada1 Daga Bastón Varita"],
  druida: ["Cuero", "Maza Daga Bastón Puño Asta"]      // las armas de asta son un cambio de Forever
};
/* Por qué la clase no puede llevar un objeto, según su ficha; vacío si puede. */
function cannotWear(k, it) {
  const info = WF.itemInfo[it.en];
  if (!info) return "";
  for (const line of info.l || []) {
    const who = /^Clases: (.+)$/.exec(line);
    if (who && !who[1].split(", ").includes(WF.classes[k].name)) return "es solo para " + who[1];
    const [slot, type] = line.split("|");
    if (!type || slot === "Espalda") continue;
    if (ARMOR.includes(type)) { if (ARMOR.indexOf(type) > ARMOR.indexOf(WEARS[k][0])) return "es de " + type.toLowerCase(); continue; }
    const kind = (/Hacha|Maza|Espada|Daga|Bastón|asta|puño|Escudo|Arco|Ballesta|fuego|Varita/i.exec(type) || [""])[0];
    if (!kind) continue;
    const name = kind[0].toUpperCase() + kind.slice(1), can = WEARS[k][1].split(" ");
    if (!can.includes(name) && !can.includes(name + (slot === "Dos manos" ? 2 : 1))) return "es " + type + (slot === "Dos manos" ? " a dos manos" : "");
  }
  return "";
}
/* Los tramos de `list` cubren del 1 al 60 sin huecos. */
function covers(k, what, list) {
  let at = 1;
  list.forEach(x => { if (x.from !== at) err(k, what + ": hueco o solape en " + x.from + ", esperaba " + at); at = x.to + 1; });
  if (at !== 61) err(k, what + ": acaba en " + (at - 1));
}

const itemsByEn = {};
for (const k of Object.keys(WF.classes)) {
  if (only && k !== only) continue;
  const c = WF.classes[k], trees = WF.talentTrees[k], tr = WF.trainer[k];
  if (!trees) { err(k, "sin árboles"); continue; }
  if (!tr) err(k, "sin datos de instructor");
  c.races.forEach(r => { if (!WF.races[r]) err(k, "raza desconocida " + r); });
  if (c.races.indexOf(c.defaultChar.race) === -1) err(k, "raza por defecto fuera de la lista");
  if (WF.races[c.defaultChar.race] && WF.races[c.defaultChar.race].faction !== c.defaultChar.faction) err(k, "facción por defecto no cuadra");
  if (!c.specs[c.defaultSpec]) err(k, "rama por defecto");
  if (!c.talentSource) err(k, "falta talentSource (fuente de los árboles)");
  // Árboles
  const byName = {}, byId = {};
  trees.forEach((t, ti) => {
    const cells = {};
    t.talents.forEach(x => {
      if (byId[x.id]) err(k, "id repetido " + x.id);
      byId[x.id] = { t: x, ti };
      if (byName[x.n]) err(k, "nombre repetido " + x.n);
      byName[x.n] = { t: x, ti };
      if (x.r < 0 || x.r > 6 || x.c < 0 || x.c > 3) err(k, "posición fuera " + x.n);
      const cell = x.r + ":" + x.c;
      if (cells[cell]) err(k, t.name + ": celda ocupada " + cell + " por " + cells[cell] + " y " + x.n);
      cells[cell] = x.n;
      if (!x.i || !x.d || !x.en || !x.max) err(k, "faltan campos en " + x.n);
    });
    t.talents.forEach(x => {
      if (!x.req) return;
      const rq = t.talents.filter(y => y.id === x.req)[0];
      if (!rq) { err(k, "requisito fuera del árbol " + x.n); return; }
      if (rq.r === x.r) { if (Math.abs(rq.c - x.c) < 1) err(k, "flecha horizontal rara " + x.n); }
      else if (rq.c !== x.c || rq.r > x.r) err(k, "flecha " + rq.n + " -> " + x.n + " no es vertical hacia abajo");
      else for (let r = rq.r + 1; r < x.r; r++) if (cells[r + ":" + x.c]) warn(k, "la flecha " + rq.n + " -> " + x.n + " cruza " + cells[r + ":" + x.c]);
    });
    const pts = t.talents.reduce((a, x) => a + x.max, 0);
    if (pts < 31) warn(k, t.name + " solo suma " + pts + " puntos");
  });
  // Ramas
  if (!WEARS[k]) err(k, "sin fila en WEARS (armadura y armas que puede llevar)");
  const byTree = {};
  Object.keys(c.specs).forEach(s => (byTree[c.specs[s].tree] = byTree[c.specs[s].tree] || []).push(s));
  Object.values(byTree).filter(l => l.length > 1).forEach(l => l.forEach(s => {
    if (!c.specs[s].role || !c.specs[s].short) err(k, s + ": comparte árbol con otra rama y le falta role o short");
  }));
  for (const sk of Object.keys(c.specs)) {
    const sp = c.specs[sk];
    if (!trees[sp.tree]) err(k, sk + ": árbol " + sp.tree);
    ["name", "summary", "intro", "keys", "talents", "keyTalents", "flexTalents", "stats", "route", "tips"].forEach(f => { if (!sp[f]) err(k, sk + ": falta " + f); });
    if (!sp.source || !sp.source.n || !sp.source.d) err(k, sk + ": falta source (fuente y fecha del reparto)");
    if (!sp.icon && !["bm", "mm", "sv", "holy", "prot", "ret"].includes(sk)) err(k, sk + ": falta icon");
    const ranks = {}, spent = [0, 0, 0];
    let lvl = 10;
    sp.talents.forEach(row => {
      const [from, to, name, xy, treeName] = row;
      if (from !== lvl) err(k, sk + ": hueco o solape en " + from + " (" + name + "), esperaba " + lvl);
      lvl = to + 1;
      const f = byName[name];
      if (!f) { err(k, sk + ": talento desconocido " + name); return; }
      if (trees[f.ti].name !== treeName) err(k, sk + ": " + name + " no está en " + treeName);
      const [x, y] = xy.split("/").map(Number);
      if (y !== f.t.max) err(k, sk + ": " + name + " máximo " + y + " ≠ " + f.t.max);
      for (let l = from; l <= to; l++) {
        const have = ranks[f.t.id] || 0;
        if (spent[f.ti] < f.t.r * 5) err(k, sk + ": nivel " + l + " " + name + " pide " + f.t.r * 5 + " puntos y hay " + spent[f.ti]);
        if (f.t.req) { const rq = byId[f.t.req].t; if ((ranks[rq.id] || 0) < rq.max) err(k, sk + ": nivel " + l + " " + name + " sin " + rq.n + " al máximo"); }
        if (have >= f.t.max) err(k, sk + ": " + name + " pasa del máximo en " + l);
        ranks[f.t.id] = have + 1; spent[f.ti]++;
      }
      if (ranks[f.t.id] !== x) err(k, sk + ": " + name + " acaba en " + ranks[f.t.id] + " y dice " + x);
    });
    if (lvl !== 61) err(k, sk + ": el reparto acaba en " + (lvl - 1));
    covers(k, sk + ", route", sp.route);
    covers(k, sk + ", tips", sp.tips);
    sp.keyTalents.forEach(kt => { if (!trees.some(t => t.name === kt.tree)) err(k, sk + ": keyTalent árbol " + kt.tree); });
    sp.keys.forEach(n => { if (!byName[n]) warn(k, sk + ": clave " + n + " no es talento"); });
    console.log("  " + k + "/" + sk + ": " + spent.join("/"));
  }
  // Equipo
  let g = 1;
  c.gear.forEach(b => { if (b.from !== g && b.from !== g - 1) warn(k, "equipo empieza en " + b.from); g = b.to; b.items.forEach(it => {
    if (it.specs) it.specs.forEach(s => { if (!c.specs[s]) err(k, "equipo rama " + s); });
    ["n", "s", "src", "note"].forEach(f => { if (!it[f]) err(k, "equipo: falta " + f + " en " + (it.n || "?")); });
    if (it.q && !["c", "u", "r", "e"].includes(it.q)) err(k, "equipo: calidad " + it.q + " en " + it.n);
    if (it.faction && !WF.factions[it.faction]) err(k, "equipo: facción " + it.faction);
    if (it.en) {
      const why = WEARS[k] && cannotWear(k, it), same = itemsByEn[it.en] = itemsByEn[it.en] || { n: it.n, q: it.q, k };
      if (why) err(k, "equipo: " + c.name + " no puede llevar " + it.n + " (" + why + ")");
      if (same.n !== it.n || same.q !== it.q) err(k, "equipo: " + it.en + " es «" + it.n + "» (" + it.q + ") aquí y «" + same.n + "» (" + same.q + ") en " + same.k);
    }
  });
    const factions = new Set(c.races.map(r => WF.races[r].faction));
    Object.keys(c.specs).forEach(s => factions.forEach(f => {
      if (!b.items.some(it => (!it.specs || it.specs.includes(s)) && (!it.faction || it.faction === f))) err(k, "equipo: " + s + " (" + f + ") no tiene nada del " + b.from + " al " + b.to);
    }));
  });
  if (g !== 60) err(k, "equipo acaba en " + g);
  // Instructor
  if (tr) {
    let prev = 0;
    tr.train.forEach(r => {
      if (!tr.info[r[1]]) err(k, "instructor: clave " + r[1]);
      if (r[0] < prev) err(k, "instructor desordenado en " + r[0] + " " + r[1]);
      prev = r[0];
      if (r[4] && !["t", "l", "m", "a", "h", "x"].includes(r[4])) err(k, "marca " + r[4]);
      if (r[3] && !/^(\d+g)?(\d+s)?(\d+c)?$/.test(r[3])) err(k, "coste " + r[3]);
    });
    const used = new Set(tr.train.map(r => r[1]));
    for (const key of Object.keys(tr.info)) {
      const inf = tr.info[key];
      if (!used.has(key)) warn(k, "info sin uso " + key);
      if (inf.tal && !byName[inf.tal]) err(k, "instructor: talento " + inf.tal);
      if (!inf.tal && !inf.d) err(k, "instructor: sin descripción " + key);
      if (!["clave", "util", "opcional"].includes(inf.p)) err(k, "prio " + key);
      if (inf.sp) Object.keys(inf.sp).forEach(s => {
        if (!c.specs[s]) err(k, "sp rama " + s);
        if (!/^(clave(:\d+)?|util|opcional)$/.test(inf.sp[s])) err(k, "sp de " + key + ": " + inf.sp[s]);
      });
      if (inf.race) inf.race.forEach(r => { if (!WF.races[r]) err(k, "raza " + r); });
    }
  }
}
// Noticias: de la más reciente a la más antigua
if (!only) {
  const MONTHS = ["ene", "feb", "mar", "abr", "may", "jun", "jul", "ago", "sep", "oct", "nov", "dic"];
  let last = Infinity;
  WF.news.forEach(n => {
    const m = /^(\d{1,2}) ([a-z]{3}) (\d{4})$/.exec(n.date), at = m ? Date.UTC(+m[3], MONTHS.indexOf(m[2]), +m[1]) : NaN;
    if (!m || MONTHS.indexOf(m[2]) === -1) err("noticias", "fecha «" + n.date + "»");
    if (at > last) err("noticias", "desordenadas en " + n.date);
    last = at;
    if (n.cls && !WF.classes[n.cls]) err("noticias", "clase " + n.cls);
    if (!n.text) err("noticias", "sin texto en " + n.date);
  });
}
// Legado: árboles, retos y repartos punto a punto
if (!only) {
  const L = WF.legacy, all = {};
  L.trees.forEach(tr => {
    const cells = {};
    tr.talents.forEach(t => {
      if (all[t.id]) err("legado", "id repetido " + t.id);
      all[t.id] = { t, tree: tr.id };
      if (cells[t.r + ":" + t.c]) err("legado", "celda ocupada por " + t.n);
      cells[t.r + ":" + t.c] = 1;
      if (!t.n || !t.en || !t.sp || !t.i || !t.d || !t.max) err("legado", "faltan campos en " + t.id);
      [t.v, t.w].forEach(x => { if (x && x.length !== t.max) err("legado", t.n + ": valores por rango"); });
      if (/\{v\}/.test(t.d) !== !!t.v || /\{w\}/.test(t.d) !== !!t.w) err("legado", t.n + ": texto y valores no cuadran");
    });
    tr.talents.forEach(t => { if (t.req && !(all[t.req] && all[t.req].tree === tr.id && all[t.req].t.r === t.r && all[t.req].t.c < t.c)) err("legado", t.n + ": requisito " + t.req); });
  });
  const check = (who, build, total) => {
    const ranks = {}, spent = {};
    let n = 0;
    build.forEach(([id, k]) => {
      const f = all[id];
      if (!f) { err("legado", who + ": talento " + id); return; }
      for (let i = 0; i < k; i++, n++) {
        if ((spent[f.tree] || 0) < f.t.pts) err("legado", who + ": punto " + (n + 1) + ", " + f.t.n + " pide " + f.t.pts + " en su árbol");
        if (f.t.req && ranks[f.t.req] !== all[f.t.req].t.max) err("legado", who + ": punto " + (n + 1) + ", " + f.t.n + " sin su requisito");
        ranks[id] = (ranks[id] || 0) + 1; spent[f.tree] = (spent[f.tree] || 0) + 1;
      }
      if (ranks[id] > f.t.max) err("legado", who + ": " + f.t.n + " pasa del máximo");
    });
    if (n !== total) err("legado", who + ": suma " + n + " puntos y no " + total);
  };
  const alts = (who, list) => list.forEach(a => { if (!all[a[0]] || !a[1]) err("legado", who + ": alternativa " + a[0]); });
  Object.keys(WF.classes).forEach(k => {
    const own = L.specs[k] || {};
    Object.keys(WF.classes[k].specs).forEach(s => {
      const x = own[s], who = k + "/" + s;
      if (!x) { err("legado", "falta " + who); return; }
      check(who + " (hasta " + L.small + ")", x.few, L.small);
      check(who, x.many, L.cap);
      if (!x.why || !/^\d+ de [a-z]+ de \d{4}$/.test(x.d) || !(x.own >= 0 && x.own <= L.cap)) err("legado", who + ": faltan why, d u own");
      alts(who, x.alt);
    });
    Object.keys(own).forEach(s => { if (!WF.classes[k].specs[s]) err("legado", "rama desconocida " + k + "/" + s); });
  });
  Object.keys(L.goals).forEach(g => { check(g, L.goals[g].build, L.cap); if (L.goals[g].noReagent) check(g + " sin componentes", L.goals[g].noReagent, L.cap); alts(g, L.goals[g].alt); });
  Object.keys(L.reagents).forEach(k => { if (!WF.classes[k]) err("legado", "componentes de " + k); });
  L.route.forEach((r, i) => { if (!r.t || r.lvl < 1 || r.lvl > 60 || (i && r.lvl <= L.route[i - 1].lvl)) err("legado", "ruta desordenada en " + r.lvl); });
  const sum = L.challenges.reduce((a, c) => a + c[1], 0);
  if (sum !== 65) err("legado", "los retos suman " + sum + " y son 65");
  WF.profs.legacy.perks.forEach(p => { if (!all[p[0]]) err("profesiones", "talento de Legado " + p[0]); });
  console.log("  legado: " + Object.keys(all).length + " talentos, " + Object.values(L.specs).reduce((a, c) => a + Object.keys(c).length, 0) + " ramas");
}
// Profesiones
if (!only) {
  const P = WF.profs, R = WF.profRoutes, IT = WF.profItems, RECIPE = /^(Recipe|Plans|Pattern|Schematic|Formula|Manual): /;
  const used = new Set();
  const ref = (p, n) => { used.add(n); if (!IT[n]) err(p, "objeto sin traducción en WF.profItems: " + n); };
  const scan = (p, x) => {
    if (typeof x === "string") {
      (x.match(/@\{[^}|]+/g) || []).forEach(m => ref(p, m.slice(2)));
      if (/@\{/.test(x.replace(/@\{[^}]+\}/g, ""))) err(p, "referencia @{…} sin cerrar: " + x);
    } else if (x && typeof x === "object") Object.values(x).forEach(y => scan(p, y));
  };
  scan("profesiones", P);
  P.camp.combos.forEach(c => c[1].forEach(n => ref("acampada", n)));
  if (P.order.length !== Object.keys(P.list).length) err("profesiones", "order y list no coinciden");
  const known = (p, k) => { if (!P.list[k]) err(p, "profesión desconocida " + k); };
  P.order.forEach(k => {
    const p = P.list[k], r = R[k];
    if (!p) { err(k, "sin ficha"); return; }
    if (!r) { err(k, "sin datos en WF.profRoutes"); return; }
    if (!P.ranks[p.ranks || p.type]) err(k, "sin rangos");
    ["n", "en", "i", "type", "summary", "who", "pair", "end", "changes", "camp", "tips"].forEach(f => { if (!p[f]) err(k, "falta " + f); });
    p.camp.forEach(c => ref(k, c[0]));
    (p.buy || []).forEach(b => { ref(k, b[0]); if (b.length < 5) err(k, "receta de compra incompleta " + b[0]); });
    (p.tables || []).forEach(t => t.rows.forEach(x => { if (x.length !== t.cols.length) err(k, "tabla «" + t.t + "»: fila con " + x.length + " celdas: " + x[0]); }));
    if (!r.steps && !p.route) err(k, "sin ruta");
    let at = 1;
    (p.route || []).forEach(z => { if (z[0] !== at) err(k, "zonas: hueco en " + z[0]); at = z[1]; if (!(z[2] || z[4]) || !(z[3] || z[4])) err(k, "zonas: una facción sin zona en " + z[0]); });
    if (p.route && at !== 300) err(k, "zonas: acaba en " + at);
    if (r.steps) {
      const made = new Set(r.steps.map(s => s[3])), sum = {}, shop = {};
      at = 1;
      r.steps.forEach(s => {
        if (s[0] > at || s[1] <= s[0]) err(k, "ruta: hueco o tramo vacío en " + s[0] + " (" + s[3] + ")");
        at = Math.max(at, s[1]);
        ref(k, s[3]); scan(k, s[5]);
        s[4].forEach(m => { ref(k, m[1]); if (!made.has(m[1])) sum[m[1]] = (sum[m[1]] || 0) + m[0]; });
        if (s[6] && (s[6][0] >= s[6][1] || s[6][1] < s[1])) err(k, "ruta: verde y gris no cuadran en " + s[3]);
      });
      if (at !== 300) err(k, "ruta: acaba en " + at);
      r.shop.forEach(x => { ref(k, x[0]); shop[x[0]] = x[1]; if (!["v", "s"].includes(x[2])) err(k, "compra: origen " + x[2]); });
      Object.keys(sum).forEach(n => { if (sum[n] !== shop[n]) err(k, "compra: " + n + " suma " + sum[n] + " y la lista dice " + shop[n]); });
      Object.keys(shop).forEach(n => { if (RECIPE.test(n) && !(p.buy || []).some(b => b[0] === n)) err(k, "receta de la ruta sin ficha de compra: " + n); });
    }
    r.trainers.forEach(g => g[1].forEach(t => {
      if (!["a", "h", "b"].includes(t[1])) err(k, "instructor " + t[0] + ": facción " + t[1]);
      if (!t[2] || !/^\d+(\.\d+)?, \d+(\.\d+)?$/.test(t[3])) err(k, "instructor " + t[0] + ": lugar o coordenadas «" + t[3] + "»");
    }));
    ["a", "h"].forEach(f => r.trainers.forEach(g => { if (!/aprendiz$/.test(g[0]) && !g[1].some(t => t[1] === f || t[1] === "b")) err(k, "sin instructor de " + g[0] + " para la facción " + f); }));
  });
  Object.keys(WF.classes).forEach(c => {
    const x = P.classes[c];
    if (!x) { err("profesiones", "sin recomendación para " + c); return; }
    const perSpec = !Array.isArray(x.end);
    x.level.concat(perSpec ? [].concat(...Object.values(x.end)) : x.end).forEach(k => known(c, k));
    if (perSpec) Object.keys(WF.classes[c].specs).forEach(s => { if (!x.end[s] || !x.endWhy[s]) err(c, "profesiones: falta la rama " + s); });
  });
  P.tier.forEach(t => known("clasificación", t[1]));
  P.pairs.forEach(t => t[0].forEach(k => known("parejas", k)));
  P.favor.vendors.forEach(t => known("favor", t[0]));
  Object.keys(IT).forEach(n => { if (!used.has(n)) warn("profesiones", "objeto sin uso " + n); if (!IT[n][0] || !IT[n][1]) err("profesiones", "objeto incompleto " + n); });
  console.log("  profesiones: " + P.order.length + " fichas, " + Object.keys(IT).length + " objetos");
}
console.log(errors + " errores, " + warns + " avisos");
process.exit(errors ? 1 : 0);
