/* Página «Profesiones»: guía 1–300 de las 12 profesiones, cuáles elegir con tu clase, acampada, Favor del mercader y Legado.
   Textos en js/data/profesiones/professions.js; rutas, instructores y objetos en js/data/profesiones/prof-rutas.js. */
(function () {
  "use strict";

  var WF = window.WF, C = WF.core, $ = C.$, esc = C.esc, P = WF.profs, R = WF.profRoutes, IT = WF.profItems;
  var TABS = { guia: "pfGuia", elegir: "pfElegir", acampada: "pfAcampada", favor: "pfFavor" };
  var VIEWS = [["ruta", "Ruta 1–300"], ["recetas", "Recetas"], ["instructores", "Instructores"], ["extras", "Acampada y consejos"]];
  var RECIPE = /^(Recipe|Plans|Pattern|Schematic|Formula|Manual): /;

  var tab = "guia", view = "ruta", sel = null, drawnFor = null;
  var shopMode = "resto", sideMode = "mia";
  function readHash() {
    var h = location.hash.slice(1);
    if (TABS[h]) tab = h; else if (P.list[h]) { tab = "guia"; sel = h; }
  }
  readHash();

  /* ---------- Datos guardados: { sel, have: { alquimia: 120, … } } por clase ---------- */

  function saved() {
    var s = C.store.get("wf:prof:" + C.state.cls, null);
    if (!s || typeof s !== "object") s = {};
    if (!s.have || typeof s.have !== "object") s.have = {};
    return s;
  }
  function save(s) { C.store.set("wf:prof:" + C.state.cls, s); }
  function current() {
    var s = saved();
    return sel || (P.list[s.sel] ? s.sel : P.classes[C.state.cls].level[0]);
  }
  function have(k) { return Math.max(0, Math.min(300, parseInt(saved().have[k], 10) || 0)); }
  function setHash() {
    try { history.replaceState(null, "", location.search + "#" + (tab === "guia" ? current() : tab)); } catch (e) { /* file:// */ }
  }

  /* ---------- Piezas comunes ---------- */

  /* Objeto del juego: icono y nombre en español, enlace a su ficha de Wowhead; el resto de detalles, en su bocadillo (bocadillo.js). */
  function item(en, text) {
    var it = IT[en];
    if (!it) return esc(text || en);
    var inf = C.has(WF.itemInfo, en) ? WF.itemInfo[en] : null;
    return C.whName({ id: inf && inf.id, en: en }, C.icon(it[1], "ico xs") + esc(text || it[0]), "it" + (it[2] ? " q-" + it[2] : "")).replace("<a ", '<a data-obj="' + esc(en) + '" ');
  }
  /* Texto de datos con referencias @{English name} o @{English name|texto}. */
  function rich(s) {
    return String(s).split(/(@\{[^}]+\})/).map(function (part) {
      var m = part.match(/^@\{([^}|]+)(?:\|([^}]*))?\}$/);
      return m ? item(m[1], m[2]) : esc(part);
    }).join("");
  }
  function name(k) { return esc(P.list[k].n); }
  function profBtn(k) {
    return '<button type="button" class="pf-chip" data-prof="' + k + '">' + C.icon(P.list[k].i, "ico sm") + name(k) + "</button>";
  }
  function row(cells, cls) {
    return "<tr" + (cls ? ' class="' + cls + '"' : "") + ">" + cells.map(function (c) { return "<td>" + c + "</td>"; }).join("") + "</tr>";
  }
  /* Las celdas llegan ya escapadas. rowCls(i) devuelve la clase de la fila. */
  function table(cols, rows, cls, rowCls) {
    return '<table class="pf-table' + (cls ? " " + cls : "") + '"><thead><tr>' + cols.map(function (c) { return '<th scope="col">' + esc(c) + "</th>"; }).join("") + "</tr></thead><tbody>" +
      rows.map(function (r, i) { return typeof r === "string" ? r : row(r, rowCls ? rowCls(i) : ""); }).join("") + "</tbody></table>";
  }
  function seg(attr, label, opts, value) {
    return '<div class="seg" role="radiogroup" aria-label="' + esc(label) + '">' + opts.map(function (o) {
      return '<button type="button" role="radio" data-' + attr + '="' + o[0] + '" aria-checked="' + (o[0] === value) + '">' + esc(o[1]) + "</button>";
    }).join("") + "</div>";
  }
  function bullets(arr) { return '<ul class="pf-bullets">' + arr.map(function (t) { return "<li>" + rich(t) + "</li>"; }).join("") + "</ul>"; }
  function flow(steps) { return '<ol class="pf-flow">' + steps.map(function (s) { return '<li class="card"><b>' + esc(s[0]) + "</b><p>" + esc(s[1]) + "</p></li>"; }).join("") + "</ol>"; }
  function mySide(a, h) { return C.state.faction === "alianza" ? a : h; }
  function sideName() { return WF.factions[C.state.faction].name; }
  function ranksOf(k) { var p = P.list[k]; return P.ranks[p.ranks || p.type]; }

  /* Coste de un rango o cómo se aprende, para seguir una frase. */
  function cost(r) { return !r[5] ? "" : /^\d/.test(r[5]) ? " por " + esc(r[5]) : ": " + rich(r[5]); }

  /* ---------- Cálculos según tu habilidad ---------- */

  function visible(tr) { return tr[1] === "b" || tr[1] === mySide("a", "h"); }

  /* Materiales de la ruta desde una habilidad, sin lo que fabricas tú por el camino: [nombre, cantidad, "v" | "s"]. */
  function materials(k, from) {
    var r = R[k], made = {}, sum = {}, order = [], where = {};
    r.steps.forEach(function (s) { made[s[3]] = 1; });
    r.steps.forEach(function (s) {
      if (s[1] <= from) return;
      var part = from > s[0] ? (s[1] - from) / (s[1] - s[0]) : 1;
      s[4].forEach(function (m) {
        if (made[m[1]]) return;
        if (!(m[1] in sum)) { sum[m[1]] = 0; order.push(m[1]); }
        sum[m[1]] += Math.ceil(m[0] * part);
      });
    });
    r.shop.forEach(function (x) { where[x[0]] = x[2]; });
    /* Herramientas de la lista que no son material de ningún paso ni recetas (el martillo de herrero). */
    var tools = from > 1 ? [] : r.shop.filter(function (x) { return !(x[0] in sum) && !RECIPE.test(x[0]); });
    return tools.concat(order.map(function (n) { return [n, sum[n], where[n] || "s"]; }));
  }

  /* Zonas de un tramo de recolección para tu facción. */
  function zonesFor(r) { return [mySide(r[3], r[2]), r[4]].filter(Boolean).join(", "); }

  /* ---------- Apartado «Guía por profesión» ---------- */

  function renderList() {
    var cur = current(), rec = P.classes[C.state.cls].level;
    $("pfList").innerHTML = P.groups.map(function (g) {
      return '<p class="pf-group">' + esc(g[1]) + "</p>" + P.order.filter(function (k) { return P.list[k].type === g[0]; }).map(function (k) {
        var h = have(k);
        return '<button type="button" class="pf-item" data-prof="' + k + '"' + (k === cur ? ' aria-current="true"' : "") + ">" + C.icon(P.list[k].i, "ico") +
          '<span class="pf-item-n">' + name(k) + (rec.indexOf(k) !== -1 ? '<small title="Recomendada para tu clase mientras subes">para tu clase</small>' : "") + "</span>" +
          '<span class="pf-item-v">' + (h || "") + '</span><span class="pf-bar" aria-hidden="true"><i style="width:' + (h / 3) + '%"></i></span></button>';
      }).join("");
    }).join("");
  }

  function renderDetail() {
    var k = current(), p = P.list[k], h = have(k), n = P.counts[k];
    var views = VIEWS.filter(function (v) { return v[0] !== "recetas" || p.buy || p.fresh || p.specs; });
    if (!views.some(function (v) { return v[0] === view; })) view = "ruta";
    $("pfDetail").innerHTML =
      '<div class="card pf-hero">' +
        '<div class="pf-hero-top">' + C.icon(p.i, "ico pf-big") + "<div><h2>" + name(k) + "</h2><p>" + rich(p.summary) + "</p></div>" +
          (n ? '<p class="pf-count"><b>' + n[0] + "</b> recetas nuevas</p>" : "") + "</div>" +
        '<dl class="pf-facts"><dt>Para quién</dt><dd>' + rich(p.who) + "</dd><dt>Mejor pareja</dt><dd>" + rich(p.pair) + "</dd><dt>A nivel 60</dt><dd>" + rich(p.end) + "</dd></dl>" +
        '<details class="pf-new"><summary>Qué cambia en Forever</summary>' + bullets(p.changes) + "</details>" +
      "</div>" +
      '<div class="card pf-skill"><label for="pfSkill">Tu habilidad</label>' +
        '<button type="button" class="pf-step" data-skill="-5" aria-label="Restar 5 de habilidad">−</button>' +
        '<input type="number" id="pfSkill" min="0" max="300" value="' + h + '">' +
        '<button type="button" class="pf-step" data-skill="5" aria-label="Sumar 5 de habilidad">+</button>' +
        '<input type="range" id="pfRange" min="0" max="300" step="1" value="' + h + '" aria-label="Habilidad, de 0 a 300">' +
        '<div class="pf-now" id="pfNow" aria-live="polite"></div></div>' +
      '<div class="pf-row">' + seg("view", "Contenido de la guía", views, view) + "</div>" +
      '<div id="pfView"></div>';
    renderNow();
    renderView();
  }

  /* Qué te toca: rango siguiente, requisitos y paso actual de la ruta. */
  function renderNow() {
    var k = current(), p = P.list[k], h = have(k), lvl = C.state.level, out = [];
    if (h >= 300) {
      $("pfNow").innerHTML = "<p><b>Profesión al máximo.</b> Mira las recetas de 300 y los objetos de acampada.</p>";
      return;
    }
    if (!h) {
      var near = R[k].trainers[0][1].filter(visible)[0];
      out.push("<p><b>Aún no la tienes.</b> " + (near ? "Apréndela con " + esc(near[0]) + " (" + esc(near[2]) + ") o con cualquier otro instructor de aprendiz." : "Apréndela con cualquier instructor de aprendiz.") + "</p>");
    } else {
      var next = ranksOf(k).filter(function (r) { return r[1] >= h && r[3]; })[0];
      if (next) {
        var miss = [];
        if (h < next[3]) miss.push("habilidad " + next[3] + " (te faltan " + (next[3] - h) + ")");
        if (lvl < next[4]) miss.push("nivel " + next[4] + " (te faltan " + (next[4] - lvl) + ")");
        out.push(miss.length ? "<p>Para aprender " + esc(next[0]) + " necesitas " + miss.join(" y ") + ".</p>"
          : '<p><b class="pf-ok">Ya puedes aprender ' + esc(next[0]) + "</b> (hasta " + next[2] + ")" + cost(next) + ".</p>");
      }
    }
    var st = (R[k].steps || []).filter(function (s) { return s[1] > h; })[0];
    if (st) out.push("<p>Ahora: unas " + (h > st[0] ? Math.ceil(st[2] * (st[1] - h) / (st[1] - st[0])) : st[2]) + " × " + item(st[3]) + ", hasta " + st[1] + ".</p>");
    var zone = (p.route || []).filter(function (r) { return r[1] > h; })[0];
    if (zone) out.push("<p>Ahora: " + esc(zonesFor(zone)) + ".</p>");
    $("pfNow").innerHTML = out.join("");
  }

  function renderView() {
    var k = current();
    $("pfView").innerHTML = { ruta: viewRoute, recetas: viewRecipes, instructores: viewTrainers, extras: viewExtras }[view](k, P.list[k], have(k));
  }

  /* Habilidad a la que la receta se pone verde y gris. Sin dato fiable, un guion. */
  function colors(c) {
    if (!c) return '<span class="muted" title="Sin dato contrastado">—</span>';
    return '<span class="pf-colors"><span class="pc-g" title="Verde desde ' + c[0] + ': sube a veces">' + c[0] + '</span><span class="pc-x" title="Gris desde ' + c[1] + ': ya no sube">' + c[1] + "</span></span>";
  }

  function viewRoute(k, p, h) {
    var out = "", found = false;
    function rowState(to) {
      if (to <= h) return "is-done";
      if (found) return "";
      found = true;
      return "is-now";
    }
    if (R[k].steps) {
      var rows = [];
      R[k].steps.forEach(function (s) {
        rows.push(row(['<b class="pf-rng">' + s[0] + "–" + s[1] + "</b>",
          '<span class="pf-n">' + s[2] + " ×</span> " + item(s[3]) + (s[5] ? '<small class="pf-sub">' + rich(s[5]) + "</small>" : ""),
          s[4].map(function (m) { return '<span class="pf-mat">' + m[0] + " " + item(m[1]) + "</span>"; }).join(""), colors(s[6])], rowState(s[1])));
        /* Aviso de entrenar dentro del paso en el que alcanzas la habilidad que pide el rango. */
        ranksOf(k).forEach(function (r) {
          if (r[3] && r[3] >= s[0] && r[3] < s[1]) {
            rows.push('<tr class="is-rank"><td colspan="4">Con habilidad ' + r[3] + (r[4] ? " y nivel " + r[4] : "") + ", aprende <b>" + esc(r[0]) + "</b> (hasta " + r[2] + ")" + cost(r) + ".</td></tr>");
          }
        });
      });
      out += '<h3 class="sub">Ruta del 1 al 300</h3><p class="tp-lead">Las cantidades incluyen algún intento de más. Pasa al paso siguiente al llegar a su habilidad, aunque te sobren materiales.</p>' +
        table(["Habilidad", "Fabrica", "Materiales", "Verde y gris"], rows, "pf-steps") +
        '<p class="pf-legend"><span><i class="pc-g"></i>Verde: desde esa habilidad solo sube a veces</span><span><i class="pc-x"></i>Gris: ya no sube</span></p>';
      if (p.how) out += '<h3 class="sub">Cómo va cada tramo</h3><div class="pf-how">' + p.how.map(function (x) { return "<b>" + esc(x.r) + "</b><p>" + rich(x.t) + "</p>"; }).join("") + "</div>";
      out += '<h3 class="sub">Lista de la compra</h3><div class="pf-row">' + seg("shop", "Alcance de la lista", [["resto", "Desde mi habilidad"], ["todo", "Toda la ruta"]], shopMode) + "</div>" + shop(k, shopMode === "todo" ? 0 : h);
    }
    if (p.route) {
      out += '<h3 class="sub">' + (k === "pesca" ? "Dónde pescar" : "Dónde recolectar") + "</h3>" +
        table(["Habilidad", "Zonas para la " + sideName(), k === "pesca" ? "Qué sacas" : "Qué recoges"], p.route.map(function (r) {
          return row(['<b class="pf-rng">' + r[0] + "–" + r[1] + "</b>", esc(zonesFor(r)), rich(r[5])], rowState(r[1]));
        }), "pf-zones");
    }
    (p.tables || []).forEach(function (t) {
      out += '<h3 class="sub">' + esc(t.t) + "</h3>" + (t.lead ? '<p class="tp-lead">' + rich(t.lead) + "</p>" : "") +
        table(t.cols, t.rows.map(function (r) { return r.map(rich); }), "", t.skill === undefined ? null : function (i) { return +t.rows[i][t.skill] > Math.max(h, 1) ? "is-locked" : ""; });
    });
    return out + rankTable(k, h);
  }

  function shop(k, from) {
    if (from >= 300) return '<p class="empty">Ya estás a 300: no te falta nada.</p>';
    var m = materials(k, from);
    return '<div class="pf-shops">' + [["Casa de subastas o botín", "s"], ["Vendedor", "v"]].map(function (g) {
      var l = m.filter(function (x) { return x[2] === g[1]; });
      return l.length ? '<div class="card"><h4 class="pf-h4">' + g[0] + '</h4><ul class="pf-shop">' + l.map(function (x) { return "<li><b>" + x[1] + "</b> " + item(x[0]) + "</li>"; }).join("") + "</ul></div>" : "";
    }).join("") + "</div>";
  }

  function rankTable(k, h) {
    return '<h3 class="sub">Rangos</h3>' + table(["Rango", "Habilidad", "Requisitos", "Cómo se aprende", "Tu personaje"], ranksOf(k).map(function (r) {
      var req = [r[3] ? "habilidad " + r[3] : "", r[4] ? "nivel " + r[4] : ""].filter(Boolean).join(" y ") || "ninguno";
      var how = !r[5] ? "Instructor" : (/^\d/.test(r[5]) ? "Instructor, " : "") + rich(r[5]);
      var mine = h > r[1] || (h && r[1] === 1) ? "Aprendido" : h >= r[3] && C.state.level >= r[4] ? '<b class="pf-ok">Puedes aprenderlo</b>' : '<span class="muted">Aún no</span>';
      return ["<b>" + esc(r[0]) + "</b>", r[1] + "–" + r[2], esc(req.charAt(0).toUpperCase() + req.slice(1)), how, mine];
    }));
  }

  function viewRecipes(k, p, h) {
    var out = "", n = P.counts[k], s = p.specs;
    if (p.buy) out += '<h3 class="sub">Recetas que necesita la ruta</h3>' + table(["Receta", "Habilidad", "Dónde", "Precio"], p.buy.map(function (b) {
      return [item(b[0]) + (b[5] ? '<small class="pf-sub">' + rich(b[5]) + "</small>" : ""), b[1], esc(mySide(b[2], b[3])), esc(b[4])];
    }), "", function (i) { return p.buy[i][1] <= h ? "" : "is-locked"; }) + (p.buyNote ? '<p class="pf-note">' + rich(p.buyNote) + "</p>" : "");
    if (p.fresh) {
      out += '<h3 class="sub">Recetas nuevas destacadas</h3>' + (n ? '<p class="tp-lead">De las ' + n[0] + " nuevas, " + (n[1] ? n[1] + " se compran con Favor del mercader y de " : "de ") + n[2] + " aún no se conoce la fuente.</p>" : "") +
        table(["Receta", "Habilidad", "De dónde sale", "Por qué"], p.fresh.map(function (f) { return f.map(rich); }), "pf-fresh");
    }
    if (s) {
      out += '<h3 class="sub">Especializaciones</h3><p class="tp-lead">' + esc(s.req) + '</p><div class="pf-specs">' + s.rows.map(function (r) {
        return '<div class="card"><h4 class="pf-h4">' + esc(r[0]) + '</h4><dl class="pf-facts"><dt>Con quién</dt><dd>' + esc(mySide(r[1], r[2])) + "</dd><dt>Entregas</dt><dd>" + rich(r[3]) + "</dd><dt>Consigues</dt><dd>" + rich(r[4]) + "</dd></dl></div>";
      }).join("") + "</div>" + (s.note ? '<p class="pf-note">' + rich(s.note) + "</p>" : "");
    }
    return out;
  }

  function viewTrainers(k) {
    var all = sideMode === "todas";
    return '<div class="pf-row">' + seg("side", "Facción de los instructores", [["mia", "Para la " + sideName()], ["todas", "Las dos facciones"]], sideMode) + "</div>" +
      R[k].trainers.map(function (g) {
        var l = g[1].filter(function (t) { return all || visible(t); });
        return '<h3 class="sub">' + esc(g[0]) + "</h3>" + (l.length ? table(["Nombre", "Lugar", "Coordenadas"], l.map(function (t) {
          var f = t[1] === "a" ? "alianza" : "horda";
          return [C.whName({ en: t[0], list: "npcs" }, esc(t[0])) + (all && t[1] !== "b" ? ' <span class="fac fac-' + f + '" title="' + WF.factions[f].name + '">' + (t[1] === "a" ? "A" : "H") + "</span>" : ""), esc(t[2]), '<span class="pf-xy">' + esc(t[3]) + "</span>"];
        }), "pf-trainers") : '<p class="empty">Ninguno para tu facción en este rango.</p>');
      }).join("");
  }

  function viewExtras(k, p, h) {
    return '<h3 class="sub">Objetos de acampada</h3><div class="pf-camps">' + p.camp.map(function (c) {
      return '<div class="card' + (h >= c[1] ? "" : " is-locked") + '"><p class="pf-camp-n">' + item(c[0]) + '<span class="badge">' + c[1] + "</span></p><p>" + rich(c[2]) + '</p><p class="muted">' + esc(c[3]) + "</p></div>";
    }).join("") + '</div><p class="pf-note">El número es la habilidad que pide y, debajo, de dónde sale el plano. <button type="button" class="link-btn" data-tab="acampada">Ver cómo funciona la acampada</button></p>' +
      '<h3 class="sub">Consejos</h3>' + bullets(p.tips);
  }

  /* ---------- Apartado «Qué elegir» ---------- */

  function renderChoose() {
    var s = C.state, c = P.classes[s.cls], keys = Object.keys(P.classes);
    var plus = '<span aria-hidden="true">+</span>';
    function pick(t, pair, why) { return '<div class="card"><h3>' + t + '</h3><div class="pf-pair">' + pair.map(profBtn).join(plus) + "</div><p>" + rich(why) + "</p></div>"; }
    function both(l) { return l.map(name).join(" y "); }
    $("pfElegir").innerHTML =
      '<h2 class="sub">Para tu ' + esc(C.cls().name) + " de " + esc(C.spec().name) + "</h2>" +
      '<div class="pf-two">' + pick("Mientras subes", c.level, c.why) + pick("A nivel 60", c.end.length ? c.end : c.end[s.spec], typeof c.endWhy === "string" ? c.endWhy : c.endWhy[s.spec]) + "</div>" +
      '<h3 class="pf-h4">Otras opciones</h3>' + bullets(c.alt) +
      '<h3 class="pf-h4">Y siempre, las tres secundarias</h3><div class="pf-pair">' + ["cocina", "auxilios", "pesca"].map(profBtn).join("") + "<span>No gastan hueco y sirven a cualquier personaje.</span></div>" +
      '<h2 class="sub">Todas las clases</h2>' + table(["Clase", "Mientras subes", "A nivel 60"], keys.map(function (k) {
        var x = P.classes[k], e = x.end;
        return [C.icon(C.clsIcon(k), "ico sm pf-ic") + esc(WF.classes[k].name), both(x.level),
          e.length ? both(e) : Object.keys(e).map(function (sp) { return esc(WF.classes[k].specs[sp].name) + ": " + both(e[sp]); }).join("<br>")];
      }), "", function (i) { return keys[i] === s.cls ? "is-now" : ""; }) +
      '<h2 class="sub">Clasificación general</h2><p class="tp-lead">Por oro y utilidad, sin mirar la clase.</p>' +
      table(["Nota", "Profesión", "Motivo"], P.tier.map(function (t) { return ['<b class="pf-tier">' + t[0] + "</b>", profBtn(t[1]), esc(t[2])]; }), "pf-tiers") +
      '<h2 class="sub">Parejas que funcionan</h2><div class="pf-pairs">' + P.pairs.map(function (x) {
        return '<div class="card"><div class="pf-pair">' + x[0].map(profBtn).join(plus) + '</div><p class="muted">' + esc(x[1]) + "</p></div>";
      }).join("") + "</div>" +
      '<h2 class="sub">Preguntas frecuentes</h2><div class="faq">' + P.faq.map(function (f) { return "<details><summary>" + esc(f.q) + "</summary><p>" + rich(f.a) + "</p></details>"; }).join("") + "</div>";
  }

  /* ---------- Apartado «Acampada» ---------- */

  function renderCamp() {
    var c = P.camp, fire = P.list.cocina.camp;
    $("pfAcampada").innerHTML =
      '<h2 class="sub">Cómo se monta un campamento</h2>' + flow(c.steps) +
      '<h2 class="sub">Qué poner según tu grupo</h2><div class="pf-combos">' + c.combos.map(function (x) {
        return '<div class="card"><h3>' + esc(x[0]) + "</h3><ul>" + x[1].map(function (n) { return "<li>" + item(n) + "</li>"; }).join("") + '</ul><p class="muted">' + esc(x[2]) + "</p></div>";
      }).join("") + "</div>" +
      '<h2 class="sub">Objetos de cada profesión</h2><p class="tp-lead">El número es la habilidad que pide cada objeto y, debajo, de dónde sale su plano. Salen atenuados los que no puedes hacer con la habilidad que has apuntado en la guía.</p>' +
      table(["Profesión", "Primer objeto", "Segundo objeto", "Tercer objeto"], P.order.map(function (k) {
        return [profBtn(k)].concat((k === "cocina" ? [fire[0], fire[3], fire[4]] : P.list[k].camp).map(function (x) {
          return '<div class="pf-cell' + (have(k) >= x[1] ? "" : " is-locked") + '">' + item(x[0]) + '<span class="badge">' + x[1] + "</span><small>" + rich(x[2]) + '</small><small class="muted">' + esc(x[3]) + "</small></div>";
        }));
      }), "pf-matrix") +
      '<h2 class="sub">Tamaño de la hoguera</h2>' + table(["Hoguera", "Cocina", "Capacidad", "De dónde sale"], fire.slice(0, 3).map(function (x) { return [item(x[0]), x[1], esc(x[2]), esc(x[3])]; })) +
      '<h2 class="sub">Reglas que conviene saber</h2>' + bullets(c.rules);
  }

  /* ---------- Apartado «Favor y Legado» ---------- */

  function renderFavor() {
    var f = P.favor, l = P.legacy, w = f.writs, s = C.state, fc = f.camps[s.faction], kinds = {};
    function plain(rows) { return rows.map(function (r) { return r.map(esc); }); }
    f.crates.forEach(function (c) { (kinds[c[0]] = kinds[c[0]] || []).push(c); });
    $("pfFavor").innerHTML =
      '<h2 class="sub">Favor del mercader</h2><p class="tp-lead">' + esc(f.lead) + "</p>" +
      '<div class="pf-two"><div class="card"><h3>Tu campamento de suministros</h3><p class="pf-strong">' + esc(fc[1]) + '</p><p class="muted">' + esc(fc[0]) + ". Empieza por " + esc(fc[2]) + ".</p></div>" +
        '<div class="card"><h3>Quién vende las recetas</h3><ul>' + f.vendors.map(function (v) { return "<li>" + name(v[0]) + ": <b>" + esc(mySide(v[1], v[2])) + "</b></li>"; }).join("") + "</ul></div></div>" +
      flow(f.steps) +
      '<h2 class="sub">Qué meter en cada caja</h2><p class="tp-lead">Un solo lote por caja. Las filas atenuadas piden más nivel del que tienes.</p>' +
      Object.keys(kinds).map(function (n) {
        return '<h3 class="pf-h4">' + esc(n) + "</h3>" + table(["Rango", "Nivel", "Lotes que acepta"], kinds[n].map(function (c) { return [esc(c[1]), c[2], rich(c[3])]; }), "pf-crates", function (i) { return kinds[n][i][2] > s.level ? "is-locked" : ""; });
      }).join("") +
      '<h2 class="sub">Encargos de artesanos</h2><p class="tp-lead">' + esc(w.lead) + "</p>" +
      '<div class="pf-two"><div>' + table(["Encargo", "Requisito", "Reputación"], plain(w.rows)) + "</div><div>" + table(["Misión única", "Objetivo", "Recompensa"], plain(w.quests)) + "</div></div>" +
      '<p class="pf-note">' + esc(w.note) + "</p>" +
      '<h2 class="sub">Legado de profesiones</h2><p class="tp-lead">' + esc(l.lead) + "</p>" +
      table(["Talento", "Árbol", "Rangos", "Efecto al máximo", "Cuándo compensa"], l.perks.map(function (p) {
        var f = C.legacy.talent(p[0]), t = f.t;
        return [C.icon(t.i, "ico xs pf-ic") + C.whName({ id: t.sp, type: "spell" }, esc(t.n)), esc(f.tree.n), t.max, esc(C.legacy.text(t, t.max)), esc(p[1])];
      })) +
      '<p class="pf-note"><a href="talentos.html' + C.query() + '#legado">Ver los tres árboles y el mejor reparto para tu rama</a></p>';
  }

  /* ---------- Pintado y eventos ---------- */

  function renderTab() {
    $("pfTabs").querySelectorAll("[data-tab]").forEach(function (b) { b.setAttribute("aria-selected", String(b.dataset.tab === tab)); });
    Object.keys(TABS).forEach(function (t) { $(TABS[t]).hidden = t !== tab; });
    if (tab === "guia") { renderList(); renderDetail(); }
    else ({ elegir: renderChoose, acampada: renderCamp, favor: renderFavor })[tab]();
  }

  C.onRender(function (state) {
    if (drawnFor && drawnFor !== state.cls) sel = null;      // otra clase: su última profesión guardada
    drawnFor = state.cls;
    $("pfClass").textContent = C.cls().name;
    renderTab();
    if (location.hash) setHash();
  });

  window.addEventListener("hashchange", function () { readHash(); renderTab(); });

  function openProf(k) {
    var s = saved();
    sel = s.sel = k;
    save(s);
    tab = "guia";
    renderTab();
    setHash();
  }
  function setSkill(n) {
    var k = current(), s = saved();
    n = Math.max(0, Math.min(300, Math.round(n) || 0));
    s.have[k] = n;
    s.sel = k;
    save(s);
    $("pfRange").value = n;
    if (document.activeElement !== $("pfSkill")) $("pfSkill").value = n;
    renderList();
    renderNow();
    renderView();
  }

  document.querySelector(".profs").addEventListener("click", function (e) {
    var b = e.target.closest("button");
    if (!b) return;
    var d = b.dataset, inList = b.closest("#pfList");
    if (d.prof) {
      openProf(d.prof);
      if (!inList) window.scrollTo(0, 0);
      $("pfList").querySelector('[data-prof="' + d.prof + '"]').focus({ preventScroll: true });
    } else if (d.tab) {
      var inTabs = b.closest("#pfTabs");
      tab = d.tab;
      renderTab();
      setHash();
      if (!inTabs) { window.scrollTo(0, 0); $("pfTabs").querySelector('[data-tab="' + tab + '"]').focus({ preventScroll: true }); }
    } else if (d.view) {
      view = d.view;
      b.parentNode.querySelectorAll("[data-view]").forEach(function (x) { x.setAttribute("aria-checked", String(x === b)); });
      renderView();
    } else if (d.skill) {
      setSkill(have(current()) + +d.skill);
    } else if (d.shop || d.side) {
      if (d.shop) shopMode = d.shop; else sideMode = d.side;
      renderView();
      $("pfView").querySelector(d.shop ? '[data-shop="' + d.shop + '"]' : '[data-side="' + d.side + '"]').focus({ preventScroll: true });
    }
  });
  $("pfDetail").addEventListener("input", function (e) {
    if (e.target.id === "pfSkill" || e.target.id === "pfRange") setSkill(+e.target.value);
  });
  $("pfDetail").addEventListener("change", function (e) {
    if (e.target.id === "pfSkill") e.target.value = have(current());      // corrige lo que se salga de 0 a 300
  });

  $("pfFine").textContent = "Tu habilidad se guarda en este navegador, por clase. Rutas, instructores y recetas según ConquestCapped (6 a 18 de diciembre de 2026); parejas por clase y encargos, Wowhead; acampada, Icy Veins; nombres en español, Wowhead y Forever Hispano. Datos contrastados el " + P.updated + ". Los porcentajes de botín son aproximados y los personajes sin traducción contrastada van en inglés. Iconos del juego vía Wowhead.";

  C.start();
})();
