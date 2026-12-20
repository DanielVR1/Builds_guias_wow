/*
 * Bocadillo con los detalles de un objeto, al pasar el ratón o al llegar con el tabulador a cualquier [data-obj].
 * Junta dos partes: la ficha del juego y lo que dice la guía (dónde sale, por qué, para qué rama, cómo se fabrica).
 *
 * La ficha se pide a Wowhead en español y con datos de Forever. Si no responde, sale la de respaldo de
 * js/data/objetos.js, con su aviso. Lo que llega de Wowhead se lee como texto y se vuelve a escribir: su HTML nunca
 * entra en la página.
 */
(function () {
  "use strict";

  var WF = window.WF, C = WF.core, esc = C.esc;
  var URL_ITEM = "https://nether.wowhead.com/forever/tooltip/item/", LOCALE = "?locale=6";
  var WAIT = 4000, SHOW_DELAY = 120, HIDE_DELAY = 180;
  var QUALITY = { c: "Común", u: "Poco común", r: "Raro", e: "Épico" };
  /* Qué dan las terminaciones de los objetos verdes. */
  var SUFFIX = { "del Mono": "agilidad y aguante", "del Halcón": "agilidad e intelecto", "del Tigre": "fuerza y agilidad", "del Oso": "fuerza y aguante",
    "del Búho": "intelecto y espíritu", "del Águila": "intelecto y aguante", "de Defensa": "defensa", "de Sanación": "poder de sanación", "de Poder de las Sombras": "daño de Sombras" };

  var cache = {};          // id → promesa con la ficha de Wowhead
  var tip = null, target = null, showTimer = null, hideTimer = null;

  /* ---------- Ficha de Wowhead ---------- */

  /* Recorre el HTML ya analizado (documento inerte, no ejecuta nada) y lo reduce a líneas [texto, estilo, derecha]. */
  function readLines(html) {
    var doc = new DOMParser().parseFromString(html, "text/html"), out = [], cur = null;
    function end() {
      if (cur && (cur.t.trim() || cur.r.trim())) out.push({ t: cur.t.replace(/\s+/g, " ").trim(), r: cur.r.replace(/\s+/g, " ").trim(), k: cur.k });
      cur = null;
    }
    function put(text, style, right) {
      if (!cur) { if (!text.trim()) return; cur = { t: "", r: "", k: "" }; }
      if (right) cur.r += text; else cur.t += text;
      if (style && !cur.k) cur.k = style;
    }
    function walk(n, style, right) {
      if (n.nodeType === 3) { put(n.nodeValue, style, right); return; }
      if (n.nodeType !== 1) return;
      var c = n.classList, tag = n.tagName;
      if (c.contains("whtt-extra") && /Phase/.test(n.textContent)) return;
      if (tag === "B" && /^q\d?$/.test(n.className)) return;                // el nombre ya sale en la cabecera
      if (tag === "BR") { end(); return; }
      if (c.contains("moneygold")) { put(n.textContent + " oro ", "", right); return; }
      if (c.contains("moneysilver")) { put(n.textContent + " plata ", "", right); return; }
      if (c.contains("moneycopper")) { put(n.textContent + " cobre", "", right); return; }
      var block = /^(TABLE|TR|DIV|P|UL|LI)$/.test(tag);
      if (block) end();
      if (c.contains("q2")) style = "fx"; else if (c.contains("q0")) style = c.contains("indent") ? "in" : "dim"; else if (c.contains("q")) style = "gold";
      else if (c.contains("whtt-sellprice") || c.contains("whtt-extra")) style = "dim";
      Array.prototype.forEach.call(n.childNodes, function (x) { walk(x, style, right || tag === "TH"); });
      if (block) end();
    }
    walk(doc.body, "", false);
    end();
    return out;
  }

  function fromWowhead(id) {
    if (cache[id]) return cache[id];
    var ctl = new AbortController(), timer = setTimeout(function () { ctl.abort(); }, WAIT);
    cache[id] = fetch(URL_ITEM + id + LOCALE, { signal: ctl.signal, credentials: "omit", referrerPolicy: "no-referrer" }).then(function (r) {
      if (!r.ok) throw new Error("Wowhead " + r.status);
      return r.json();
    }).then(function (j) {
      clearTimeout(timer);
      var lines = readLines(String(j.tooltip || ""));
      if (!lines.length) throw new Error("Ficha vacía");
      return { name: String(j.name || ""), icon: /^[\w-]+$/.test(j.icon) ? j.icon : "", q: ["c", "c", "u", "r", "e", "e"][j.quality] || "", lines: lines };
    });
    cache[id].catch(function () { clearTimeout(timer); delete cache[id]; });      // se vuelve a probar la próxima vez
    return cache[id];
  }

  /* ---------- Ficha de respaldo ---------- */

  function coins(n) {
    var g = Math.floor(n / 10000), s = Math.floor(n % 10000 / 100), c = n % 100;
    return [g && g + " oro", s && s + " plata", c && c + " cobre"].filter(Boolean).join(" ");
  }
  function localLines(inf) {
    var out = [{ t: "Nivel de objeto " + inf.lvl, r: "", k: "gold" }];
    inf.l.forEach(function (x) {
      var fx = x.charAt(0) === "!", p = (fx ? x.slice(1) : x).split("|");
      out.push({ t: p[0], r: p[1] || "", k: fx ? "fx" : "" });
    });
    if (inf.sell) out.push({ t: "Precio de venta: " + coins(inf.sell), r: "", k: "dim" });
    return out;
  }

  /* ---------- Lo que dice la guía ---------- */

  function specNames(it) {
    var c = C.cls();
    return (it.specs || []).map(function (k) { return c.specs[k] ? c.specs[k].name : ""; }).filter(Boolean).join(", ");
  }
  function gearItem(name) {
    var res = null;
    C.cls().gear.forEach(function (b) { b.items.forEach(function (it) { if (!res && it.n === name) res = { it: it, from: b.from, to: b.to }; }); });
    return res;
  }
  function es(en) { var it = WF.profItems && WF.profItems[en]; return it ? it[0] : en; }

  /* Filas [título, texto] de la guía para un objeto de equipo. */
  function gearRows(g) {
    var it = g.it, rows = [["Tipo", it.s], ["Dónde", it.src], ["Por qué", it.note], ["Niveles", g.from + "–" + g.to],
      ["Para", C.cls().name + (it.specs ? ": " + specNames(it) : ", todas las ramas")]];
    if (it.faction) rows.push(["Facción", "Solo " + WF.factions[it.faction].name]);
    Object.keys(SUFFIX).forEach(function (s) { if (it.n.indexOf(s) !== -1) rows.push(["«" + s + "»", SUFFIX[s]]); });
    return rows;
  }
  /* …y para un objeto de profesión: cómo se fabrica, dónde se consigue y en qué se gasta. */
  function profRows(en) {
    var made = [], used = {}, buy = "";
    Object.keys(WF.profRoutes || {}).forEach(function (k) {
      var r = WF.profRoutes[k], prof = WF.profs.list[k];
      if (!prof) return;
      (r.steps || []).forEach(function (st) {
        if (st[3] === en && !made.length) made.push([prof.n, st[4].map(function (m) { return Math.max(1, Math.round(m[0] / st[2])) + " × " + es(m[1]); }).join(", ")]);
        if (st[4].some(function (m) { return m[1] === en; })) used[prof.n] = true;
      });
      (r.shop || []).forEach(function (x) { if (x[0] === en) buy = x[2] === "v" ? "Lo venden los comerciantes" : "Subasta o recolección"; });
    });
    var rows = [];
    if (made.length) rows.push(["Se fabrica", made[0][0]], ["Materiales", made[0][1]]);
    if (buy) rows.push(["Se consigue", buy]);
    if (Object.keys(used).length) rows.push(["Se usa en", Object.keys(used).join(", ")]);
    return rows;
  }

  /* Todo lo que se sabe de un objeto sin salir de la página. */
  function describe(key) {
    var g = gearItem(key), p = WF.profItems && WF.profItems[key];
    if (g) {
      return { name: g.it.n, en: g.it.en || "", q: g.it.q || "u", icon: "", rows: gearRows(g), info: g.it.en && C.has(WF.itemInfo, g.it.en) ? WF.itemInfo[g.it.en] : null };
    }
    if (p) return { name: p[0], en: key, q: p[2] || "c", icon: p[1], rows: profRows(key), info: C.has(WF.itemInfo, key) ? WF.itemInfo[key] : null };
    return null;
  }

  /* ---------- Pintado ---------- */

  function linesHtml(lines) {
    return lines.map(function (l) {
      return "<p" + (l.k ? ' class="ot-' + l.k + '"' : "") + "><span>" + esc(l.t) + "</span>" + (l.r ? "<span>" + esc(l.r) + "</span>" : "") + "</p>";
    }).join("");
  }
  function paint(d, card, icon, note) {
    icon = icon || d.icon;
    tip.innerHTML = '<div class="ot-head">' + (icon ? C.icon(icon, "ico lg") : "<span></span>") +
      '<div><b class="q-' + d.q + '">' + esc(d.name) + "</b><small>" + esc([d.en, QUALITY[d.q]].filter(Boolean).join(". ")) + "</small></div></div>" +
      (card ? '<div class="ot-card">' + card + "</div>" : "") +
      (d.rows.length ? '<dl class="ot-guide">' + d.rows.map(function (r) { return "<dt>" + esc(r[0]) + "</dt><dd>" + esc(r[1]) + "</dd>"; }).join("") + "</dl>" : "") +
      '<p class="ot-src">' + esc(note === ASK ? note : foot(note)) + "</p>";
    place();
  }

  /* Debajo del objeto; si no cabe, encima. Nunca se sale de la ventana. */
  function place() {
    if (!target) return;
    var r = target.getBoundingClientRect(), w = tip.offsetWidth, h = tip.offsetHeight, vw = document.documentElement.clientWidth, vh = window.innerHeight;
    var top = r.bottom + 8;
    if (top + h > vh - 8) top = r.top - h - 8 >= 8 ? r.top - h - 8 : Math.max(8, vh - h - 8);
    var left = Math.min(Math.max(8, r.left), vw - w - 8);
    /* Si no cabe ni encima ni debajo, a un lado para no tapar el objeto. */
    if (top < r.bottom && top + h > r.top) left = r.right + 12 + w < vw ? r.right + 12 : Math.max(8, r.left - w - 12);
    tip.style.left = left + "px";
    tip.style.top = top + "px";
  }

  var ASK = "Consultando los detalles…";
  var LIVE = "Ficha de Wowhead, con datos de Forever.";
  /* Pie de la ficha: si el objeto es un enlace, cómo abrir su página. */
  function foot(note) { return note + (target && target.tagName === "A" ? " Pulsa el nombre para abrir su página." : ""); }
  function saved(cut) {
    return "Sin respuesta de Wowhead: ficha guardada de WoW Classic. En Forever puede variar." + (cut ? " Faltan efectos que solo salen con conexión." : "");
  }

  function setLines(set, names) {
    return '<p class="ot-gold"><span>' + (set.length === 2 ? "Dos piezas" : "Conjunto de " + set.length + " piezas") + "</span></p>" +
      linesHtml(set.map(function (x, i) { return { t: (names && names[i]) || x.en, r: x.s.split("|")[0], k: "" }; }));
  }

  function fill(d) {
    var on = target, inf = d.info;
    function still() { return target === on; }
    if (!inf) {
      paint(d, "", "", d.en ? "Aún no hay ficha de este objeto: es nuevo de Forever, una estación o un encantamiento." : "Consejo general: no es un objeto concreto.");
      return;
    }
    if (inf.set) {
      paint(d, setLines(inf.set), "", ASK);
      Promise.all(inf.set.map(function (x) { return fromWowhead(x.id); })).then(function (all) {
        if (!still()) return;
        /* Los bonus vienen en la ficha de cualquiera de las piezas. */
        var bonus = all[0].lines.filter(function (l) { return /^\(\d+\) Conjunto/.test(l.t); });
        paint(d, setLines(inf.set, all.map(function (x) { return x.name.replace(/^\[|\]$/g, ""); })) + linesHtml(bonus.map(function (l) { return { t: l.t, r: "", k: "fx" }; })), all[0].icon, LIVE);
      }, function () { if (still()) paint(d, setLines(inf.set), "", saved(true)); });
      return;
    }
    paint(d, "", "", ASK);
    fromWowhead(inf.id).then(function (w) {
      if (still()) { if (w.q) d.q = w.q; paint(d, linesHtml(w.lines), w.icon, LIVE); }
    }, function () { if (still()) paint(d, linesHtml(localLines(inf)), "", saved(inf.cut)); });
  }

  /* ---------- Mostrar y ocultar ----------
     Se puede entrar con el ratón en el bocadillo, y Escape lo cierra (WCAG 1.4.13). */

  function show(el) {
    var d = describe(el.dataset.obj);
    if (!d) return;
    if (target) target.removeAttribute("aria-describedby");
    target = el;
    el.setAttribute("aria-describedby", "objTip");
    tip.hidden = false;
    tip.scrollTop = 0;
    fill(d);
  }
  function hide() {
    clearTimeout(showTimer);
    clearTimeout(hideTimer);
    if (!target) return;
    target.removeAttribute("aria-describedby");
    target = null;
    tip.hidden = true;
  }
  function later() { clearTimeout(showTimer); clearTimeout(hideTimer); hideTimer = setTimeout(hide, HIDE_DELAY); }

  function mount() {
    tip = document.createElement("div");
    tip.id = "objTip"; tip.className = "obj-tip"; tip.hidden = true;
    tip.setAttribute("role", "tooltip");
    document.body.insertBefore(tip, C.$("ready"));
    document.addEventListener("mouseover", function (e) {
      if (tip.contains(e.target)) { clearTimeout(hideTimer); return; }
      var el = e.target.closest("[data-obj]");
      if (!el) { if (target || showTimer) later(); return; }
      clearTimeout(hideTimer);
      if (el === target) return;
      clearTimeout(showTimer);
      showTimer = setTimeout(function () { if (el.isConnected) show(el); }, target ? 0 : SHOW_DELAY);
    });
    document.documentElement.addEventListener("mouseleave", later);
    document.addEventListener("focusin", function (e) { if (e.target.matches("[data-obj]") && e.target.matches(":focus-visible")) show(e.target); });
    document.addEventListener("focusout", function (e) { if (e.target === target) hide(); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") hide(); });
    /* Con el teclado, el navegador desplaza la página para enseñar el objeto: el bocadillo lo acompaña. */
    window.addEventListener("scroll", function () { if (target && target === document.activeElement) place(); else hide(); }, { passive: true });
    window.addEventListener("resize", hide);
  }

  C.hideTip = hide;
  /* Al repintar la página, el objeto señalado desaparece: se cierra su bocadillo. */
  C.onRender(function () { if (!tip) mount(); hide(); });
})();
