/*
 * Pone en las páginas la versión de cada archivo que cargan: css/styles.css?v=1a2b3c4d. La versión sale del contenido.
 * GitHub Pages deja que el navegador guarde los archivos diez minutos. Sin versión, quien había entrado poco antes de publicar
 * mezclaba la página nueva con estilos o scripts antiguos, y se veía rota.
 *
 * Uso, desde la carpeta del proyecto, después de cambiar algo de css/ o js/:
 *   node tools/versiones.mjs               actualiza las páginas
 *   node tools/versiones.mjs --comprobar   solo mira si están al día (lo ejecuta comprobar.mjs)
 */
import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = process.env.RAIZ || path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const check = process.argv[2] === "--comprobar";
/* Sin los retornos de carro de Windows: la versión tiene que ser la misma aquí y en GitHub. */
const version = f => crypto.createHash("sha256").update(fs.readFileSync(path.join(ROOT, f), "utf8").replace(/\r\n/g, "\n")).digest("hex").slice(0, 8);

const old = [];
let total = 0;
for (const page of fs.readdirSync(ROOT).filter(f => f.endsWith(".html"))) {
  const raw = fs.readFileSync(path.join(ROOT, page), "utf8");
  const html = raw.replace(/((?:src|href)=")((?:css|js)\/[^"?]+)(?:\?v=\w*)?"/g, (m, attr, file) => { total++; return attr + file + "?v=" + version(file) + '"'; });
  if (html === raw) continue;
  old.push(page);
  if (!check) fs.writeFileSync(path.join(ROOT, page), html);
}
if (check && old.length) {
  console.log("Versiones antiguas en " + old.join(", ") + ". Ejecuta: node tools/versiones.mjs");
  process.exit(1);
}
console.log(total + " enlaces a archivos con su versión al día" + (old.length ? "; páginas actualizadas: " + old.length : "") + ".");
