/*
 * Herramientas comunes a todas las páginas: buscador, copiar enlace, «Tu progreso» (copia de seguridad,
 * restaurar y borrar), ayuda con los atajos, avisos breves, volver arriba y uso sin conexión.
 * Se carga después de core.js y antes del script de la página. Los botones van en #tools, junto a las
 * novedades de Blizzard, porque en el menú y en la barra de personaje no cabe nada más.
 */
(function () {
  "use strict";

  var WF = window.WF, C = WF.core, $ = C.$, esc = C.esc;

  /* ---------- Avisos breves ---------- */

  var toastTimer = null;
  function toast(text) {
    $("toast").textContent = text;
    $("toast").classList.add("is-on");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { $("toast").classList.remove("is-on"); }, 4500);
  }

  /* ---------- Ventanas ----------
     <dialog> nativo: atrapa el foco, se cierra con Escape y devuelve el foco al botón que la abrió. */

  function makeDialog(id, title, body) {
    var d = document.createElement("dialog");
    d.id = id;
    d.className = "dlg";
    d.setAttribute("aria-labelledby", id + "-t");
    d.innerHTML = '<div class="dlg-in"><header class="dlg-head"><h2 id="' + id + '-t">' + title + "</h2>" +
      '<button type="button" class="dlg-x" data-close aria-label="Cerrar"><i data-lucide="x" aria-hidden="true">×</i></button></header>' + body + "</div>";
    d.addEventListener("click", function (e) {
      if (e.target === d || e.target.closest("[data-close]")) d.close();
    });
    document.body.insertBefore(d, $("ready"));
    return d;
  }
  function openDialog(id) {
    var other = document.querySelector("dialog[open]");
    if (other && other.id !== id) other.close();
    if (C.hideTip) C.hideTip();      // el bocadillo se quedaría abierto detrás
    if (!$(id).open) $(id).showModal();
    C.drawIcons();
  }

  /* ---------- Buscador ---------- */

  var MAX_RESULTS = 40;
  var index = null, indexFor = null, results = [], active = 0;

  function fold(s) {
    return String(s).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/’/g, "'");
  }
  function anchor(kind, value) { return "#" + kind + ":" + encodeURIComponent(value); }

  /* Las profesiones, las mascotas y el Legado solo se cargan en sus páginas: el buscador los pide la primera vez que se abre. */
  function loadExtra(done) {
    var need = [];
    if (!WF.profs) need.push("js/data/profesiones/professions.js");
    if (!WF.pets) need.push("js/data/cazador-paladin/pets.js");
    if (!WF.legacy) need.push("js/data/mundo/legado.js");
    /* La misma versión que lleva este archivo: así no llegan datos antiguos guardados por el navegador. */
    var me = document.querySelector('script[src*="js/core/ui.js"]').getAttribute("src").split("?")[1];
    var left = need.length;
    if (!left) return;
    need.forEach(function (src) {
      var s = document.createElement("script");
      s.src = src + (me ? "?" + me : "");
      s.onload = s.onerror = function () { if (--left === 0) done(); };
      document.head.appendChild(s);
    });
  }

  function buildIndex() {
    var s = C.state, q = C.query(), out = [];
    function add(type, name, en, icon, sub, href, extra) {
      var e = { type: type, name: name, en: en || "", icon: icon, sub: sub || "", href: href, mine: true };
      if (extra) Object.keys(extra).forEach(function (k) { e[k] = extra[k]; });
      e.fname = fold(name);
      e.hay = fold([name, en || "", type, sub || ""].join(" "));
      out.push(e);
    }

    C.PAGES.forEach(function (p) {
      if (!p.only || p.only === s.cls) add("Página", p.name, "", null, "", p.href + q, { lucide: p.ico, start: true });
    });
    add("Acción", "Copiar enlace de esta página", "compartir", null, "", "", { lucide: "link", run: copyLink });
    add("Acción", "Tu progreso: guardar copia, restaurar o borrar", "exportar importar backup", null, "", "", { lucide: "save", run: openProgress });
    add("Acción", "Ayuda, atajos y privacidad", "teclado", null, "", "", { lucide: "circle-help", run: openHelp });

    C.CLASS_ORDER.forEach(function (k) {
      var c = WF.classes[k], mine = k === s.cls, go = mine ? q : "?clase=" + k, tr = WF.trainer[k];
      if (!mine) add("Clase", c.name, "", C.clsIcon(k), "Cambiar de clase", go);
      Object.keys(c.specs).forEach(function (sp) {
        if (mine && sp === s.spec) return;
        add("Rama", c.name + " " + c.specs[sp].name, "", C.specIcon(sp, k), c.specs[sp].summary, "?clase=" + k + "&rama=" + sp, { mine: mine });
      });
      var levels = {};
      tr.train.forEach(function (r) { (levels[r[1]] = levels[r[1]] || []).push(r[0]); });
      Object.keys(levels).forEach(function (id) {
        var inf = tr.info[id], lv = levels[id];
        if (mine && inf.race && inf.race.indexOf(s.race) === -1) return;
        add("Habilidad", inf.n, inf.en, inf.i, c.name + ", nivel " + lv[0] + (lv.length > 1 ? ", " + lv.length + " rangos" : ""),
          "habilidades.html" + go + anchor("habilidad", id), { mine: mine });
      });
      WF.talentTrees[k].forEach(function (tree) {
        tree.talents.forEach(function (t) {
          add("Talento", t.n, t.en, t.i, c.name + ", " + tree.name, "talentos.html" + go + anchor("talento", t.id), { mine: mine });
        });
      });
    });

    WF.map.zones.concat(WF.map.unplaced).forEach(function (z) {
      add("Zona", z.n, "", null, "Niveles " + z.min + "–" + z.max, "mapa.html" + q + anchor("zona", z.n), { lucide: "map-pin" });
    });
    WF.dungeons.forEach(function (d) {
      add("Mazmorra", d.name, d.en, null, "Niveles " + d.min + "–" + d.max + ", " + d.where, "mazmorras.html" + q + "#" + d.id, { lucide: "castle" });
    });
    WF.raids.forEach(function (r) {
      add("Banda", r.name, r.en, null, r.where, "mazmorras.html" + q + "#bandas", { lucide: "swords" });
    });
    var seen = {};
    C.cls().gear.forEach(function (b) {
      C.gearFor(b.from).items.forEach(function (it) {
        if (seen[it.n]) return;
        seen[it.n] = true;
        add("Equipo", it.n, it.en, null, it.s + ", niveles " + b.from + "–" + b.to + ". " + it.src, "equipo.html" + q + anchor("objeto", it.n), { lucide: "shield", q: it.q || "u" });
      });
    });
    if (WF.profs) Object.keys(WF.profs.list).forEach(function (k) {
      var p = WF.profs.list[k];
      add("Profesión", p.n, p.en, p.i, "Guía del 1 al 300", "profesiones.html" + q + "#" + k);
    });
    if (WF.legacy) {
      add("Página", "Talentos de Legado", "Legacy", null, "Qué subir con tu rama", "talentos.html" + q + "#legado", { lucide: "landmark" });
      WF.legacy.trees.forEach(function (tr) {
        tr.talents.forEach(function (t) { add("Legado", t.n, t.en, t.i, "Árbol de " + tr.n, "talentos.html" + q + anchor("legado", t.id)); });
      });
    }
    if (WF.pets) {
      var hunter = s.cls === "cazador", go = hunter ? q : "?clase=cazador";
      WF.pets.families.forEach(function (f) {
        add("Mascota", f.n, "", f.i, "Cazador, familia de mascotas", "mascotas.html" + go + anchor("familia", f.n), { mine: hunter });
      });
    }
    return out;
  }

  /* Todas las palabras tienen que aparecer. Puntúa más el nombre que empieza así y lo de tu clase. */
  function search(text) {
    var q = fold(text).trim();
    if (!q) return index.filter(function (e) { return e.start; });
    var words = q.split(/\s+/), found = [];
    index.forEach(function (e) {
      if (!words.every(function (w) { return e.hay.indexOf(w) !== -1; })) return;
      var score = e.fname === q ? 100 : e.fname.indexOf(q) === 0 ? 80 : (" " + e.fname).indexOf(" " + q) !== -1 ? 60 : e.fname.indexOf(q) !== -1 ? 40 : fold(e.en).indexOf(q) !== -1 ? 30 : 10;
      found.push({ e: e, score: score + (e.mine ? 25 : 0) });
    });
    found.sort(function (a, b) { return b.score - a.score || a.e.name.localeCompare(b.e.name, "es"); });
    var out = found.map(function (f) { return f.e; });
    var lvl = /^(?:nivel\s*)?(\d{1,2})$/.exec(q);
    if (lvl && +lvl[1] >= 1 && +lvl[1] <= C.MAX) {
      out.unshift({ type: "Nivel", name: "Ponerme a nivel " + +lvl[1], en: "", lucide: "chevrons-up", sub: "", run: function () { C.setLevel(+lvl[1]); } });
    }
    return out;
  }

  function renderResults() {
    var text = $("srInput").value, all = search(text);
    results = all.slice(0, MAX_RESULTS);
    active = 0;
    $("srList").innerHTML = results.map(function (e, i) {
      return '<li role="option" id="sr-' + i + '" data-i="' + i + '" aria-selected="' + (i === 0) + '">' +
        (e.icon ? C.icon(e.icon, "ico") : '<span class="sr-ico"><i data-lucide="' + e.lucide + '" aria-hidden="true"></i></span>') +
        '<span class="sr-main"><b' + (e.q ? ' class="q-' + e.q + '"' : "") + ">" + esc(e.name) + "</b>" + (e.sub ? "<small>" + esc(e.sub) + "</small>" : "") + "</span>" +
        '<span class="sr-type">' + esc(e.type) + "</span></li>";
    }).join("");
    $("srEmpty").hidden = results.length > 0;
    $("srEmpty").textContent = "Nada con «" + text.trim() + "». Prueba con menos letras o con el nombre en inglés.";
    $("srCount").textContent = !text.trim() ? "" : all.length > MAX_RESULTS ? "Los " + MAX_RESULTS + " primeros de " + all.length + ". Escribe más para afinar."
      : all.length + (all.length === 1 ? " resultado" : " resultados");
    setActive(0);
    C.drawIcons();
  }

  function setActive(i) {
    var items = $("srList").children;
    if (!items.length) { $("srInput").removeAttribute("aria-activedescendant"); return; }
    if (items[active]) items[active].setAttribute("aria-selected", "false");
    active = (i + items.length) % items.length;
    items[active].setAttribute("aria-selected", "true");
    items[active].scrollIntoView({ block: "nearest" });
    $("srInput").setAttribute("aria-activedescendant", "sr-" + active);
  }

  function go(e) {
    if (!e) return;
    $("dlgSearch").close();
    if (e.run) { e.run(); return; }
    var to = new URL(e.href, location.href);
    if (to.href === location.href) C.openAnchor(); else location.href = to.href;
  }

  function openSearch() {
    var key = C.query();
    if (!index || indexFor !== key) { index = buildIndex(); indexFor = key; }
    loadExtra(function () { index = buildIndex(); if ($("dlgSearch").open) renderResults(); });
    $("srInput").value = "";
    renderResults();
    openDialog("dlgSearch");
    $("srInput").focus();
  }

  function mountSearch() {
    makeDialog("dlgSearch", "Buscar en la Bitácora",
      '<input type="text" id="srInput" class="sr-input" role="combobox" aria-expanded="true" aria-controls="srList" aria-autocomplete="list" aria-label="Buscar" autocomplete="off" spellcheck="false" placeholder="Habilidad, talento, zona, mazmorra, objeto, profesión o nivel">' +
      '<ul class="sr-list" id="srList" role="listbox" aria-label="Resultados"></ul>' +
      '<p class="empty" id="srEmpty" hidden></p>' +
      '<p class="dlg-foot"><span id="srCount" role="status"></span><span><kbd>↑</kbd> <kbd>↓</kbd> elegir, <kbd>Intro</kbd> abrir, <kbd>Esc</kbd> cerrar</span></p>');
    $("srInput").addEventListener("input", renderResults);
    $("srInput").addEventListener("keydown", function (e) {
      if (e.key === "ArrowDown") { e.preventDefault(); setActive(active + 1); }
      else if (e.key === "ArrowUp") { e.preventDefault(); setActive(active - 1); }
      else if (e.key === "Enter" && !e.isComposing) { e.preventDefault(); go(results[active]); }
    });
    $("srList").addEventListener("click", function (e) {
      var li = e.target.closest("[data-i]");
      if (li) go(results[+li.dataset.i]);
    });
  }

  /* ---------- Copiar enlace ---------- */

  function copyLink() {
    var extra = C.shareHash ? C.shareHash() : "";
    var url = location.href.split(/[?#]/)[0] + C.query() + (extra || location.hash);
    var ok = function () { toast("Enlace copiado, con tu personaje y tu nivel" + (extra ? " y tu reparto libre." : ".")); };
    var old = function () {
      /* Sin permiso para el portapapeles: método antiguo, con un campo temporal. */
      var t = document.createElement("textarea");
      t.value = url;
      t.className = "sr";
      document.body.appendChild(t);
      t.select();
      var done = false;
      try { done = document.execCommand("copy"); } catch (e) { /* no disponible */ }
      t.remove();
      if (done) ok(); else toast("No se ha podido copiar. Copia la dirección del navegador.");
    };
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(url).then(ok, old); else old();
  }

  /* ---------- Tu progreso: copia de seguridad ---------- */

  var APP = "bitacora-leveo", pending = null;

  function savedKeys() {
    var out = [];
    try {
      for (var i = 0; i < localStorage.length; i++) if (localStorage.key(i).indexOf("wf:") === 0) out.push(localStorage.key(i));
    } catch (e) { /* sin almacenamiento */ }
    return out.sort();
  }
  function isObj(v) { return !!v && typeof v === "object" && !Array.isArray(v); }
  function listOf(v, ok) { return Array.isArray(v) && v.length < 5000 && v.every(ok); }
  function isInt(n) { return typeof n === "number" && n >= 0 && Math.floor(n) === n; }
  function numbers(o) { return isObj(o) && Object.keys(o).every(function (k) { return /^\w+$/.test(k) && isInt(o[k]); }); }

  /* Comprueba cada dato de una copia antes de guardarlo: el archivo puede estar dañado o venir de otra persona. */
  function validEntry(key, v) {
    var p = key.split(":");
    if (p[0] !== "wf") return false;
    if (key === "wf:cls") return typeof v === "string" && C.has(WF.classes, v);
    if (key === "wf:skills:opts") {
      return isObj(v) && ["pend", "todos"].indexOf(v.range) !== -1 && Object.keys(v).every(function (k) { return k === "range" || typeof v[k] === "boolean"; });
    }
    if (key === "wf:ui") return isObj(v) && Object.keys(v).every(function (k) { return typeof v[k] === "boolean"; });
    if (key === "wf:legado") return isObj(v) && (v.pts === undefined || (isInt(v.pts) && v.pts >= 0 && v.pts <= 16)) && (v.goal === undefined || /^[a-z]+$/.test(v.goal));
    if (!C.has(WF.classes, p[2] || "")) return false;
    var c = WF.classes[p[2]];
    if (p[1] === "talents") {
      return p.length === 4 && C.has(c.specs, p[3]) && isObj(v) && ["plan", "final", "libre"].indexOf(v.mode) !== -1 && (v.pts === undefined || numbers(v.pts));
    }
    if (p[1] === "steps") return p.length === 7 && /^[\w:]+$/.test(key) && listOf(v, isInt);
    if (p.length !== 3) return false;
    if (p[1] === "char") return isObj(v) && C.has(c.specs, v.spec) && C.has(WF.factions, v.faction) && C.has(WF.races, v.race) && isInt(v.level) && v.level >= 1 && v.level <= C.MAX;
    if (p[1] === "bought") return listOf(v, function (x) { return typeof x === "string" && /^\w+:\d+$/.test(x); });
    if (p[1] === "done") return listOf(v, function (x) { return isInt(x) && x >= 1 && x <= C.MAX; });
    if (p[1] === "prof") return isObj(v) && (v.sel === undefined || /^\w+$/.test(v.sel)) && (v.have === undefined || numbers(v.have));
    return false;
  }

  function parseBackup(text) {
    var b;
    try { b = JSON.parse(text); } catch (e) { return { error: "El archivo no es una copia de la Bitácora o está dañado." }; }
    if (!isObj(b) || b.app !== APP || !isObj(b.data)) return { error: "El archivo no es una copia de la Bitácora." };
    if (b.version !== 1) return { error: "La copia es de una versión más nueva de la web. Recarga la página y vuelve a probar." };
    var data = {}, skipped = 0;
    Object.keys(b.data).forEach(function (k) { if (validEntry(k, b.data[k])) data[k] = b.data[k]; else skipped++; });
    if (!Object.keys(data).length) return { error: "La copia no tiene ningún dato que se pueda usar." };
    return { data: data, skipped: skipped, date: typeof b.date === "string" && !isNaN(Date.parse(b.date)) ? new Date(b.date) : null };
  }

  function exportBackup() {
    var data = {}, now = new Date();
    savedKeys().forEach(function (k) { var v = C.store.get(k, null); if (v !== null) data[k] = v; });
    var blob = new Blob([JSON.stringify({ app: APP, version: 1, date: now.toISOString(), data: data }, null, 1)], { type: "application/json" });
    var a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "bitacora-leveo-" + [now.getFullYear(), ("0" + (now.getMonth() + 1)).slice(-2), ("0" + now.getDate()).slice(-2)].join("-") + ".json";
    a.click();
    setTimeout(function () { URL.revokeObjectURL(a.href); }, 10000);
    toast("Copia guardada en tu carpeta de descargas.");
  }

  function removeKeys(cls) {
    savedKeys().forEach(function (k) {
      if (!cls || k.split(":")[2] === cls) try { localStorage.removeItem(k); } catch (e) { /* sin almacenamiento */ }
    });
  }
  /* Vuelve a cargar sin parámetros, para que mande lo guardado y no la URL. */
  function reload() { location.replace(location.href.split(/[?#]/)[0]); }

  function classesIn(get, keys) {
    return C.CLASS_ORDER.filter(function (k) {
      return keys.some(function (x) { return x.split(":")[2] === k; });
    }).map(function (k) {
      return { k: k, name: WF.classes[k].name, level: (get("wf:char:" + k) || {}).level || 1,
        done: (get("wf:done:" + k) || []).length, bought: (get("wf:bought:" + k) || []).length };
    });
  }
  function progressTable(list, withDelete) {
    return '<table class="pg-table"><thead><tr><th>Clase</th><th>Nivel</th><th>Niveles hechos</th><th>Habilidades compradas</th>' + (withDelete ? '<th><span class="sr">Borrar</span></th>' : "") + "</tr></thead><tbody>" +
      list.map(function (c) {
        return "<tr><td>" + C.icon(C.clsIcon(c.k), "ico sm") + " " + esc(c.name) + "</td><td>" + c.level + "</td><td>" + c.done + "</td><td>" + c.bought + "</td>" +
          (withDelete ? '<td><button type="button" class="ghost" data-del="' + c.k + '" aria-label="Borrar el progreso de ' + esc(c.name) + '">Borrar</button></td>' : "") + "</tr>";
      }).join("") + "</tbody></table>";
  }

  function renderProgress(error) {
    pending = null;
    var list = classesIn(function (k) { return C.store.get(k, null); }, savedKeys());
    $("pgBody").innerHTML =
      "<p>Tu progreso se guarda solo en este navegador. Guarda una copia para no perderlo o para llevarlo a otro ordenador.</p>" +
      (list.length ? progressTable(list, true) : '<p class="empty">Aún no hay nada guardado.</p>') +
      (error ? '<p class="pg-error" role="alert">' + esc(error) + "</p>" : "") +
      '<div class="pg-actions"><button type="button" class="ghost is-main" data-pg="export"><i data-lucide="download" aria-hidden="true"></i>Guardar copia</button>' +
      '<button type="button" class="ghost" data-pg="import"><i data-lucide="upload" aria-hidden="true"></i>Restaurar copia</button>' +
      '<button type="button" class="ghost pg-danger" data-del="todo"><i data-lucide="trash-2" aria-hidden="true"></i>Borrar todo</button></div>' +
      '<input type="file" id="pgFile" accept=".json,application/json" hidden>';
    C.drawIcons();
  }
  /* Paso de confirmación, en la misma ventana. */
  function confirmStep(html, label, run) {
    pending = run;
    $("pgBody").innerHTML = html + '<div class="pg-actions"><button type="button" class="ghost is-main" data-pg="yes">' + label + '</button><button type="button" class="ghost" data-pg="no">Cancelar</button></div>';
    $("pgBody").querySelector('[data-pg="no"]').focus();
  }

  function askDelete(k) {
    var all = k === "todo", what = all ? "el progreso de todas las clases" : "el progreso del " + WF.classes[k].name;
    confirmStep("<p>Vas a borrar <b>" + esc(what) + "</b>: personaje, niveles hechos, habilidades compradas, repartos libres y profesiones. No se puede deshacer. Si tienes dudas, guarda antes una copia.</p>",
      all ? "Borrar todo" : "Borrar", function () { removeKeys(all ? "" : k); reload(); });
  }

  function readBackup(file) {
    if (!file) return;
    if (file.size > 1000000) { renderProgress("El archivo es demasiado grande para ser una copia de la Bitácora."); return; }
    var fr = new FileReader();
    fr.onerror = function () { renderProgress("No se ha podido leer el archivo."); };
    fr.onload = function () {
      var b = parseBackup(fr.result);
      if (b.error) { renderProgress(b.error); return; }
      var list = classesIn(function (k) { return b.data[k]; }, Object.keys(b.data));
      confirmStep("<p>Esta copia" + (b.date ? " es del <b>" + b.date.toLocaleDateString("es-ES", { day: "numeric", month: "long", year: "numeric" }) + "</b> y" : "") + " contiene:</p>" +
        (list.length ? progressTable(list, false) : '<p class="empty">Solo preferencias, sin personajes.</p>') +
        (b.skipped ? "<p>Se ignorarán " + b.skipped + " datos que no son válidos.</p>" : "") +
        "<p>Al restaurarla se sustituye <b>todo</b> lo guardado en este navegador.</p>", "Restaurar copia", function () {
          removeKeys("");
          Object.keys(b.data).forEach(function (k) { C.store.set(k, b.data[k]); });
          reload();
        });
    };
    fr.readAsText(file);
  }

  function openProgress() { renderProgress(); openDialog("dlgProgress"); }

  function mountProgress() {
    var d = makeDialog("dlgProgress", "Tu progreso", '<div id="pgBody"></div>');
    d.addEventListener("click", function (e) {
      var b = e.target.closest("button");
      if (!b) return;
      if (b.dataset.del) askDelete(b.dataset.del);
      else if (b.dataset.pg === "export") exportBackup();
      else if (b.dataset.pg === "import") $("pgFile").click();
      else if (b.dataset.pg === "no") { renderProgress(); d.querySelector('[data-pg="export"]').focus(); }
      else if (b.dataset.pg === "yes" && pending) pending();
    });
    d.addEventListener("change", function (e) { if (e.target.id === "pgFile") readBackup(e.target.files[0]); });
  }

  /* ---------- Ayuda ---------- */

  function singleKeys() { return C.store.get("wf:ui", {}).keys !== false; }
  function openHelp() { $("hlKeys").checked = singleKeys(); openDialog("dlgHelp"); }

  function mountHelp() {
    makeDialog("dlgHelp", "Ayuda",
      '<h3 class="sub">Atajos de teclado</h3><dl class="keys-list">' +
      [["Ctrl + K", "Buscar"], ["/", "Buscar", 1], ["+", "Subir un nivel", 1], ["-", "Bajar un nivel", 1], ["?", "Abrir esta ayuda", 1]].map(function (k) {
        return "<dt><kbd>" + k[0] + "</kbd></dt><dd>" + k[1] + "</dd>";
      }).join("") + "</dl>" +
      '<label class="hl-check"><input type="checkbox" id="hlKeys"> Usar los atajos de una sola tecla</label>' +
      '<h3 class="sub">Privacidad</h3><p>No hay cuentas, cookies ni seguimiento. Tu personaje y tu progreso se guardan solo en este navegador. ' +
      "Las fuentes se cargan de Google Fonts, los iconos de la interfaz de unpkg y las imágenes del juego y las fichas de objetos de Wowhead: esos servicios reciben tu dirección IP, como cualquier web que visitas.</p>" +
      '<h3 class="sub">Aviso legal</h3><p>Proyecto de fans, sin ánimo de lucro y sin relación con Blizzard Entertainment. World of Warcraft y sus imágenes son de Blizzard Entertainment.</p>');
    $("hlKeys").addEventListener("change", function (e) {
      var ui = C.store.get("wf:ui", {});
      ui.keys = e.target.checked;
      C.store.set("wf:ui", ui);
    });
  }

  /* ---------- Teclado ---------- */

  function bindKeys() {
    document.addEventListener("keydown", function (e) {
      if ((e.ctrlKey || e.metaKey) && !e.altKey && !e.shiftKey && e.key.toLowerCase() === "k") { e.preventDefault(); openSearch(); return; }
      if (e.defaultPrevented || e.ctrlKey || e.metaKey || e.altKey || document.querySelector("dialog[open]")) return;
      if (/^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName) || !singleKeys()) return;
      if (e.key === "/") { e.preventDefault(); openSearch(); }
      else if (e.key === "?") openHelp();
      else if (e.key === "+") C.setLevel(C.state.level + 1);
      else if (e.key === "-") C.setLevel(C.state.level - 1);
    });
  }

  /* ---------- Montaje ---------- */

  function mount() {
    $("tools").innerHTML =
      '<button type="button" class="tool tool-search" data-tool="search" aria-keyshortcuts="Control+K"><i data-lucide="search" aria-hidden="true"></i>Buscar <kbd>Ctrl K</kbd></button>' +
      '<button type="button" class="tool" data-tool="link"><i data-lucide="link" aria-hidden="true"></i>Copiar enlace</button>' +
      '<button type="button" class="tool" data-tool="progress"><i data-lucide="save" aria-hidden="true"></i>Tu progreso</button>' +
      '<button type="button" class="tool" data-tool="help"><i data-lucide="circle-help" aria-hidden="true"></i>Ayuda</button>';
    $("tools").addEventListener("click", function (e) {
      var b = e.target.closest("[data-tool]");
      if (b) ({ search: openSearch, link: copyLink, progress: openProgress, help: openHelp })[b.dataset.tool]();
    });

    var t = document.createElement("div");
    t.id = "toast"; t.className = "toast";
    t.setAttribute("role", "status");
    document.body.insertBefore(t, $("ready"));

    var up = document.createElement("button");
    up.type = "button"; up.id = "toTop"; up.className = "to-top"; up.hidden = true;
    up.setAttribute("aria-label", "Volver arriba"); up.title = "Volver arriba";
    up.innerHTML = '<i data-lucide="arrow-up" aria-hidden="true">↑</i>';
    up.addEventListener("click", function () { window.scrollTo(0, 0); $("main").focus({ preventScroll: true }); });
    $("main").tabIndex = -1;
    document.body.insertBefore(up, $("ready"));
    window.addEventListener("scroll", function () { up.hidden = window.scrollY < 900; }, { passive: true });

    mountSearch();
    mountProgress();
    mountHelp();
    bindKeys();
  }

  /* El pintado de la barra crea #tools; a partir de ahí basta con montar una vez. */
  var mounted = false;
  C.onRender(function () { if (!mounted) { mounted = true; mount(); } });
  C.toast = toast;

  /* ---------- Sin conexión ----------
     El manifiesto y el service worker solo funcionan servidos por http(s); con doble clic (file://) se omiten. */
  if (/^https?:$/.test(location.protocol)) {
    var m = document.createElement("link");
    m.rel = "manifest"; m.href = "manifest.webmanifest";
    document.head.appendChild(m);
    if ("serviceWorker" in navigator) window.addEventListener("load", function () {
      navigator.serviceWorker.register("sw.js").catch(function () { /* la web funciona igual sin él */ });
    });
    window.addEventListener("offline", function () { toast("Sin conexión. Puedes seguir usando la guía; algunas imágenes pueden faltar."); });
    window.addEventListener("online", function () { toast("Vuelves a tener conexión."); });
  }
})();
