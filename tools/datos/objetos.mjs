/*
 * Genera js/data/objetos.js: el identificador de cada objeto que cita la guía y una ficha de respaldo en español
 * para cuando no se puede consultar Wowhead. No descarga nada: hay que darle el catálogo abierto
 * wow-classic-items 2.0.1 (licencia MIT, https://www.npmjs.com/package/wow-classic-items).
 *
 * Uso, desde la carpeta del proyecto:
 *   node tools/datos/objetos.mjs ruta/a/data.json
 *
 * Hay que repetirlo al añadir objetos con nombre en inglés (`en`) al equipo o a WF.profItems.
 * El catálogo viene de un cliente posterior a Classic: los efectos con índices (golpe, crítico, temple…) y los
 * bonus de conjunto no valen para Forever, así que se quitan y la ficha lo avisa con `cut`.
 */
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..", "..");
if (!process.argv[2]) { console.error("Falta la ruta al data.json de wow-classic-items."); process.exit(2); }
const all = JSON.parse(fs.readFileSync(process.argv[2], "utf8"));

const ctx = { window: {}, WF: {} };
ctx.window.WF = ctx.WF;
vm.createContext(ctx);
for (const f of ["cazador-paladin/classes.js", "profesiones/professions.js", "profesiones/prof-rutas.js", ...fs.readdirSync(path.join(ROOT, "js/data/clases")).map(f => "clases/" + f)])
  vm.runInContext(fs.readFileSync(path.join(ROOT, "js/data", f), "utf8"), ctx, { filename: f });
const WF = ctx.WF;

/* Conjuntos y parejas: la guía los cita con un solo nombre. */
const SETS = {
  "Blackened Defias": /^Blackened Defias /, "Devilsaur set": /^Devilsaur (Leggings|Gauntlets)$/,
  "Beaststalker": /^Beaststalker's /, "Lightforge": /^Lightforge /, "Dreadmist Raiment": /^Dreadmist /, "The Elements": / of Elements$/,
  "Wildheart Raiment": /^Wildheart /, "Battlegear of Valor": /^(Breastplate|Helm|Legplates|Spaulders|Bracers|Boots|Belt|Gauntlets) of Valor$/,
  "Magister's Regalia": /^Magister's /, "Shadowcraft Armor": /^Shadowcraft /, "Vestments of the Devout": /^Devout /,
  "Robe of Doan / Mantle of Doan": /^(Robe|Mantle) of Doan$/
};

const WORD = {
  "Binds when equipped": "Se liga al equiparlo", "Binds when picked up": "Se liga al recogerlo", "Unique": "Único", "Unique-Equipped": "Único, equipado", "Quest Item": "Objeto de misión",
  "Two-Hand": "Dos manos", "One-Hand": "Una mano", "Main Hand": "Mano principal", "Ranged": "A distancia", "Held In Off-hand": "Se lleva en la mano secundaria", "Ammo": "Munición",
  "Chest": "Pecho", "Legs": "Piernas", "Head": "Cabeza", "Hands": "Manos", "Waist": "Cintura", "Back": "Espalda", "Shoulder": "Hombros", "Feet": "Pies", "Wrist": "Muñeca", "Neck": "Cuello", "Finger": "Dedo", "Trinket": "Abalorio", "Shirt": "Camisa",
  "Cloth": "Tela", "Leather": "Cuero", "Mail": "Malla", "Plate": "Placas", "Mace": "Maza", "Sword": "Espada", "Axe": "Hacha", "Dagger": "Daga", "Staff": "Bastón", "Polearm": "Arma de asta", "Gun": "Arma de fuego", "Wand": "Varita", "Bullet": "Bala", "Fishing Pole": "Caña de pescar",
  "Requires Gnomish Engineer": "Necesita Ingeniero gnómico", "<Random enchantment>": "!Encantamiento aleatorio"
};
const STAT = { Stamina: "aguante", Intellect: "intelecto", Strength: "fuerza", Spirit: "espíritu", Agility: "agilidad", "Frost Resistance": "resistencia a la Escarcha", "Shadow Resistance": "resistencia a las Sombras", "Fire Resistance": "resistencia al Fuego", "Nature Resistance": "resistencia a la Naturaleza" };
const SKILL = { Engineering: "Ingeniería", "First Aid": "Primeros auxilios", Blacksmithing: "Herrería", Leatherworking: "Peletería", Alchemy: "Alquimia", Fishing: "Pesca", Cooking: "Cocina", Tailoring: "Sastrería", Enchanting: "Encantamiento" };
const CLS = { Warrior: "Guerrero", Druid: "Druida", Paladin: "Paladín", Priest: "Sacerdote" };

