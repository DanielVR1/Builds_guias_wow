/*
 * Prepara la web para publicarla en una dirección concreta: escribe en las 9 páginas la dirección canónica y la imagen
 * que sale al compartir, y crea sitemap.xml y robots.txt. No sube nada. Se puede repetir si cambia la dirección.
 *
 * Uso, desde la carpeta del proyecto:
 *   node tools/publicar.mjs https://ejemplo.com/bitacora/
 *
 * robots.txt solo cuenta si la web está en la raíz del dominio; en una subcarpeta, los buscadores no lo leen.
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = process.env.RAIZ || path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
let base;
try { base = new URL(process.argv[2]); } catch { console.error("Indica la dirección completa. Por ejemplo: node tools/publicar.mjs https://ejemplo.com/"); process.exit(2); }
if (!/^https?:$/.test(base.protocol)) { console.error("La dirección tiene que empezar por https://"); process.exit(2); }
base.search = ""; base.hash = "";
if (!base.pathname.endsWith("/")) base.pathname += "/";

const esc = s => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
const pages = fs.readdirSync(ROOT).filter(f => f.endsWith(".html") && f !== "404.html").sort((a, b) => (b === "index.html") - (a === "index.html") || a.localeCompare(b));
const urlOf = f => new URL(f === "index.html" ? "" : f, base).href;

for (const f of pages) {
  const file = path.join(ROOT, f), raw = fs.readFileSync(file, "utf8"), nl = raw.includes("\r\n") ? "\r\n" : "\n";
  const lines = [
    "  <!-- publicar.mjs -->",
    `  <link rel="canonical" href="${esc(urlOf(f))}">`,
    `  <meta property="og:url" content="${esc(urlOf(f))}">`,
    `  <meta property="og:image" content="${esc(new URL("img/compartir.png", base).href)}">`,
    '  <meta property="og:image:width" content="1200">',
    '  <meta property="og:image:height" content="630">',
    '  <meta property="og:image:alt" content="Bitácora de Leveo, guía del 1 al 60 para WoW: Forever">'
  ];
  if (f === "index.html") lines.push('  <script type="application/ld+json">' + JSON.stringify({ "@context": "https://schema.org", "@type": "WebSite", name: "Bitácora de Leveo", url: base.href, inLanguage: "es" }).replace(/</g, "\\u003c") + "</script>");
  lines.push("  <!-- /publicar.mjs -->");
  const clean = raw.replace(/ *<!-- publicar\.mjs -->[\s\S]*?<!-- \/publicar\.mjs -->\r?\n/, "");
  fs.writeFileSync(file, clean.replace("</head>", () => lines.join(nl) + nl + "</head>"));
}
fs.writeFileSync(path.join(ROOT, "sitemap.xml"), '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
  pages.map(f => "  <url><loc>" + esc(urlOf(f)) + "</loc></url>\n").join("") + "</urlset>\n");
fs.writeFileSync(path.join(ROOT, "robots.txt"), "User-agent: *\nAllow: /\n\nSitemap: " + new URL("sitemap.xml", base).href + "\n");
console.log(pages.length + " páginas preparadas para " + base.href + ", con sitemap.xml y robots.txt.");
