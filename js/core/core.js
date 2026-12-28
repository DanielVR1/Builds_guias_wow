/*
 * Núcleo común a todas las páginas: estado del personaje, cabecera, barra de personaje
 * (clase, rama, facción, raza y nivel), consultas sobre los datos y avisos de cambio.
 * Cada página registra su función de pintado con WF.core.onRender(fn).
 */
(function () {
  "use strict";

  var WF = window.WF;
  var MAX = 60;

  var ICONS = {
    cls: { cazador: "classicon_hunter", paladin: "classicon_paladin" },
    spec: { bm: "ability_hunter_beasttaming", mm: "ability_marksmanship", sv: "ability_hunter_swiftstrike",
      holy: "spell_holy_holybolt", prot: "spell_holy_devotionaura", ret: "spell_holy_auraoflight" },
    race: { humano: "achievement_character_human_male", enano: "achievement_character_dwarf_male",
      elfo: "achievement_character_nightelf_male", orco: "achievement_character_orc_male",
      trol: "achievement_character_troll_male", tauren: "achievement_character_tauren_male",
      nomuerto: "achievement_character_undead_male", gnomo: "achievement_character_gnome_male",
      sky_a: "spell_nature_invisibilitytotem", sky_h: "spell_nature_invisibilitytotem" },
    faction: { horda: "inv_bannerpvp_01", alianza: "inv_bannerpvp_02" }
  };

  /* Orden de la pantalla de creación de personaje. */
  var CLASS_ORDER = ["guerrero", "paladin", "cazador", "picaro", "sacerdote", "chaman", "mago", "brujo", "druida"];

  var PAGES = [
    { id: "plan", href: "index.html", name: "Plan", ico: "list-checks" },
    { id: "mapa", href: "mapa.html", name: "Mapa", ico: "map" },
    { id: "talentos", href: "talentos.html", name: "Talentos", ico: "network", sub: [      // desplegable del menú
      { hash: "#clase", name: "Talentos de clase", d: "Tus tres ramas, un punto por nivel", ico: "network" },
      { hash: "#legado", name: "Talentos de Legado", d: "Puntos de cuenta, se ganan con retos", ico: "landmark" }
    ] },
    { id: "habilidades", href: "habilidades.html", name: "Habilidades", ico: "book-open" },
    { id: "mascotas", href: "mascotas.html", name: "Mascotas", ico: "paw-print", only: "cazador" },
    { id: "profesiones", href: "profesiones.html", name: "Profesiones", ico: "hammer" },
    { id: "equipo", href: "equipo.html", name: "Equipo", ico: "shield" },
    { id: "mazmorras", href: "mazmorras.html", name: "Mazmorras", ico: "castle" },
    { id: "clase", href: "clase.html", name: "Clase", ico: "scroll-text" }
  ];

  /* ---------- Utilidades ---------- */

  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function $(id) { return document.getElementById(id); }
  /* Solo propiedades propias: la URL puede traer «constructor» y similares. */
  function has(o, k) { return Object.prototype.hasOwnProperty.call(o, k); }
  function fmt(n) { return n.toLocaleString("es-ES"); }
  function clamp(n) { return Math.min(MAX, Math.max(1, n | 0)); }
  function pct(lvl) { return ((lvl - 1) / (MAX - 1)) * 100; }
  function icon(name, cls, alt) {
    return '<img class="' + (cls || "ico") + '" src="' + WF.iconUrl(name) + '" alt="' + esc(alt || "") + '" loading="lazy" decoding="async" onerror="this.style.visibility=\'hidden\'">';
  }

  /* ---------- Enlaces a Wowhead ---------- */

  /* Página de Wowhead (Forever) de la que salen los datos. o = { id, type, es, en, own, list }.
     Con identificador va directa a la ficha, en español. Sin él, al buscador: en español con el nombre oficial, y en
     inglés si el nombre lo puso esta guía (novedades de Forever sin traducción oficial) o solo lo hay en inglés.
     Con list («npcs»), a la lista filtrada por nombre: su buscador no encuentra nombres con apóstrofo como Ug'thok. */
  var WOWHEAD = "https://www.wowhead.com/forever/";
  var EXT_SVG = '<svg class="wh-ico" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M15 3h6v6M10 14 21 3M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/></svg>';
  var NEW_TAB = '<span class="sr"> (Wowhead, en otra pestaña)</span>';
  function wowhead(o) {
    if (o.id) return WOWHEAD + "es/" + (o.type || "item") + "=" + o.id;
    var es = !!o.es && !o.own, name = encodeURIComponent(es ? o.es : o.en || o.es);
    return WOWHEAD + (es ? "es/" : "") + (o.list ? o.list + "/name:" + name : "search?q=" + name);
  }
  /* Atributos del enlace: otra pestaña y sin contarle a Wowhead de qué página vienes. */
  function whAttrs(o) { return 'href="' + esc(wowhead(o)) + '" target="_blank" rel="noopener noreferrer"'; }
  /* Un nombre del juego como enlace. html ya va escapado. */
  function whName(o, html, cls) { return '<a class="' + (cls || "wh-name") + '" ' + whAttrs(o) + ">" + html + NEW_TAB + "</a>"; }
  /* Enlace pequeño con icono: «Ver en Wowhead» u otro texto que diga qué hay allí. */
  function whLink(o, label) { return '<a class="wh-link" ' + whAttrs(o) + ">" + EXT_SVG + esc(label || "Ver en Wowhead") + NEW_TAB + "</a>"; }
  /* Nombre de un objeto del equipo: enlace a su ficha y, si la página carga bocadillo.js, bocadillo al pasar el ratón.
     Los consejos generales («Malla del Mono») no son un objeto concreto: sin nombre en inglés no llevan enlace. */
  function itemName(it) {
    var cls = "iname q-" + (it.q || "u"), data = ' data-obj="' + esc(it.n) + '"';
    if (!it.en) return '<span class="' + cls + '"' + data + ' tabindex="0">' + esc(it.n) + "</span>";
    var inf = WF.itemInfo && has(WF.itemInfo, it.en) ? WF.itemInfo[it.en] : null;
    return '<a class="' + cls + '"' + data + " " + whAttrs({ id: inf && inf.id, en: it.en }) + ">" + esc(it.n) + NEW_TAB + "</a>";
  }

  var store = {
    get: function (k, d) {
      try { var v = localStorage.getItem(k); return v === null ? d : JSON.parse(v); } catch (e) { return d; }
    },
    set: function (k, v) {
      try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* sin almacenamiento */ }
    }
  };

  /* ---------- Estado ---------- */
  /* Cada clase recuerda su rama, facción, raza y nivel: el Cazador y el Paladín son personajes distintos. */

  function charOf(cls) {
    var c = WF.classes[cls];
    var saved = store.get("wf:char:" + cls, {});
    return {
      spec: saved.spec || c.defaultSpec,
      faction: saved.faction || c.defaultChar.faction,
      race: saved.race || c.defaultChar.race,
      level: saved.level || 1
    };
  }

  function racesFor(cls, faction) {
    return WF.classes[cls].races.filter(function (r) { return WF.races[r].faction === faction; });
  }

  function normalize(s) {
    var c = WF.classes[s.cls];
    if (!has(c.specs, s.spec)) s.spec = c.defaultSpec;
    if (!racesFor(s.cls, s.faction).length) s.faction = s.faction === "alianza" ? "horda" : "alianza";
    if (racesFor(s.cls, s.faction).indexOf(s.race) === -1) s.race = racesFor(s.cls, s.faction)[0];
    s.level = clamp(s.level);
    return s;
  }

  function loadState() {
    var q = new URLSearchParams(location.search);
    var cls = q.get("clase") || store.get("wf:cls", "cazador");
    if (!has(WF.classes, cls)) cls = "cazador";
    var ch = charOf(cls);
    return normalize({
      cls: cls,
      spec: q.get("rama") || ch.spec,
      faction: q.get("faccion") || ch.faction,
      race: q.get("raza") || ch.race,
      level: parseInt(q.get("nivel"), 10) || ch.level
    });
  }

  var state = loadState();
  var renderers = [];

  function query() {
    return "?" + new URLSearchParams({ clase: state.cls, rama: state.spec, faccion: state.faction, raza: state.race, nivel: state.level }).toString();
  }

  function persist() {
    store.set("wf:cls", state.cls);
    store.set("wf:char:" + state.cls, { spec: state.spec, faction: state.faction, race: state.race, level: state.level });
    try { history.replaceState(null, "", query() + location.hash); } catch (e) { /* file:// */ }
    document.querySelectorAll("[data-page-link]").forEach(function (a) {
      a.href = a.dataset.pageLink + query() + (a.dataset.hash || "");
    });
  }

  /* ---------- Consultas ---------- */

  function cls() { return WF.classes[state.cls]; }
  function spec() { return cls().specs[state.spec]; }
  /* Iconos de clase y rama: los del Cazador y el Paladín están en ICONS; el resto los trae cada clase en sus datos. */
  function clsIcon(k) { return WF.classes[k].icon || ICONS.cls[k]; }
  function specIcon(k, c) {
    var sp = WF.classes[c || state.cls].specs[k];
    return (sp && sp.icon) || ICONS.spec[k];
  }

  /* Las clases sin lista propia de habilidades por nivel la sacan del instructor (WF.trainer):
     [nombre, prioridad, facción, razas], un rango por línea. Los rangos de talento no entran;
     la facción y las razas se filtran al consultar con spellsAt(). */
  function deriveSpells() {
    Object.keys(WF.classes).forEach(function (k) {
      var c = WF.classes[k], tr = WF.trainer && WF.trainer[k];
      if (c.spells || !tr) return;
      var out = {};
      tr.train.forEach(function (r) {
        var inf = tr.info[r[1]], flag = r[4] || "";
        if (inf.tal) return;
        var name = inf.n + (r[2] > 1 ? " (rango " + r[2] + ")" : "") +
          (flag === "m" ? " (misión)" : flag === "l" ? " (libro)" : "");
        var fac = flag === "a" ? "alianza" : flag === "h" ? "horda" : "";
        (out[r[0]] = out[r[0]] || []).push([name, inf.p, fac, inf.race || null]);
      });
      c.spells = out;
      c.spellsFromTrainer = true;
    });
  }
  deriveSpells();

  /* Prioridad de una habilidad del instructor para tu rama. «clave:19» es clave hasta el nivel 19 y útil después;
     los talentos que coge tu reparto son siempre clave. */
  function prioOf(inf, lvl) {
    if (inf.tal && spec().talents.some(function (t) { return t[2] === inf.tal; })) return "clave";
    var v = ((inf.sp && inf.sp[state.spec]) || inf.p).split(":");
    return v[1] && lvl > +v[1] ? "util" : v[0];
  }
  /* Ficha del instructor de una habilidad a partir de su nombre, sin rango ni notas. */
  function trainerInfo(name) {
    var info = WF.trainer[state.cls].info, base = name.replace(/ \(.*$/, "");
    return Object.keys(info).map(function (k) { return info[k]; }).filter(function (i) { return i.n === base; })[0];
  }

  /* Habilidades que aprende tu personaje a un nivel: sin las de la otra facción ni las raciales de otras razas,
     y con la prioridad de tu rama. */
  function spellsAt(lvl) {
    var list = cls().spells[lvl];
    if (!list) return null;
    list = list.filter(function (x) {
      return (!x[2] || x[2] === state.faction) && (!x[3] || x[3].indexOf(state.race) !== -1);
    });
    list = list.map(function (x) {
      var inf = trainerInfo(x[0]);
      return inf ? [x[0], prioOf(inf, lvl), x[2], x[3]] : x;
    });
    return list.length ? list : null;
  }

  function segmentFor(lvl) {
    if (lvl >= 30) return WF.routes.shared.filter(function (s) { return lvl >= s.from && lvl <= s.to; }).pop();
    var list = WF.routes[state.faction].filter(function (s) {
      return lvl >= s.from && lvl <= s.to && (!s.races || s.races.indexOf(state.race) !== -1);
    });
    list.sort(function (a, b) { return ((b.races ? 1 : 0) - (a.races ? 1 : 0)) || b.from - a.from; });
    return list[0];
  }
  function segments() {
    return WF.routes[state.faction].filter(function (s) {
      return !s.races || s.races.indexOf(state.race) !== -1;
    }).concat(WF.routes.shared);
  }
  function hubOf(seg) { return seg.hub || (seg.hubs && seg.hubs[state.faction]) || ""; }

  function talentFor(lvl) {
    return spec().talents.filter(function (t) { return lvl >= t[0] && lvl <= t[1]; })[0];
  }
  function rankAt(t, lvl) {
    var p = t[3].split("/");
    return (+p[0] - (t[1] - lvl)) + "/" + p[1];
  }
  function nextTrainLevel(lvl) {
    for (var l = lvl + 1; l <= MAX; l++) if (spellsAt(l)) return l;
    return null;
  }
  function dungeonVisible(d) { return d.side === "ambas" || d.side === state.faction; }
  function bracket(list, lvl) {
    for (var i = 0; i < list.length; i++) if (lvl >= list[i].from && lvl < list[i].to) return list[i];
    return list[list.length - 1];
  }
  function inRange(list, lvl) {
    return list.filter(function (x) { return lvl >= x.from && lvl <= x.to; })[0] || list[list.length - 1];
  }
  /* Objetos del tramo que valen para tu rama y tu facción. */
  function gearFor(lvl) {
    var b = bracket(cls().gear, lvl);
    return {
      from: b.from, to: b.to,
      items: b.items.filter(function (it) {
        return (!it.specs || it.specs.indexOf(state.spec) !== -1) && (!it.faction || it.faction === state.faction);
      })
    };
  }

  /* ---------- Talentos de Legado (js/data/mundo/legado.js) ----------
     Los puntos son de la cuenta: se guardan en wf:legado, sin clase. Sin apuntar, se calculan con el nivel. */
  var legacy = {
    talent: function (id) {
      var res = null;
      WF.legacy.trees.forEach(function (tr) { tr.talents.forEach(function (t) { if (t.id === id) res = { t: t, tree: tr }; }); });
      return res;
    },
    /* Efecto de un talento con ese rango. */
    text: function (t, rank) {
      function at(list) { return list ? list[Math.max(1, rank) - 1] : ""; }
      return t.d.replace(/\{v\}/g, at(t.v)).replace("{w}", at(t.w)).replace(/ %/g, "\u00a0%");
    },
    goal: function () {
      var g = store.get("wf:legado", {}).goal;
      return g === "leveo" || (g && has(WF.legacy.goals, g)) ? g : state.level === MAX ? "mazmorras" : "leveo";
    },
    /* Puntos de un primer personaje a ese nivel, haciendo los retos de la ruta. */
    auto: function (lvl) { return WF.legacy.route.filter(function (r) { return lvl >= r.lvl; }).length; },
    /* Los que ha apuntado el usuario, o null. */
    saved: function () {
      var n = store.get("wf:legado", {}).pts;
      return typeof n === "number" ? Math.max(0, Math.min(WF.legacy.cap, n)) : null;
    },
    points: function () { var n = legacy.saved(); return n === null ? legacy.auto(state.level) : n; },
    save: function (change) { store.set("wf:legado", Object.assign({}, store.get("wf:legado", {}), change)); },
    /* Mejor reparto de tu rama para ese objetivo y esos puntos: [[talento, rangos], …] en orden. */
    build: function (goal, pts) {
      var L = WF.legacy, g = L.goals[goal], own = L.specs[state.cls][state.spec];
      if (goal === "leveo") return pts <= L.small ? own.few : own.many;
      return g.noReagent && !L.reagents[state.cls] ? g.noReagent : g.build;
    },
    /* Talento y rango que toca en el punto número n. */
    point: function (build, n) {
      var left = n, res = null;
      build.forEach(function (b) {
        if (!res && left <= b[1]) res = { t: legacy.talent(b[0]).t, tree: legacy.talent(b[0]).tree, rank: left };
        left -= b[1];
      });
      return res;
    },
    /* Rangos puestos con esos puntos: { talento: rango }. */
    ranks: function (build, pts) {
      var out = {};
      for (var n = 1; n <= pts; n++) { var p = legacy.point(build, n); if (p) out[p.t.id] = p.rank; }
      return out;
    },
    /* «Bien descansado 5/5 y Talentoso 1/5» */
    summary: function (build, pts) {
      var r = legacy.ranks(build, pts);
      return Object.keys(r).map(function (k) { var t = legacy.talent(k).t; return t.n + " " + r[k] + "/" + t.max; }).join(", ").replace(/, ([^,]*)$/, " y $1");
    },
    /* Pasar de 5 puntos obliga a reiniciar cuando el reparto largo no empieza por el corto. */
    resets: function () {
      var L = WF.legacy, few = legacy.ranks(legacy.build("leveo", L.small), L.small), many = legacy.ranks(legacy.build("leveo", L.cap), L.small);
      return Object.keys(few).some(function (k) { return few[k] !== many[k]; });
    }
  };

  /* ---------- Cabecera y barra de personaje ---------- */

  function buildShell() {
    var page = document.body.dataset.page;
    var host = $("shell");
    host.innerHTML =
      '<a class="skip" href="#main">Saltar al contenido</a>' +
      '<header class="topbar"><div class="topbar-in">' +
        '<a class="brand" data-page-link="index.html" href="index.html">' +
          '<svg class="brand-mark" viewBox="0 0 32 32" aria-hidden="true"><path d="M16 2 L28 16 L16 30 L4 16Z"/><path d="M16 8 L22 16 L16 24 L10 16Z" class="inner"/></svg>' +
          '<span class="brand-name">Bitácora de Leveo</span><span class="brand-sub">WoW: Forever</span></a>' +
        '<nav class="topnav" aria-label="Páginas">' + PAGES.map(function (p) {
          var a = '<a data-page-link="' + p.href + '" href="' + p.href + '"' + (p.only ? ' data-only="' + p.only + '"' : "") + (p.id === page ? ' aria-current="page"' : "") + '><i data-lucide="' + p.ico + '" aria-hidden="true"></i><span>' + p.name + "</span></a>";
          return !p.sub ? a : '<div class="nav-drop">' + a +
            '<button type="button" class="nav-more" aria-expanded="false" aria-controls="nav-' + p.id + '" aria-label="Apartados de ' + p.name + '"><svg viewBox="0 0 12 8" aria-hidden="true"><path d="M1 1l5 5 5-5"/></svg></button>' +
            '<ul class="nav-menu" id="nav-' + p.id + '">' + p.sub.map(function (s) {
              return '<li><a data-page-link="' + p.href + '" data-hash="' + s.hash + '" href="' + p.href + s.hash + '"><i data-lucide="' + s.ico + '" aria-hidden="true"></i><span><b>' + s.name + "</b><small>" + s.d + "</small></span></a></li>";
            }).join("") + "</ul></div>";
        }).join("") + "</nav>" +
      "</div></header>" +
      '<div class="charbar"><div class="charbar-in">' +
        '<div class="cb-group cb-compact cb-classes" role="radiogroup" aria-label="Clase" id="cbClass"></div>' +
        '<div class="cb-group cb-compact cb-specs" role="radiogroup" aria-label="Rama" id="cbSpec"></div>' +
        '<div class="cb-group cb-compact" role="radiogroup" aria-label="Facción" id="cbFaction"></div>' +
        '<div class="cb-race" id="cbRaceBox">' +
          '<button type="button" class="cb-race-btn" id="cbRace" aria-haspopup="listbox" aria-expanded="false" aria-controls="cbRaceList"></button>' +
          '<ul class="cb-race-list" id="cbRaceList" role="listbox" aria-label="Raza" tabindex="-1" hidden></ul>' +
        "</div>" +
        '<div class="cb-level">' +
          '<button type="button" class="lv-btn" id="cbPrev" aria-label="Nivel anterior"><i data-lucide="minus" aria-hidden="true">−</i></button>' +
          '<label class="lv-box" for="cbLevel"><span>Nivel</span><b id="cbLvl">1</b></label>' +
          '<button type="button" class="lv-btn" id="cbNext" aria-label="Nivel siguiente"><i data-lucide="plus" aria-hidden="true">+</i></button>' +
          '<span class="lv-sep" aria-hidden="true"></span>' +
          '<input type="range" id="cbLevel" min="1" max="' + MAX + '" step="1" aria-label="Nivel del personaje (1 a ' + MAX + ')">' +
        "</div>" +
      "</div></div>" +
      '<div class="subbar"><details class="news" id="news"><summary><i data-lucide="sparkles" aria-hidden="true"></i>Últimos cambios de Blizzard para tu clase</summary><ul id="newsList"></ul></details>' +
        '<div class="tools" id="tools"></div></div>' +
      '<p class="render-error" id="renderError" role="alert" hidden>Una parte de esta página no se ha podido mostrar. Recarga la página. Si sigue igual, guarda una copia en «Tu progreso» y borra los datos de esta clase.</p>';      // los botones de #tools los pone ui.js
    bindShell();
  }

  /* Grupo de la barra que tiene el foco: al repintar sus botones se perdería. */
  function focusedGroup() {
    var g = document.activeElement && document.activeElement.closest && document.activeElement.closest('.charbar [role="radiogroup"]');
    return g && g.id;
  }

  function renderShell() {
    var c = cls(), focusId = focusedGroup();
    document.body.dataset.class = state.cls;
    /* Páginas de una sola clase (Mascotas): fuera del menú para las demás clases, también estando en ella,
       para que el menú no cambie de ancho al pasar de una página a otra. */
    document.querySelectorAll(".topnav [data-only]").forEach(function (a) {
      a.hidden = a.dataset.only !== state.cls;
    });
    $("cbClass").innerHTML = CLASS_ORDER.filter(function (k) { return WF.classes[k]; }).map(function (k) {
      return '<button type="button" role="radio" class="cb-btn cls-' + k + '" data-cls="' + k + '" aria-checked="' + (k === state.cls) + '" tabindex="' + (k === state.cls ? 0 : -1) + '" title="' + esc(WF.classes[k].name) + '" aria-label="' + esc(WF.classes[k].name) + '">' +
        icon(clsIcon(k)) + "<span>" + esc(WF.classes[k].name) + "</span></button>";
    }).join("");
    $("cbSpec").innerHTML = Object.keys(c.specs).map(function (k) {
      var sp = c.specs[k];
      return '<button type="button" role="radio" class="cb-btn" data-spec="' + k + '" aria-checked="' + (k === state.spec) + '" tabindex="' + (k === state.spec ? 0 : -1) + '" title="' + esc(sp.name + ": " + sp.summary) + '" aria-label="' + esc(sp.name) + '">' +
        icon(specIcon(k)) + "<span>" + esc(sp.short || sp.name) + "</span></button>";
    }).join("");
    $("cbFaction").innerHTML = ["alianza", "horda"].map(function (f) {
      var ok = racesFor(state.cls, f).length > 0;
      return '<button type="button" role="radio" class="cb-btn fac-' + f + '" data-faction="' + f + '" aria-checked="' + (f === state.faction) + '" tabindex="' + (f === state.faction ? 0 : -1) + '" title="' + WF.factions[f].name + (ok ? "" : ": tu clase no puede ser de esta facción") + '" aria-label="' + WF.factions[f].name + '"' + (ok ? "" : " disabled") + ">" +
        icon(ICONS.faction[f]) + "<span>" + WF.factions[f].name + "</span></button>";
    }).join("");
    if (focusId) $(focusId).querySelector('[aria-checked="true"]').focus();
    $("cbRace").innerHTML = '<span class="cb-race-cur">' + icon(ICONS.race[state.race]) + "<span>" + esc(WF.races[state.race].name) + "</span></span>" +
      '<svg class="cb-race-chev" viewBox="0 0 12 8" aria-hidden="true"><path d="M1 1l5 5 5-5"/></svg>';
    $("cbRace").setAttribute("aria-label", "Raza: " + WF.races[state.race].name);
    $("cbRaceList").innerHTML = racesFor(state.cls, state.faction).map(function (r) {
      return '<li role="option" id="race-' + r + '" data-race="' + r + '" aria-selected="' + (r === state.race) + '">' +
        icon(ICONS.race[r]) + '<span class="ro-name">' + esc(WF.races[r].name) + '</span><span class="ro-start">' + esc(WF.races[r].start) + "</span>" +
        '<svg class="ro-check" viewBox="0 0 16 16" aria-hidden="true"><path d="M3 8.5l3.2 3L13 4.5"/></svg></li>';
    }).join("");
    closeRaceList(false);
    $("cbLvl").textContent = state.level;
    $("cbLevel").value = state.level;
    $("cbLevel").style.setProperty("--p", (state.level - 1) / (MAX - 1));
    $("cbLevel").setAttribute("aria-valuetext", "Nivel " + state.level);
    $("cbPrev").disabled = state.level <= 1;
    $("cbNext").disabled = state.level >= MAX;
    var news = WF.news.filter(function (n) { return !n.cls || n.cls === state.cls; });
    $("newsList").innerHTML = news.map(function (n) { return "<li><b>" + esc(n.date) + "</b> " + esc(n.text) + "</li>"; }).join("");
    $("news").hidden = !news.length;
    document.title = (document.body.dataset.title || "Bitácora de Leveo") + ": " + c.name + " " + spec().name + ", nivel " + state.level;
  }

  /* Desplegable del menú: con el ratón se abre al pasar (CSS); con teclado, con su botón. Escape y salir lo cierran. */
  function bindDrop(box) {
    var btn = box.querySelector(".nav-more");
    function open(on) { box.classList.toggle("is-open", on); btn.setAttribute("aria-expanded", String(on)); }
    btn.addEventListener("click", function () { open(btn.getAttribute("aria-expanded") !== "true"); });
    box.querySelector(".nav-menu").addEventListener("click", function (e) {
      if (e.target.closest("a")) { open(false); box.classList.add("is-shut"); }
    });
    box.addEventListener("mouseleave", function () { box.classList.remove("is-shut"); open(false); });
    box.addEventListener("focusout", function (e) { if (!box.contains(e.relatedTarget)) open(false); });
    document.addEventListener("keydown", function (e) {
      if (e.key !== "Escape") return;
      if (box.querySelector(".nav-menu").contains(document.activeElement)) btn.focus();
      if (box.matches(":hover")) box.classList.add("is-shut");
      open(false);
    });
  }

  function bindShell() {
    $("cbClass").addEventListener("click", function (e) {
      var b = e.target.closest("[data-cls]");
      if (!b || b.dataset.cls === state.cls) return;
      persist();
      var ch = charOf(b.dataset.cls);
      state.cls = b.dataset.cls;
      state.spec = ch.spec; state.faction = ch.faction; state.race = ch.race; state.level = ch.level;
      normalize(state);
      render(false);
    });
    $("cbSpec").addEventListener("click", function (e) {
      var b = e.target.closest("[data-spec]");
      if (b && b.dataset.spec !== state.spec) { state.spec = b.dataset.spec; render(false); }
    });
    $("cbFaction").addEventListener("click", function (e) {
      var b = e.target.closest("[data-faction]");
      if (!b || b.disabled || b.dataset.faction === state.faction) return;
      state.faction = b.dataset.faction;
      state.race = "";
      normalize(state);
      render(false);
    });
    bindRaceList();
    document.querySelectorAll(".nav-drop").forEach(bindDrop);
    $("cbPrev").addEventListener("click", function () { setLevel(state.level - 1); });
    $("cbNext").addEventListener("click", function () { setLevel(state.level + 1); });
    $("cbLevel").addEventListener("input", function (e) { setLevel(parseInt(e.target.value, 10)); });

    /* Grupos de botones de radio, en la barra y en cualquier página (patrón «radio group» de ARIA):
       las flechas eligen y el tabulador se para una sola vez por grupo. */
    document.addEventListener("keydown", function (e) {
      var step = { ArrowLeft: -1, ArrowUp: -1, ArrowRight: 1, ArrowDown: 1 }[e.key];
      var g = step && e.target.closest && e.target.closest('[role="radiogroup"]');
      if (!g || e.ctrlKey || e.metaKey || e.altKey) return;
      var items = radiosOf(g), i = items.indexOf(e.target);
      if (i === -1) return;
      e.preventDefault();
      var to = (i + step + items.length) % items.length, label = g.getAttribute("aria-label");
      items[to].click();
      /* Al elegir, la página puede volver a pintar el grupo entero: se busca por su nombre. */
      if (!g.isConnected) g = byAttr('[role="radiogroup"]', "aria-label", label);
      roveRadios();
      if (g && radiosOf(g)[to]) radiosOf(g)[to].focus();
    });
    /* En window, para ir después de los clics que atiende cada página. */
    window.addEventListener("click", function (e) {
      if (e.target.closest && e.target.closest("button, [role=tab], input")) roveRadios();
    });
  }

  function radiosOf(g) {
    return Array.prototype.filter.call(g.querySelectorAll('[role="radio"]'), function (x) { return !x.disabled; });
  }
  function byAttr(sel, name, value) {
    return Array.prototype.filter.call(document.querySelectorAll(sel), function (x) { return x.getAttribute(name) === value; })[0] || null;
  }
  /* Solo la opción elegida entra en el orden del tabulador. */
  function roveRadios() {
    document.querySelectorAll('[role="radiogroup"]').forEach(function (g) {
      radiosOf(g).forEach(function (x) { x.tabIndex = x.getAttribute("aria-checked") === "true" ? 0 : -1; });
    });
  }

  /* ---------- Desplegable de raza ----------
     Lista propia (patrón «listbox» de ARIA) en lugar de <select>: la lista nativa la pinta el sistema
     y no se puede igualar al resto de la barra. El foco se queda en la lista y la opción activa
     se marca con aria-activedescendant. */
  function raceOptions() { return Array.prototype.slice.call($("cbRaceList").querySelectorAll('[role="option"]')); }

  function setActiveRace(li) {
    raceOptions().forEach(function (o) { o.classList.toggle("is-active", o === li); });
    if (!li) return;
    $("cbRaceList").setAttribute("aria-activedescendant", li.id);
    li.scrollIntoView({ block: "nearest" });
  }

  function openRaceList() {
    var list = $("cbRaceList");
    list.hidden = false;
    $("cbRace").setAttribute("aria-expanded", "true");
    setActiveRace(list.querySelector('[aria-selected="true"]') || raceOptions()[0]);
    list.focus();
  }

  function closeRaceList(focusBtn) {
    var list = $("cbRaceList");
    if (!list || list.hidden) return;
    list.hidden = true;
    list.removeAttribute("aria-activedescendant");
    $("cbRace").setAttribute("aria-expanded", "false");
    if (focusBtn) $("cbRace").focus();
  }

  function pickRace(li) {
    if (!li) return;
    var r = li.dataset.race;
    closeRaceList(true);
    if (r !== state.race) { state.race = r; render(false); $("cbRace").focus(); }
  }

  function bindRaceList() {
    var btn = $("cbRace"), list = $("cbRaceList");
    btn.addEventListener("click", function () { if (list.hidden) openRaceList(); else closeRaceList(true); });
    btn.addEventListener("keydown", function (e) {
      if (e.key === "ArrowDown" || e.key === "ArrowUp") { e.preventDefault(); openRaceList(); }
    });
    list.addEventListener("click", function (e) { pickRace(e.target.closest('[role="option"]')); });
    list.addEventListener("mousemove", function (e) {
      var li = e.target.closest('[role="option"]');
      if (li && !li.classList.contains("is-active")) setActiveRace(li);
    });
    list.addEventListener("keydown", function (e) {
      var opts = raceOptions(), cur = list.querySelector(".is-active"), i = opts.indexOf(cur);
      if (e.key === "ArrowDown") { e.preventDefault(); setActiveRace(opts[Math.min(i + 1, opts.length - 1)]); }
      else if (e.key === "ArrowUp") { e.preventDefault(); setActiveRace(opts[Math.max(i - 1, 0)]); }
      else if (e.key === "Home") { e.preventDefault(); setActiveRace(opts[0]); }
      else if (e.key === "End") { e.preventDefault(); setActiveRace(opts[opts.length - 1]); }
      else if (e.key === "Enter" || e.key === " ") { e.preventDefault(); pickRace(cur); }
      else if (e.key === "Escape") { e.preventDefault(); closeRaceList(true); }
      else if (e.key === "Tab") closeRaceList(false);
      else if (e.key.length === 1) {
        /* Teclear una letra salta a la siguiente raza que empieza por ella. */
        var k = e.key.toLowerCase(), n = opts.length;
        for (var j = 1; j <= n; j++) {
          var o = opts[(i + j) % n];
          if (o.querySelector(".ro-name").textContent.toLowerCase().indexOf(k) === 0) { setActiveRace(o); break; }
        }
      }
    });
    list.addEventListener("focusout", function (e) {
      if (!$("cbRaceBox").contains(e.relatedTarget)) closeRaceList(false);
    });
    document.addEventListener("pointerdown", function (e) {
      if (!$("cbRaceBox").contains(e.target)) closeRaceList(false);
    });
  }

  /* ---------- Ciclo de pintado ---------- */

  function render(animate) {
    renderShell();
    $("renderError").hidden = true;
    renderers.forEach(function (fn) {
      /* Un fallo en una parte no deja en blanco las demás. El error sigue saliendo en la consola. */
      try { fn(state, animate); } catch (e) {
        $("renderError").hidden = false;
        setTimeout(function () { throw e; });
      }
    });
    persist();
    drawIcons();
    roveRadios();
  }

  /* Iconos de interfaz (Lucide): cambia cada <i data-lucide="nombre"> por su SVG. Sin conexión, se quedan vacíos. */
  function drawIcons() {
    if (window.lucide) window.lucide.createIcons({ attrs: { "stroke-width": 1.75 } });
  }

  function setLevel(l) {
    l = clamp(l);
    if (l === state.level) return;
    state.level = l;
    render(true);
  }

  /* ---------- Enlaces directos (#tipo:valor) ----------
     Cada página dice con onAnchor() cómo enseñar lo que pide el ancla; spot() lo trae a la vista y lo señala. */
  var anchorFn = null;

  function openAnchor(hash) {
    var h = (typeof hash === "string" ? hash : location.hash).slice(1);      // como escucha de eventos recibe el evento
    if (!anchorFn || !h) return;
    try { h = decodeURIComponent(h); } catch (e) { /* ancla mal escrita: se usa tal cual */ }
    var i = h.indexOf(":");
    anchorFn(i === -1 ? "" : h.slice(0, i), h.slice(i + 1));
  }
  window.addEventListener("hashchange", openAnchor);

  function spot(el) {
    if (!el) return;
    function show() { el.scrollIntoView({ block: "center" }); }
    show();
    if (document.readyState !== "complete") window.addEventListener("load", show, { once: true });   // las fuentes mueven la página
    el.classList.add("is-spot");
    setTimeout(function () { el.classList.remove("is-spot"); }, 3000);
  }
  /* Elemento cuyo data-<clave> vale exactamente eso. */
  function byData(sel, key, value) {
    return Array.prototype.filter.call(document.querySelectorAll(sel), function (x) { return x.dataset[key] === value; })[0] || null;
  }

  WF.core = {
    MAX: MAX, ICONS: ICONS, PAGES: PAGES,
    get state() { return state; },
    store: store, esc: esc, has: has, CLASS_ORDER: CLASS_ORDER, fmt: fmt, pct: pct, icon: icon, $: $,
    wowhead: wowhead, whAttrs: whAttrs, whName: whName, whLink: whLink, itemName: itemName,
    cls: cls, spec: spec, racesFor: racesFor, clsIcon: clsIcon, specIcon: specIcon,
    segmentFor: segmentFor, segments: segments, hubOf: hubOf,
    talentFor: talentFor, rankAt: rankAt, nextTrainLevel: nextTrainLevel, spellsAt: spellsAt, prioOf: prioOf,
    dungeonVisible: dungeonVisible, bracket: bracket, inRange: inRange, gearFor: gearFor, legacy: legacy,
    query: query, setLevel: setLevel, drawIcons: drawIcons,
    setSpec: function (s) { if (cls().specs[s]) { state.spec = s; render(false); } },
    onRender: function (fn) { renderers.push(fn); },
    onAnchor: function (fn) { anchorFn = fn; }, openAnchor: openAnchor, spot: spot, byData: byData,
    toast: function () {},       // ui.js pone el aviso de verdad
    shareHash: null,             // la página puede añadir algo propio al enlace que se copia
    start: function () { buildShell(); render(false); openAnchor(); }
  };
})();
