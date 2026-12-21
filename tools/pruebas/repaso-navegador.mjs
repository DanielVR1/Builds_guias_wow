/*
 * Repaso en navegador: abre en Chrome sin ventana las 9 páginas con las 9 clases, y las que dependen de la rama
 * con todas las demás ramas (en la otra facción, si la clase la admite, y a otro nivel). Avisa de errores de JavaScript, recursos locales que no cargan, textos «undefined»/«NaN» y páginas vacías.
 *
 * Uso, desde la carpeta del proyecto (Node 22 o posterior y Google Chrome o Edge instalado):
 *   node tools/pruebas/repaso-navegador.mjs
 *   node tools/pruebas/repaso-navegador.mjs brujo          solo una clase
 * Si no encuentra el navegador: CHROME="ruta/al/chrome" node tools/pruebas/repaso-navegador.mjs
 *
 * Levanta su propio servidor estático en un puerto libre y cierra todo al terminar.
 * Sale con código 1 si encuentra algún problema.
 */
import { open } from "./navegador.mjs";

const only = process.argv[2];

/* Personaje de prueba por clase: rama, raza y facción. */
const CHARS = {
  guerrero: ["armas", "orco", "horda"], paladin: ["ret", "humano", "alianza"], cazador: ["bm", "sky_h", "horda"],
  picaro: ["combate", "nomuerto", "horda"], sacerdote: ["sombras", "enano", "alianza"], chaman: ["mejora", "tauren", "horda"],
  mago: ["escarcha", "gnomo", "alianza"], brujo: ["afliccion", "orco", "horda"], druida: ["feral", "tauren", "horda"]
};
const PAGES = ["index", "mapa", "talentos", "habilidades", "mascotas", "profesiones", "equipo", "mazmorras", "clase"];

/* Páginas que cambian con la rama: se repasan también con las ramas que no están en CHARS. */
const SPEC_PAGES = ["index", "talentos", "habilidades", "equipo", "clase"];

const CHECK = `(() => {
  const main = document.querySelector("main");
  const text = document.body.innerText;
  return {
    cls: document.body.dataset.class,
    spec: WF.core.state.spec,
    error: !document.getElementById("renderError").hidden,
    chars: main ? main.innerText.trim().length : 0,
    bad: (text.match(/\\bundefined\\b|\\bNaN\\b|\\[object Object\\]/g) || []).length,
    charbarRows: new Set([...document.querySelectorAll(".charbar-in > *")].map(e => Math.round(e.getBoundingClientRect().top))).size
  };
})()`;

const web = await open();
const jobs = [], lines = [];
for (const [cls, c] of Object.entries(CHARS)) if (!only || cls === only) for (const page of PAGES) jobs.push([cls, page, ...c, 34]);
/* Las ramas y las razas salen de los propios datos: una rama nueva entra sola en el repaso. */
const first = await web.newPage();
await first.goto("index.html");
const data = await first.eval(`Object.fromEntries(Object.entries(WF.classes).map(([k, c]) => [k, { specs: Object.keys(c.specs), races: c.races.map(r => [r, WF.races[r].faction]) }]))`);
await first.close();
for (const [cls, d] of Object.entries(data)) if (!only || cls === only) {
  const [spec, race, faction] = CHARS[cls] || [], other = d.races.find(r => r[1] !== faction) || [race, faction];
  for (const s of d.specs) if (s !== spec) for (const page of SPEC_PAGES) jobs.push([cls, page, s, ...other, 52]);
}

let problems = 0, next = 0;
const total = jobs.length;

/* Cuatro pestañas a la vez; cada una espera a que su página termine de cargar. */
async function worker() {
  const tab = await web.newPage();
  await tab.send("Network.setBypassServiceWorker", { bypass: true });      // se prueban los archivos, no la copia sin conexión
  while (next < total) {
    const n = next++, [cls, page, spec, race, faction, level] = jobs[n];
    await tab.goto(`${page}.html?clase=${cls}&rama=${spec}&faccion=${faction}&raza=${race}&nivel=${level}`);
    const v = await tab.eval(CHECK);
    const issues = [...tab.logs];
    if (v.cls !== cls) issues.push("La página cargó la clase «" + v.cls + "»");
    if (v.spec !== spec) issues.push("La página cargó la rama «" + v.spec + "»");
    if (v.chars < 80) issues.push("Página casi vacía (" + v.chars + " caracteres)");
    if (v.bad) issues.push(v.bad + " textos «undefined», «NaN» u «[object Object]»");
    if (v.charbarRows > 1) issues.push("La barra de personaje ocupa " + v.charbarRows + " filas a 1366 px");
    if (v.error) issues.push("Aviso de que una parte no se ha podido mostrar");
    if (issues.length) problems++;
    lines[n] = issues.length ? "✗ " + cls.padEnd(10) + spec.padEnd(14) + page + "\n    " + issues.join("\n    ") : "✓ " + cls.padEnd(10) + spec.padEnd(14) + page;
  }
}
await Promise.all([worker(), worker(), worker(), worker()]);
console.log(lines.join("\n"));
console.log("\n" + (total - problems) + " de " + total + " páginas sin problemas.");
await web.close();
process.exit(problems ? 1 : 0);
