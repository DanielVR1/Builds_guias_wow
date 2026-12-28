/*
 * Todas las comprobaciones de una vez, las lentas en paralelo. Uso, desde la carpeta del proyecto:
 *   node tools/comprobar.mjs
 * Pasa la sintaxis de cada archivo JS, versiones.mjs, validar-datos.js, repaso-navegador.mjs y pruebas-funciones.mjs (en tres partes).
 * De lo que va bien enseña solo el resumen; de lo que falla, la salida entera. Sale con código 1 si algo falla.
 */
import fs from "node:fs";
import path from "node:path";
import { spawn } from "node:child_process";
import { fileURLToPath } from "node:url";

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");

function run(args) {
  return new Promise(done => {
    const p = spawn(process.execPath, args, { cwd: ROOT }), out = [];
    p.stdout.on("data", d => out.push(d));
    p.stderr.on("data", d => out.push(d));
    p.on("close", code => done({ code, text: Buffer.concat(out).toString("utf8").trim() }));
  });
}

async function syntax() {
  const files = ["js", "tools"].flatMap(d => fs.readdirSync(path.join(ROOT, d), { recursive: true }).map(f => path.join(d, f)))
    .filter(f => /\.m?js$/.test(f)).concat("sw.js");
  const bad = [];
  let next = 0;
  await Promise.all(Array.from({ length: 6 }, async () => {
    while (next < files.length) { const r = await run(["--check", files[next++]]); if (r.code) bad.push(r.text); }
  }));
  return { code: bad.length ? 1 : 0, text: bad.concat(files.length - bad.length + " de " + files.length + " archivos sin errores de sintaxis.").join("\n") };
}

const jobs = [
  ["Sintaxis", syntax],
  ["Versiones", () => run(["tools/versiones.mjs", "--comprobar"])],
  ["Datos", () => run(["tools/datos/validar-datos.js"])],
  ["Páginas", () => run(["tools/pruebas/repaso-navegador.mjs"])],
  /* Cada parte levanta su propio servidor y su propio navegador: no se estorban. */
  ...[1, 2, 3].map(n => ["Funciones " + n + "/3", () => run(["tools/pruebas/pruebas-funciones.mjs", n + "/3"])])
];
let failed = 0;
await Promise.all(jobs.map(async ([name, fn]) => {
  const start = Date.now(), r = await fn();
  if (r.code) failed++;
  console.log((r.code ? "✗ " : "✓ ") + name + " (" + Math.round((Date.now() - start) / 1000) + " s): " + (r.code ? "\n" + r.text : r.text.split("\n").pop()));
}));
console.log(failed ? "\nHay " + failed + " comprobaciones con fallos." : "\nTodo correcto.");
process.exit(failed ? 1 : 0);