const CD = t => t.replace(/ \((\d+) Min Cooldown\)/, " ($1 min de reutilización)").replace(/ \((\d+) Sec Cooldown\)/, " ($1 s de reutilización)");
const num = s => s.replace(/(\d),(\d{3})/g, "$1.$2");
/* Efectos: el primer patrón que encaja da la traducción. */
const FX = [
  [/^Use: Restores ([\d,]+) health over (\d+) sec\.\s+Must remain seated while eating\.\s+If you spend at least 10 seconds eating you will become well fed and gain (\d+) Stamina and Spirit for (\d+) min\./, "Uso: restaura $1 p. de salud en $2 s, sentado. Si comes al menos 10 s, ganas $3 de aguante y espíritu durante $4 min."],
  [/^Use: Restores ([\d,]+) health over (\d+) sec\.\s+Must remain seated while eating\.\s+Also restores (\d+) (Mana|health) every (\d+) seconds for (\d+) min\./, (m, a, b, c, d, e, f) => `Uso: restaura ${a} p. de salud en ${b} s, sentado. Además, ${c} p. de ${d === "Mana" ? "maná" : "salud"} cada ${e} s durante ${f} min.`],
  [/^Use: Restores ([\d,]+) (health|mana) over (\d+) sec\.\s+Must remain seated while (?:eating|drinking)\.$/, (m, a, b, c) => `Uso: restaura ${a} p. de ${b === "mana" ? "maná" : "salud"} en ${c} s, sentado.`],
  [/^Use: Restores ([\d,]+) to ([\d,]+) (health|mana)\./, (m, a, b, c) => `Uso: restaura de ${a} a ${b} p. de ${c === "mana" ? "maná" : "salud"}.`],
  [/^Use: Heals ([\d,]+) damage over (\d+) sec\./, "Uso: cura $1 p. de daño en $2 s."],
  [/^Use: Increases armor by (\d+) for (\d+) hour\.\s+Guardian Elixir\./, "Uso: aumenta la armadura $1 p. durante $2 h."],
  [/^Use: Increases Intellect by (\d+) for (\d+) hour\.\s+Guardian Elixir\./, "Uso: aumenta el intelecto $1 p. durante $2 h."],
  [/^Use: Increases the player's maximum health by (\d+) for (\d+) hour\.\s+Guardian Elixir\./, "Uso: aumenta la salud máxima $1 p. durante $2 h."],
  [/^Use: Increases Rage by (\d+) to (\d+)/, "Uso: aumenta la ira de $1 a $2 p."],
  [/^Use: Inflicts (\d+) to (\d+) Fire damage and incapacitates targets (?:for (\d+) sec )?in a (\d+) yard radius(?: for (\d+) sec)?\.\s+Any damage will break the effect\./, (m, a, b, c, d, e) => `Uso: inflige de ${a} a ${b} p. de daño de Fuego e incapacita ${c || e} s a los objetivos en ${d} m. Cualquier daño rompe el efecto.`],
  [/\s+Unreliable against targets higher than level (\d+)\./, " Poco fiable contra objetivos de más de nivel $1."],
  [/^Use: Inflicts (\d+) to (\d+) Fire damage in a (\d+) yard radius\./, "Uso: inflige de $1 a $2 p. de daño de Fuego en un radio de $3 m."],
  [/^Use: When applied to your fishing pole, increases Fishing by (\d+) for (\d+) min(?:utes)?\./, "Uso: aplicado a tu caña, aumenta la Pesca $1 p. durante $2 min."],
  [/^Use: Increase sharp weapon damage by (\d+) for (\d+) hour\. Cannot be applied to items higher than level (\d+)\.?/, "Uso: aumenta el daño de un arma afilada $1 p. durante $2 h. No vale para objetos de más de nivel $3."],
  [/^Use: Permanently increase the armor value of an item worn on the chest, legs, hands or feet by (\d+)\.\s+Only usable on items level (\d+) and above\./, "Uso: aumenta para siempre $1 p. la armadura de una pieza de pecho, piernas, manos o pies de nivel $2 o superior."],
  [/^Use: Attaches a permanent scope to a bow or gun that increases its damage by (\d+)\./, "Uso: añade a un arco o un arma de fuego una mira permanente que aumenta su daño $1 p."],
  [/\s+Attaching this scope to a ranged weapon causes it to become soulbound\./, " El arma queda ligada a ti."],
  [/^Use: Summons an Explosive Sheep which will charge at a nearby enemy and explode for (\d+) to (\d+) damage\.\s+Lasts for (\d+) min or until it explodes\./, "Uso: invoca una oveja explosiva que carga contra un enemigo cercano e inflige de $1 a $2 p. de daño. Dura $3 min o hasta que explota."],
  [/^Use: Drops a target dummy on the ground that attracts nearby monsters to attack it\. Lasts for (\d+) seconds or until killed\./, "Uso: coloca un muñeco que atrae los ataques de los monstruos cercanos. Dura $1 s o hasta que lo destruyen."],
  [/^Use: Explodes when triggered dealing (\d+) to (\d+) Fire damage to all enemies nearby and (\d+) to (\d+) damage to you\./, "Uso: explota e inflige de $1 a $2 p. de daño de Fuego a los enemigos cercanos y de $3 a $4 p. a ti."],
  [/^Use: Creates a Battle Chicken that will fight for you for ([\d,]+) min or until it is destroyed\./, "Uso: crea un pollo de batalla que lucha por ti $1 min o hasta que lo destruyen."],
  [/^Use: Turns the target into a chicken for (\d+) sec\..*reversed\./, "Uso: convierte al objetivo en pollo durante $1 s, si la polaridad no se invierte."],
  [/^Use: Removes existing Immobilizing effects and makes you immune to Immobilizing effects for (\d+) sec\./, "Uso: elimina los efectos de inmovilización y te hace inmune a ellos durante $1 s."],
  [/^Use: Turn three lesser \w+ essences into a greater one\.?/, "Uso: convierte tres esencias inferiores en una superior."],
  [/^Use: Turn a greater \w+ essence into three lesser ones\.?/, "Uso: convierte una esencia superior en tres inferiores."],
  [/^Use: Allows opening of locks that require up to (\d+) lockpicking skill\.\s+The skeleton key is consumed in the process\.?/, "Uso: abre cerraduras que piden hasta $1 de Forzar cerraduras. La llave se gasta."],
  [/^Use: Teaches you how to be an expert (?:fisherman|in first aid|cook), allowing a maximum of (\d+) [\w ]+ skill\.?/i, "Uso: te enseña el rango Experto, con un máximo de $1."],
  [/^Use: Teaches you how to .*/, "Uso: te enseña esta receta."],
  [/^Equip: Increases attack power by (\d+)\.?/, "Equipar: +$1 p. de poder de ataque."],
  [/^Equip: Restores (\d+) mana per (\d+) sec\.?/, "Equipar: restaura $1 p. de maná cada $2 s."],
  [/^Equip: Fishing skill increased by (\d+)\.?/, "Equipar: +$1 p. de Pesca."],
  [/^Equip: (Herbalism|Mining) \+(\d+)\.?/, (m, a, b) => `Equipar: +${b} p. de ${a === "Mining" ? "Minería" : "Herboristería"}.`],
  [/^Equip: Reduces the cooldown of your Fade ability by (\d+) sec\.?/, "Equipar: reduce $1 s la reutilización de Desvanecerse."],
  [/^Equip: Chance to strike your ranged target with a Fire Blast for (\d+) to (\d+) Fire damage\.?/, "Equipar: probabilidad de lanzar a tu objetivo a distancia una explosión de Fuego de $1 a $2 p. de daño."],
  [/^Chance on hit: Sends a shadowy bolt at the enemy causing (\d+) Shadow damage\.?/, "Probabilidad al golpear: lanza una descarga oscura que inflige $1 p. de daño de Sombras."],
  [/^Chance on hit: Stuns target for (\d+) sec\.?/, "Probabilidad al golpear: aturde al objetivo $1 s."],
  [/^Chance on hit: Heal self for (\d+) to (\d+) and increases Strength by (\d+) for (\d+) sec\.?/, "Probabilidad al golpear: te cura de $1 a $2 p. y aumenta tu fuerza $3 p. durante $4 s."],
  [/^Chance on hit: You attack all nearby enemies for (\d+) sec causing weapon damage plus an additional (\d+) every (\d+) sec\.?/, "Probabilidad al golpear: atacas a todos los enemigos cercanos durante $1 s, con el daño del arma más $2 p. cada $3 s."],
];

/* Lo que no vale para Forever o ya sale en la guía. */
const CUT = /rating|spell power|spell penetration|^\(\d+\) Set ?:|extra attack|\(Proc chance|Spell damage taken|^Increases attack power by \d+ in Cat|Sul'thraze|chance to make you invulnerable/i;
const SKIP = /^Phase \d|^Item Level|^Sell Price|^Max Stack|^Dropped by|^Drop Chance|^"|^\s*Requires .*(?:\(\d+\)|,|[a-z])\s*$/;

const unknown = new Set();
function line(t, x) {
  const s = num(t.label.trim()).replace(/ /g, " ");
  if (WORD[s]) return WORD[s];
  let m;
  if ((m = /^\+(\d+) (.+)$/.exec(s)) && STAT[m[2]]) return `+${m[1]} ${STAT[m[2]]}`;
  if (m = /^(\d[\d.]*) Armor$/.exec(s)) return m[1] + " armadura";
  if (m = /^(\d+) - (\d+) (Arcane )?Damage$/.exec(s)) return `${m[1]}–${m[2]} p. de daño${m[3] ? " Arcano" : ""}`;
  if (m = /^Speed ([\d.]+)$/.exec(s)) return "Velocidad " + m[1].replace(".", ",");
  if (m = /^\(([\d.]+) damage per second\)$/.exec(s)) return `(${m[1].replace(".", ",")} p. de daño por segundo)`;
  if (m = /^Adds ([\d.]+) damage per second$/.exec(s)) return `Añade ${m[1].replace(".", ",")} p. de daño por segundo`;
  if (m = /^Durability (\d+) \/ \d+$/.exec(s)) return "Durabilidad " + m[1];
  if (m = /^Requires Level (\d+)$/.exec(s)) return "Necesitas ser de nivel " + m[1];
  if ((m = /^Requires ([A-Z][\w ]+) \((\d+)\)$/.exec(s)) && SKILL[m[1]]) return `Necesita ${SKILL[m[1]]} (${m[2]})`;
  if (m = /^(?:Binds when equipped\s+)?(\d+) Slot (Herb )?Bag$/.exec(s)) return `Bolsa de ${m[1]} casillas${m[2] ? " para hierbas" : ""}`;
  if (m = /^Unique \((\d+)\)$/.exec(s)) return `Único (${m[1]})`;
  if (m = /^Classes: (.+)$/.exec(s)) return "Clases: " + m[1].split(", ").map(c => CLS[c] || c).join(", ");
  if (CUT.test(s)) { x.cut = 1; return null; }
  if (/^(Use|Equip|Chance on hit):/.test(s)) {
    let r = CD(s).replace(/(\d+\.\d+) health/g, (m, a) => Math.round(a) + " health").replace(/(\d+)\.(\d)0 min/, "$1,$2 min");
    for (const [re, to] of FX) r = r.replace(re, to);
    if (!/^(Uso|Equipar|Probabilidad)/.test(r) || /\b(the|your|with|target|damage)\b/.test(r)) { unknown.add(s); x.cut = 1; return null; }
    return "!" + r.trim();
  }
  if (SKIP.test(s) || ["Misc", "indent", "Poor", "Common", "Uncommon", "Rare", "Epic"].includes(t.format)) return null;     // conjunto, receta y texto de ambiente
  unknown.add(s);
  return null;
}

function card(x) {
  const out = { id: x.itemId, lvl: x.itemLevel, l: [] };
  x.tooltip.slice(1).forEach(t => {
    const s = line(t, out);
    if (!s) return;
    if (t.format === "alignRight" && out.l.length) out.l[out.l.length - 1] += "|" + s; else out.l.push(s);
  });
  if (x.sellPrice) out.sell = x.sellPrice;
  return out;
}

const want = new Set(Object.keys(WF.profItems)), missing = [];
for (const c of Object.values(WF.classes)) c.gear.forEach(b => b.items.forEach(i => i.en && want.add(i.en)));
const out = {};
for (const n of [...want].sort()) {
  if (SETS[n]) {
    out[n] = { set: all.filter(x => SETS[n].test(x.name) && x.class === "Armor" && x.quality !== "Heirloom" && x.itemLevel > 1)
      .map(x => { const c = card(x); return { id: c.id, en: x.name, s: c.l.find(l => l.includes("|")) || "" }; }) };
    continue;
  }
  const x = all.filter(y => y.name === n).sort((a, b) => a.itemId - b.itemId)[0];      // el id más bajo es el de Classic
  if (x) out[n] = card(x); else missing.push(n);
}
if (unknown.size) { console.error("Sin traducir:\n  " + [...unknown].join("\n  ")); }

const head = `/*
 * Identificador de cada objeto y ficha de respaldo para el bocadillo (js/core/bocadillo.js).
 * Archivo generado con tools/datos/objetos.mjs: no lo edites a mano.
 * Fuente: wow-classic-items 2.0.1 (licencia MIT, © Nakroma), con datos de WoW Classic traducidos. La ficha buena,
 * la de Forever, se pide a Wowhead al pasar el ratón; esta solo sale si no se puede consultar.
 * id: identificador · lvl: nivel de objeto · l: líneas («a|b» en dos columnas, «!» es un efecto) · sell: venta en cobre
 * cut: faltan efectos que no valen para Forever · set: piezas de un conjunto { id, en, s: hueco|tipo }
 */
`;
fs.writeFileSync(path.join(ROOT, "js/data/objetos.js"), head + "WF.itemInfo = {\n" + Object.entries(out).map(([k, v]) => "  " + JSON.stringify(k) + ": " + JSON.stringify(v)).join(",\n") + "\n};\n");
console.log(Object.keys(out).length + " objetos con ficha y " + missing.length + " sin ella (nuevos de Forever, estaciones o encantamientos).");
process.exit(unknown.size ? 1 : 0);
