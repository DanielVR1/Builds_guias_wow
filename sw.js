/*
 * Uso sin conexión. Archivos propios: primero la red y, si falla, la copia guardada; así nunca se ve una versión antigua
 * teniendo conexión. Fichas de objetos de Wowhead: igual. Fuentes, iconos y mapas: primero la copia, porque no cambian.
 * Al añadir un archivo a la web, añádelo también a FILES: lo comprueba tools/pruebas/pruebas-funciones.mjs.
 */
"use strict";

var OWN = "bitacora-v1", CDN = "bitacora-cdn-v1", MAX_CDN = 900;
var STATIC_HOSTS = ["wow.zamimg.com", "fonts.googleapis.com", "fonts.gstatic.com", "unpkg.com"];
var FILES = [
  "index.html", "mapa.html", "talentos.html", "habilidades.html", "mascotas.html", "profesiones.html", "equipo.html", "mazmorras.html", "clase.html",
  "css/styles.css", "js/core/core.js", "js/core/ui.js", "js/core/bocadillo.js",
  "js/pages/clase.js", "js/pages/entrenador.js", "js/pages/legado.js", "js/pages/equipo.js", "js/pages/habilidades.js", "js/pages/mapa.js", "js/pages/mascotas.js",
  "js/pages/mazmorras.js", "js/pages/plan.js", "js/pages/profesiones.js", "js/pages/talentos.js",
  "js/data/cazador-paladin/classes.js", "js/data/mundo/map.js", "js/data/objetos.js", "js/data/cazador-paladin/pets.js", "js/data/profesiones/prof-rutas.js", "js/data/profesiones/professions.js",
  "js/data/cazador-paladin/spells.js", "js/data/cazador-paladin/talents.js", "js/data/mundo/world.js", "js/data/mundo/legado.js",
  "js/data/clases/brujo.js", "js/data/clases/chaman.js", "js/data/clases/druida.js", "js/data/clases/guerrero.js", "js/data/clases/mago.js",
  "js/data/clases/picaro.js", "js/data/clases/sacerdote.js",
  "manifest.webmanifest", "img/icono.svg", "img/icono-192.png", "img/icono-512.png"
];

self.addEventListener("install", function (e) {
  e.waitUntil(caches.open(OWN).then(function (c) {
    return c.addAll(FILES.map(function (f) { return new Request(f, { cache: "reload" }); }));
  }).then(function () { return self.skipWaiting(); }));
});

self.addEventListener("activate", function (e) {
  e.waitUntil(caches.keys().then(function (keys) {
    return Promise.all(keys.filter(function (k) { return k.indexOf("bitacora-") === 0 && k !== OWN && k !== CDN; }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});

/* La copia se guarda sin los parámetros del personaje: es el mismo archivo. */
function ownKey(url) {
  var u = new URL(url);
  u.search = ""; u.hash = "";
  if (/\/$/.test(u.pathname)) u.pathname += "index.html";
  return u.href;
}

function networkFirst(e, req, key, store) {
  /* «no-cache» pregunta siempre al servidor si hay cambios. Sin él, la caché del navegador podría mezclar
     páginas nuevas con scripts antiguos justo después de publicar. */
  return fetch(new Request(req, { cache: "no-cache" })).then(function (res) {
    if (res.ok) {
      var copy = res.clone();
      e.waitUntil(caches.open(store).then(function (c) { return c.put(key, copy); }));
    }
    return res;
  }).catch(function (err) {
    return caches.match(key).then(function (hit) { if (hit) return hit; throw err; });
  });
}

var puts = 0;
function trim(c) {
  if (++puts % 50) return null;
  return c.keys().then(function (k) { return Promise.all(k.slice(0, Math.max(0, k.length - MAX_CDN)).map(function (x) { return c.delete(x); })); });
}

/* Se piden con CORS: una respuesta opaca ocuparía varios megas de cuota por icono. */
function cacheFirst(e, req) {
  return caches.open(CDN).then(function (c) {
    return c.match(req.url, { ignoreVary: true }).then(function (hit) {
      return hit || fetch(req.url, { mode: "cors", credentials: "omit" }).then(function (res) {
        if (res.ok) { var copy = res.clone(); e.waitUntil(c.put(req.url, copy).then(function () { return trim(c); })); }
        return res;
      }, function () { return fetch(req); });
    });
  });
}

self.addEventListener("fetch", function (e) {
  if (e.request.method !== "GET") return;
  var u = new URL(e.request.url);
  if (u.origin === self.location.origin) e.respondWith(networkFirst(e, e.request, ownKey(e.request.url), OWN));
  else if (u.hostname === "nether.wowhead.com") e.respondWith(networkFirst(e, e.request, e.request.url, CDN));
  else if (STATIC_HOSTS.indexOf(u.hostname) !== -1) e.respondWith(cacheFirst(e, e.request));
});
