/*
 * Calculadora de talentos de la página «Talentos».
 * Modos: "plan" (reparto de leveo de tu rama hasta tu nivel), "final" (reparto completo a 60) y "libre".
 * Reglas: cada fila pide 5 puntos más en su árbol; `req` exige el talento previo al máximo.
 */
(function () {
  "use strict";

  var WF = window.WF, C = WF.core, $ = C.$, esc = C.esc;
  var ROW_COST = 5;
  var SMALL = { de: 1, del: 1, la: 1, el: 1, las: 1, los: 1, a: 1, y: 1, en: 1, con: 1 };
  var MODES = { plan: "Leveo con orden", final: "Reparto final (60)", libre: "Libre" };

  function mono(name) {
    return name.split(/\s+/).filter(function (w) { return !SMALL[w.toLowerCase()]; })
      .slice(0, 2).map(function (w) { return w.charAt(0).toUpperCase(); }).join("");
  }

  var data = null;         // { mode, pts }
  var lastKey = null;
  var tipFor = null;

  function st() { return C.state; }
  function trees() { return WF.talentTrees[st().cls]; }
  function spec() { return C.spec(); }
  function calcLevel() { return data.mode === "final" ? 60 : st().level; }
  function available() { return Math.max(0, calcLevel() - 9); }
  function key() { return "wf:talents:" + st().cls + ":" + st().spec; }

  function findTalent(id) {
    var res = null;
    trees().forEach(function (t, ti) { t.talents.forEach(function (x) { if (x.id === id) res = { t: x, tree: ti }; }); });
    return res;
  }
  function byName(name) {
    var res = null;
    trees().forEach(function (t) { t.talents.forEach(function (x) { if (x.n === name) res = x; }); });
    return res;
  }

  function planPoints(lvl) {
    var pts = {};
    spec().talents.forEach(function (e) {
      if (lvl < e[0]) return;
      var t = byName(e[2]);
      if (t) pts[t.id] = (pts[t.id] || 0) + (Math.min(lvl, e[1]) - e[0] + 1);
    });
    return pts;
  }

  function rank(id) { return data.pts[id] || 0; }
  function treeSpent(ti) { return trees()[ti].talents.reduce(function (a, t) { return a + rank(t.id); }, 0); }
  function totalSpent() { var s = 0; for (var i = 0; i < trees().length; i++) s += treeSpent(i); return s; }
  function split() { return trees().map(function (t, i) { return treeSpent(i); }).join(" / "); }
  function reqMet(t) { return !t.req || rank(t.req) >= findTalent(t.req).t.max; }

  function canAdd(t, ti, limit) {
    if (t.fv === "base" || rank(t.id) >= t.max) return false;
    if (totalSpent() >= (limit || available())) return false;
    if (treeSpent(ti) < t.r * ROW_COST) return false;
    return reqMet(t);
  }
  function canRemove(t, ti) {
    if (rank(t.id) <= 0) return false;
    var pts = Object.assign({}, data.pts);
    pts[t.id] -= 1;
    var list = trees()[ti].talents;
    return list.every(function (x) {
      if (!(pts[x.id] > 0)) return true;
      var below = list.reduce(function (a, y) { return a + (y.r < x.r ? (pts[y.id] || 0) : 0); }, 0);
      if (below < x.r * ROW_COST) return false;
      return !(x.req === t.id && pts[t.id] < t.max);
    });
  }
  function stateOf(t, ti) {
    if (t.fv === "base") return "base";
    var r = rank(t.id);
    if (r >= t.max) return "max";
    if (r > 0) return "partial";
    if (totalSpent() < available() && treeSpent(ti) >= t.r * ROW_COST && reqMet(t)) return "avail";
    return "locked";
  }

  function load() {
    var saved = C.store.get(key(), null) || {};
    data = { mode: saved.mode || "plan", pts: {} };
    refreshPoints(saved.pts);
  }
  function refreshPoints(custom) {
    if (data.mode === "plan") data.pts = planPoints(st().level);
    else if (data.mode === "final") data.pts = planPoints(60);
    else data.pts = custom || data.pts || {};
  }
  /* Reparto libre recibido en un enlace: #puntos:a1.5-b2.3. Se reconstruye punto a punto con las reglas
     del árbol, así que un enlace manipulado no puede dar un reparto imposible. Solo se guarda si lo editas. */
  var sharedRead = false;
  function readShared() {
    var m = /^#puntos(?::|%3A)([\w.-]+)$/i.exec(location.hash);
    if (sharedRead || !m) return false;
    sharedRead = true;
    var want = {}, moved = true;
    m[1].split("-").forEach(function (p) { var q = p.split("."); want[q[0]] = parseInt(q[1], 10) || 0; });
    data = { mode: "libre", pts: {} };
    while (moved) {
      moved = false;
      trees().forEach(function (tree, ti) {
        tree.talents.forEach(function (t) {
          while (C.has(want, t.id) && rank(t.id) < want[t.id] && canAdd(t, ti, C.MAX - 9)) { data.pts[t.id] = rank(t.id) + 1; moved = true; }
        });
      });
    }
    if (!totalSpent()) return false;
    C.toast("Reparto compartido. Si lo cambias, sustituye a tu reparto libre.");
    return true;
  }
  function dropShared() {
    if (/^#puntos/.test(location.hash)) try { history.replaceState(null, "", location.search); } catch (e) { /* file:// */ }
  }
  C.shareHash = function () {
    if (legacyOpen()) return "";      // se copia #legado, que ya está en la dirección
    var ids = data.mode === "libre" ? Object.keys(data.pts).filter(rank) : [];
    return ids.length ? "#puntos:" + ids.map(function (id) { return id + "." + rank(id); }).join("-") : "";
  };

  function save() {
    dropShared();
    C.store.set(key(), data.mode === "libre" ? { mode: "libre", pts: data.pts } : { mode: data.mode });
  }

  /* ---------- Render ---------- */

  function tileImg(t) {
    return '<img class="tal-ico" src="' + WF.iconUrl(t.i) + '" alt="" onerror="this.remove()">';
  }

  function renderTree(tree, ti) {
    var spent = treeSpent(ti), isMain = ti === spec().tree;
    var html = '<div class="tree tree-' + ti + (isMain ? " is-main" : "") + '" data-tree="' + ti + '" role="group" aria-label="' + esc(tree.name) + ", " + spent + ' puntos">';
    html += '<div class="tree-head"><h2>' + esc(tree.name) + (isMain ? ' <span class="tag-new">tu rama</span>' : "") + '</h2><span class="tree-pts"><b>' + spent + "</b> / 51</span></div>";
    html += '<div class="tree-grid">';
    tree.talents.forEach(function (t) {
      if (!t.req) return;
      var rq = findTalent(t.req).t;
      var on = rank(t.req) >= rq.max ? " on" : "";
      /* Flecha vertical (requisito en la misma columna) u horizontal (en la misma fila). */
      html += rq.r === t.r
        ? '<span class="tal-arrow h' + on + '" style="--r:' + t.r + ";--c0:" + Math.min(rq.c, t.c) + ";--c1:" + Math.max(rq.c, t.c) + (rq.c > t.c ? ";--dir:-1" : "") + '" aria-hidden="true"></span>'
        : '<span class="tal-arrow' + on + '" style="--c:' + t.c + ";--r0:" + rq.r + ";--r1:" + t.r + '" aria-hidden="true"></span>';
    });
    tree.talents.forEach(function (t) {
      var s = stateOf(t, ti), r = rank(t.id);
      var stName = { base: "base en Forever, sin puntos", max: "al máximo", partial: "en progreso", avail: "disponible", locked: "bloqueado" }[s];
      html += '<button type="button" class="tal st-' + s + (t.fv ? " fv-" + t.fv : "") + '" data-id="' + t.id + '"' +
        ' style="grid-row:' + (t.r + 1) + ";grid-column:" + (t.c + 1) + '" tabindex="-1" aria-describedby="talTip"' +
        ' aria-label="' + esc(t.n) + ", " + r + " de " + t.max + ", " + stName + '">' +
        '<span class="mono" aria-hidden="true">' + esc(mono(t.n)) + "</span>" + tileImg(t) +
        (t.fv === "nuevo" ? '<span class="fv-dot" aria-hidden="true"></span>' : "") +
        '<span class="rank" aria-hidden="true">' + (t.fv === "base" ? "base" : r + "/" + t.max) + "</span></button>";
    });
    html += "</div>";
    if (tree.extra && tree.extra.length) {
      html += '<p class="tree-extra">Nuevos en Forever, posición por confirmar: ' + tree.extra.map(esc).join(", ") + ".</p>";
    }
    return html + "</div>";
  }

  /* Contenido del bocadillo. */
  function talentInfo(id) {
    var f = findTalent(id);
    if (!f) return "";
    var t = f.t, tree = trees()[f.tree], lines = [];
    if (t.r > 0) {
      var ok = treeSpent(f.tree) >= t.r * ROW_COST;
      lines.push('<p class="tt-req' + (ok ? " ok" : "") + '">Requiere ' + t.r * ROW_COST + " puntos en " + esc(tree.name) + (ok ? "" : " (llevas " + treeSpent(f.tree) + ")") + "</p>");
    }
    if (t.req) {
      var rq = findTalent(t.req).t;
      lines.push('<p class="tt-req' + (reqMet(t) ? " ok" : "") + '">Requiere ' + esc(rq.n) + " " + rq.max + "/" + rq.max + "</p>");
    }
    var when = spec().talents.filter(function (e) { return e[2] === t.n; })
      .map(function (e) { return e[0] === e[1] ? "nivel " + e[0] : "niveles " + e[0] + "–" + e[1]; });
    var fvTag = { nuevo: "Nuevo en Forever", cambia: "Cambia en Forever", base: "Base en Forever" }[t.fv];
    var r = rank(t.id);
    var hint = t.fv === "base" ? "Se aprende en el entrenador: no admite puntos." :
      r >= t.max ? "Al máximo. Clic derecho para quitar un punto." :
      stateOf(t, f.tree) === "avail" || r > 0 ? "Clic para sumar un punto." : "Bloqueado: cumple los requisitos para sumar puntos.";
    return '<div class="tt-head">' + C.icon(t.i, "ico lg") + '<div><p class="tt-name">' + esc(t.n) + "</p>" +
      '<p class="tt-rank">Rango ' + (t.fv === "base" ? "–" : r + "/" + t.max) + ". " + esc(tree.name) + ", fila " + (t.r + 1) + "</p>" +
      (t.en ? '<p class="tt-en">' + esc(t.en) + "</p>" : "") + "</div></div>" +
      (fvTag ? '<p class="tt-fv">' + fvTag + "</p>" : "") +
      lines.join("") +
      '<p class="tt-desc">' + esc(t.d) + "</p>" +
      (when.length ? '<p class="tt-when">Reparto de ' + esc(spec().name) + ": " + when.join(" y ") + "</p>" : "") +
      '<p class="tt-hint">' + hint + "</p>";
  }

  function showTip(btn) {
    var tip = $("talTip");
    if (!btn) { tip.hidden = true; tipFor = null; return; }
    tipFor = btn.dataset.id;
    tip.innerHTML = talentInfo(tipFor);
    placeTip(tip, $("talCalc"), btn);
  }
  /* Coloca un bocadillo junto a un talento, a la derecha o, si no cabe, a la izquierda. Lo usa también legado.js. */
  function placeTip(tip, box, btn) {
    tip.hidden = false;
    var host = box.getBoundingClientRect(), r = btn.getBoundingClientRect();
    var right = r.right - host.left + 16;
    var side = right + tip.offsetWidth <= host.width ? "right" : "left";
    var left = side === "right" ? right : r.left - host.left - tip.offsetWidth - 16;
    var top = r.top - host.top + r.height / 2 - 28;
    tip.className = "tal-tip tip-" + side;
    tip.style.left = Math.max(0, left) + "px";
    tip.style.top = Math.max(0, top) + "px";
  }
  function hideTip() { showTip(null); }

  function renderBar() {
    var spent = totalSpent(), av = available();
    $("talSplit").textContent = split();
    $("talReq").innerHTML = "Nivel requerido <b>" + (spent ? spent + 9 : "–") + "</b>";
    $("talBadge").textContent = MODES[data.mode];
    $("talPoints").innerHTML = "<b>" + spent + "</b> de " + av + " puntos" + (data.mode === "final" ? "" : " a nivel " + calcLevel());
    $("talWarn").textContent = spent > av ? "Tienes " + (spent - av) + " puntos de más para este nivel. Quita puntos o sube de nivel." : "";
    $("talReset").hidden = data.mode !== "libre";
    document.querySelectorAll("#talModes [data-mode]").forEach(function (b) {
      b.setAttribute("aria-checked", String(b.dataset.mode === data.mode));
    });
    $("talLevel").value = Math.max(10, st().level);
    $("talLevelNum").textContent = Math.max(10, st().level);
    $("talSliderWrap").hidden = data.mode === "final";
  }

  /* Ramas con más de un papel (Combate feral: DPS o tanque): son entradas de specs con el mismo árbol y su `role`. */
  function renderRoles() {
    var specs = C.cls().specs, same = Object.keys(specs).filter(function (k) { return specs[k].role && specs[k].tree === spec().tree; });
    $("talRoles").hidden = same.length < 2;
    $("talRoles").innerHTML = same.map(function (k) {
      return '<button type="button" role="radio" data-role="' + k + '" aria-checked="' + (k === st().spec) + '">' + C.icon(C.specIcon(k), "ico sm") + esc(specs[k].role) + "</button>";
    }).join("");
  }

  function renderIntro() {
    var sp = spec();
    renderRoles();
    $("talSpecName").textContent = C.cls().name + " de " + sp.name;
    var chips = sp.keys.map(function (n) {
      var t = byName(n);
      return t ? '<button type="button" class="tal-chip" data-chip="' + t.id + '">' + C.icon(t.i, "ico xs") + esc(n) + "</button>" : "";
    }).join(" ");
    $("talSource").textContent = C.cls().talentSource || "";
    $("talIntro").innerHTML = '<div class="intro-head">' + C.icon(C.specIcon(st().spec), "ico lg") + "<p>" + esc(sp.intro) + '</p></div><p class="tal-chips">Claves: ' + chips + "</p>" +
      (sp.source ? '<p class="tal-src">Reparto de ' + esc(sp.source.n) + ", publicado el " + esc(sp.source.d) + ".</p>" : "");
  }

  function renderOrder() {
    var lvl = st().level;
    $("talOrder").innerHTML = spec().talents.map(function (e) {
      var t = byName(e[2]);
      var max = t ? t.max : +e[3].split("/")[1];
      var end = +e[3].split("/")[0], n = e[1] - e[0] + 1, start = end - n + 1;
      var s = e[1] <= lvl ? "done" : e[0] <= lvl ? "now" : "next";
      var lv = e[0] === e[1] ? "Nv. " + e[0] : "Nv. " + e[0] + "–" + e[1];
      var rk = n === 1 ? end + "/" + max : start + "→" + end + "/" + max;
      return '<li class="o-' + s + '"><button type="button" data-go="' + e[1] + '"' + (t ? ' data-chip="' + t.id + '"' : "") + ">" +
        '<span class="o-lv">' + lv + "</span>" + (t ? C.icon(t.i, "ico sm") : "") +
        '<span class="o-name">' + esc(e[2]) + '<span class="o-tree">' + esc(e[4]) + "</span></span>" +
        '<span class="o-rank">' + rk + "</span></button></li>";
    }).join("");
  }

  function renderTable() {
    var rows = [];
    trees().forEach(function (tree) {
      tree.talents.forEach(function (t) {
        if (rank(t.id)) rows.push("<tr><td>" + esc(tree.name) + "</td><td>" + C.icon(t.i, "ico xs") + " " + esc(t.n) + "</td><td>" + rank(t.id) + "/" + t.max + "</td></tr>");
      });
    });
    $("talTableSum").textContent = "Ver el reparto " + split().replace(/ /g, "") + " en tabla";
    $("talTable").innerHTML = rows.length
      ? "<table><thead><tr><th>Árbol</th><th>Talento</th><th>Rango</th></tr></thead><tbody>" + rows.join("") + "</tbody></table>"
      : '<p class="empty">Aún no hay puntos gastados.</p>';
  }

  /* «Talento A y Talento B»: cada talento que exista en el árbol, enlazado a Wowhead. */
  function talLinks(text) {
    return text.split(/( y |, )/).map(function (part) {
      var t = byName(part);
      return t ? C.whName({ es: t.n, en: t.en, own: t.fv === "nuevo" }, esc(part)) : esc(part);
    }).join("");
  }

  function renderKeyFlex() {
    var sp = spec();
    $("tpKey").innerHTML = '<dl class="keys">' + sp.keyTalents.map(function (k) {
      var first = byName(k.t.split(/ y |, /)[0]);
      return "<dt>" + (first ? C.icon(first.i, "ico sm") : "") + "<span>" + talLinks(k.t) + "</span>" + ' <span class="k-tree">' + esc(k.tree) + "</span></dt><dd>" + esc(k.d) + "</dd>";
    }).join("") + "</dl>";
    $("tpFlex").innerHTML = '<p class="tp-lead">Cambios razonables al reparto de ' + esc(sp.name) + " según cómo juegues.</p><ul class=\"flex\">" + sp.flexTalents.map(function (k) {
      return "<li><b>" + talLinks(k.t) + "</b><span><em>Cuándo:</em> " + esc(k.when) + "</span></li>";
    }).join("") + "</ul>";
  }

  function render() {
    var el = $("trees");
    var hadFocus = el.contains(document.activeElement) && document.activeElement.dataset.id;
    el.innerHTML = trees().map(renderTree).join("");
    el.querySelectorAll(".tree").forEach(function (tr) {
      var pick = tr.querySelector(".tal.st-avail, .tal.st-partial") || tr.querySelector(".tal");
      if (pick) pick.tabIndex = 0;
    });
    if (hadFocus) {
      var b = el.querySelector('[data-id="' + hadFocus + '"]');
      if (b) { el.querySelectorAll(".tal").forEach(function (x) { if (x.closest(".tree") === b.closest(".tree")) x.tabIndex = -1; }); b.tabIndex = 0; b.focus(); }
    }
    renderBar();
    renderOrder();
    renderTable();
    if (tipFor) {
      var again = el.querySelector('[data-id="' + tipFor + '"]');
      if (again && (again.matches(":hover") || again === document.activeElement)) showTip(again); else hideTip();
    }
  }

  /* ---------- Imagen del reparto (PNG) ---------- */

  function roundRect(g, x, y, w, h, r) {
    g.beginPath();
    g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r);
    g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath();
  }

  /* Carga los iconos con CORS para poder exportarlos; si alguno falla, se dibuja el monograma. */
  function loadIcons() {
    var all = [];
    trees().forEach(function (t) { t.talents.forEach(function (x) { all.push(x); }); });
    return Promise.all(all.map(function (t) {
      return new Promise(function (res) {
        var im = new Image();
        im.crossOrigin = "anonymous";
        var done = false;
        im.onload = function () { if (!done) { done = true; res([t.id, im]); } };
        im.onerror = function () { if (!done) { done = true; res([t.id, null]); } };
        setTimeout(function () { if (!done) { done = true; res([t.id, null]); } }, 6000);
        im.src = WF.iconUrl(t.i);
      });
    })).then(function (pairs) {
      var m = {};
      pairs.forEach(function (p) { m[p[0]] = p[1]; });
      return m;
    });
  }

  function draw(icons) {
    var S = 46, G = 14, P = 20, TW = 4 * S + 3 * G + 2 * P, TH = 7 * S + 6 * G + 2 * P + 36;
    var n = trees().length, W = n * TW + (n + 1) * 16, H = TH + 110, dpr = 2;
    var cv = document.createElement("canvas");
    cv.width = W * dpr; cv.height = H * dpr;
    var g = cv.getContext("2d");
    g.scale(dpr, dpr);
    var accent = getComputedStyle(document.body).getPropertyValue("--accent").trim() || "#abd473";
    var spent = totalSpent();
    g.fillStyle = "#12100d"; g.fillRect(0, 0, W, H);
    g.fillStyle = accent; g.font = "34px 'Alegreya SC', Georgia, serif";
    g.fillText(C.cls().name + " de " + spec().name + "  " + split().replace(/ /g, ""), 16, 44);
    g.fillStyle = "#b5a78c"; g.font = "16px 'Alegreya Sans', sans-serif";
    g.fillText(MODES[data.mode] + ". Nivel requerido " + (spent ? spent + 9 : "–") + ". Bitácora de Leveo, WoW: Forever", 16, 70);
    trees().forEach(function (tree, ti) {
      var ox = 16 + ti * (TW + 16), oy = 90, gx = ox + P, gy = oy + 36 + P;
      g.fillStyle = "#1b1813"; g.strokeStyle = "#3b3228"; g.lineWidth = 1;
      roundRect(g, ox, oy, TW, TH, 8); g.fill(); g.stroke();
      g.fillStyle = "#ece2cb"; g.font = "20px 'Alegreya SC', Georgia, serif";
      g.fillText(tree.name, ox + P, oy + 30);
      g.fillStyle = accent; g.textAlign = "right"; g.fillText(treeSpent(ti) + " / 51", ox + TW - P, oy + 30); g.textAlign = "left";
      tree.talents.forEach(function (t) {
        if (!t.req) return;
        var rq = findTalent(t.req).t;
        g.fillStyle = rank(t.req) >= rq.max ? "#d9b26a" : "#4a3d2c";
        if (rq.r === t.r) {
          var c0 = Math.min(rq.c, t.c), c1 = Math.max(rq.c, t.c);
          g.fillRect(gx + c0 * (S + G) + S, gy + t.r * (S + G) + S / 2 - 2, (c1 - c0) * (S + G) - S, 4);
        } else {
          g.fillRect(gx + t.c * (S + G) + S / 2 - 2, gy + rq.r * (S + G) + S, 4, (t.r - rq.r) * (S + G) - S);
        }
      });
      tree.talents.forEach(function (t) {
        var s = stateOf(t, ti), x = gx + t.c * (S + G), y = gy + t.r * (S + G);
        var border = { max: "#d9b26a", partial: "#9fc77a", avail: "#9fc77a", locked: "#4a3d2c", base: "#4a3d2c" }[s];
        g.save();
        roundRect(g, x, y, S, S, 6); g.clip();
        g.fillStyle = "#221c15"; g.fillRect(x, y, S, S);
        if (icons[t.id]) {
          g.drawImage(icons[t.id], x, y, S, S);
          if (s === "locked" || s === "base") { g.fillStyle = "rgba(20,16,12,.72)"; g.fillRect(x, y, S, S); }
        } else {
          g.fillStyle = s === "locked" || s === "base" ? "#6f6352" : "#ece2cb";
          g.font = "19px 'Alegreya SC', Georgia, serif"; g.textAlign = "center";
          g.fillText(mono(t.n), x + S / 2, y + S / 2 + 7); g.textAlign = "left";
        }
        g.restore();
        g.strokeStyle = border; g.lineWidth = 2; roundRect(g, x, y, S, S, 6); g.stroke();
        var label = t.fv === "base" ? "base" : rank(t.id) + "/" + t.max;
        g.font = "bold 11px 'Alegreya Sans', sans-serif";
        var lw = g.measureText(label).width + 8;
        g.fillStyle = "#1d1812"; g.strokeStyle = border; g.lineWidth = 1;
        roundRect(g, x + S - lw + 6, y + S - 8, lw, 15, 3); g.fill(); g.stroke();
        g.fillStyle = border === "#4a3d2c" ? "#7d705d" : border; g.textAlign = "center";
        g.fillText(label, x + S - lw / 2 + 6, y + S + 3); g.textAlign = "left";
      });
    });
    return cv;
  }

  function download(cv, note) {
    cv.toBlob(function (blob) {
      var a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = "talentos-" + st().cls + "-" + st().spec + "-" + split().replace(/ \/ /g, "-") + ".png";
      document.body.appendChild(a);
      a.click();
      setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 500);
      $("talSaved").textContent = note;
      setTimeout(function () { $("talSaved").textContent = ""; }, 3000);
    });
  }

  function exportImage() {
    $("talSaved").textContent = "Preparando imagen…";
    loadIcons().then(function (icons) {
      var cv = draw(icons);
      try { cv.toDataURL(); download(cv, "Imagen guardada."); }
      catch (e) { download(draw({}), "Imagen guardada sin iconos: el servidor de iconos no permite copiarlos."); }
    });
  }

  /* ---------- Acciones ---------- */

  function change(id, delta) {
    var f = findTalent(id);
    if (!f) return;
    if (data.mode !== "libre") {
      data.mode = "libre";
      if (totalSpent() > available()) data.pts = planPoints(st().level);
    }
    var ok = delta > 0 ? canAdd(f.t, f.tree) : canRemove(f.t, f.tree);
    if (ok) {
      data.pts[id] = rank(id) + delta;
      if (!data.pts[id]) delete data.pts[id];
    }
    tipFor = id;
    save();
    render();
  }

  function setMode(m) {
    data.mode = m;
    refreshPoints(m === "libre" ? Object.assign({}, data.pts) : null);
    save();
    render();
  }

  function moveFocus(btn, dir) {
    var tree = btn.closest(".tree"), f = findTalent(btn.dataset.id).t, best = null, bestScore = Infinity;
    Array.prototype.forEach.call(tree.querySelectorAll(".tal"), function (b) {
      var x = findTalent(b.dataset.id).t, dr = x.r - f.r, dc = x.c - f.c, score;
      if (dir === "ArrowRight" && dr === 0 && dc > 0) score = dc;
      else if (dir === "ArrowLeft" && dr === 0 && dc < 0) score = -dc;
      else if (dir === "ArrowDown" && dr > 0) score = dr * 10 + Math.abs(dc);
      else if (dir === "ArrowUp" && dr < 0) score = -dr * 10 + Math.abs(dc);
      else return;
      if (score < bestScore) { bestScore = score; best = b; }
    });
    if (best) {
      tree.querySelectorAll(".tal").forEach(function (b) { b.tabIndex = -1; });
      best.tabIndex = 0;
      best.focus();
    }
  }

  function highlight(id, on) {
    var b = $("trees").querySelector('[data-id="' + id + '"]');
    if (b) b.classList.toggle("is-hl", on);
  }

  function openPanel(id, focus) {
    document.querySelectorAll("#talSubtabs [data-panel]").forEach(function (b) {
      var on = b.dataset.panel === id;
      b.setAttribute("aria-selected", String(on));
      b.tabIndex = on ? 0 : -1;
      if (on && focus) b.focus();
      $(b.dataset.panel).hidden = !on;
    });
  }

  /* Talentos de clase o de Legado. El ancla #legado se queda en la dirección para recargar o compartir la misma vista. */
  function legacyOpen() { return !$("viewLegacy").hidden; }
  function openView(id, focus) {
    var legacy = id === "viewLegacy", hash = location.hash;
    document.querySelectorAll("#talSwitch [data-view]").forEach(function (b) {
      var on = b.dataset.view === id;
      b.setAttribute("aria-selected", String(on));
      b.tabIndex = on ? 0 : -1;
      if (on && focus) b.focus();
      $(b.dataset.view).hidden = !on;
    });
    document.querySelector(".talents").classList.toggle("is-legacy", legacy);
    $("talWhat").textContent = legacy ? "Legado" : "Talentos";
    markMenu();
    if (legacy ? !/^#legado/.test(hash) : /^#(legado|clase)/.test(hash)) {
      try { history.replaceState(null, "", location.search + (legacy ? "#legado" : "") || location.pathname); } catch (e) { /* file:// */ }
    }
  }
  function markMenu() {
    document.querySelectorAll("#nav-talentos [data-hash]").forEach(function (a) {
      if ((a.dataset.hash === "#legado") === legacyOpen()) a.setAttribute("aria-current", "true"); else a.removeAttribute("aria-current");
    });
  }
  /* Flechas en una fila de pestañas. */
  function tabKeys(list, sel, open) {
    list.addEventListener("keydown", function (e) {
      if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
      var tabs = Array.prototype.slice.call(list.querySelectorAll(sel)), i = tabs.indexOf(document.activeElement);
      if (i === -1) return;
      e.preventDefault();
      open(tabs[(i + (e.key === "ArrowRight" ? 1 : -1) + tabs.length) % tabs.length]);
    });
  }

  function bind() {
    var el = $("trees");
    el.addEventListener("click", function (e) {
      var b = e.target.closest(".tal");
      if (b) change(b.dataset.id, e.shiftKey ? -1 : 1);
    });
    el.addEventListener("contextmenu", function (e) {
      var b = e.target.closest(".tal");
      if (!b) return;
      e.preventDefault();
      change(b.dataset.id, -1);
    });
    el.addEventListener("keydown", function (e) {
      var b = e.target.closest(".tal");
      if (!b) return;
      if (e.key === "Backspace" || e.key === "Delete") { e.preventDefault(); change(b.dataset.id, -1); }
      else if (e.key.indexOf("Arrow") === 0) { e.preventDefault(); moveFocus(b, e.key); }
      else if (e.key === "Escape") hideTip();
    });
    el.addEventListener("mouseover", function (e) {
      var b = e.target.closest(".tal");
      if (b && b.dataset.id !== tipFor) showTip(b);
    });
    el.addEventListener("focusin", function (e) { var b = e.target.closest(".tal"); if (b) showTip(b); });
    el.addEventListener("mouseleave", hideTip);
    el.addEventListener("focusout", function (e) { if (!el.contains(e.relatedTarget)) hideTip(); });

    $("talModes").addEventListener("click", function (e) {
      var b = e.target.closest("[data-mode]");
      if (b && b.dataset.mode !== data.mode) setMode(b.dataset.mode);
    });
    $("talRoles").addEventListener("click", function (e) {
      var b = e.target.closest("[data-role]");
      if (!b || b.dataset.role === st().spec) return;
      C.setSpec(b.dataset.role);
      $("talRoles").querySelector('[aria-checked="true"]').focus();      // al repintar, el botón pulsado deja de existir
    });
    $("talReset").addEventListener("click", function () { data = { mode: "libre", pts: {} }; save(); render(); });
    $("talSave").addEventListener("click", exportImage);
    $("talLevel").addEventListener("input", function (e) {
      if (data.mode === "final") { data.mode = "plan"; save(); }
      C.setLevel(parseInt(e.target.value, 10));
    });

    ["talIntro", "talOrder"].forEach(function (id) {
      var box = $(id);
      function hl(on) { return function (e) { var c = e.target.closest("[data-chip]"); if (c) highlight(c.dataset.chip, on); }; }
      box.addEventListener("mouseover", hl(true));
      box.addEventListener("mouseout", hl(false));
      box.addEventListener("focusin", hl(true));
      box.addEventListener("focusout", hl(false));
    });
    $("talIntro").addEventListener("click", function (e) {
      var c = e.target.closest("[data-chip]");
      if (!c) return;
      var b = $("trees").querySelector('[data-id="' + c.dataset.chip + '"]');
      if (b) { b.scrollIntoView({ block: "center" }); b.focus(); }
    });
    $("talOrder").addEventListener("click", function (e) {
      var b = e.target.closest("[data-go]");
      if (!b) return;
      if (data.mode !== "plan") { data.mode = "plan"; save(); }
      C.setLevel(parseInt(b.dataset.go, 10));
    });

    $("talSubtabs").addEventListener("click", function (e) {
      var b = e.target.closest("[data-panel]");
      if (b) openPanel(b.dataset.panel, true);
    });
    tabKeys($("talSubtabs"), "[data-panel]", function (b) { openPanel(b.dataset.panel, true); });
    $("talSwitch").addEventListener("click", function (e) {
      var b = e.target.closest("[data-view]");
      if (b) openView(b.dataset.view, true);
    });
    tabKeys($("talSwitch"), "[data-view]", function (b) { openView(b.dataset.view, true); });
  }

  function update() {
    var k = st().cls + ":" + st().spec;
    if (k !== lastKey) {
      lastKey = k;
      tipFor = null;
      if (!readShared()) { dropShared(); load(); }
      renderIntro();
      renderKeyFlex();
    } else if (data.mode === "plan") {
      refreshPoints();
    }
    render();
    $("swClassN").innerHTML = '<span class="sr">Puntos a tu nivel: </span>' + Math.max(0, st().level - 9) + "<small>/51</small>";
    markMenu();
  }

  WF.TalentCalc = {
    openView: openView,
    placeTip: placeTip,
    init: function () {
      bind();
      openPanel(location.hash === "#rangos" ? "tpRanks" : "tpCalc", false);
      openView(/^#legado/.test(location.hash) ? "viewLegacy" : "viewClass", false);
      C.onRender(update);
      C.onAnchor(function (kind, id) {
        if (kind === "legado" || id === "legado") { WF.Legacy.open(id); return; }
        if (id === "clase") { openView("viewClass", false); return; }
        if (kind !== "talento") return;
        openView("viewClass", false);
        openPanel("tpCalc", false);
        var b = C.byData("#trees [data-id]", "id", id);
        if (b) { C.spot(b); b.focus({ preventScroll: true }); }
      });
    }
  };
})();
