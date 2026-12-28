/* Página «Plan del nivel»: número de nivel, raíl de 60 niveles, pasos del nivel y resumen. */
(function () {
  "use strict";

  var WF = window.WF, C = WF.core, $ = C.$, esc = C.esc, MAX = C.MAX;
  var TOTAL_XP = WF.xpToNext.reduce(function (a, b) { return a + b; }, 0);

  /* Reto de Legado que toca a ese nivel y en qué poner el punto. Con los puntos apuntados a mano no se sabe
     qué retos tienes hechos: solo salen los de nivel de tu clase. */
  function legacyStep(lvl) {
    var G = C.legacy, i = WF.legacy.route.map(function (r) { return r.lvl; }).indexOf(lvl), r = WF.legacy.route[i];
    if (!r || (G.saved() !== null && !r.exact)) return "";
    var what = "Reto de Legado: " + r.t.replace("{clase}", C.cls().name) + ". ", n = i + 1;
    if (G.saved() !== null) return what + "Te da un punto si es la primera vez en tu cuenta.";
    if (lvl === MAX) return what + "Talentoso ya no hace nada a 60: reinicia y pasa al reparto de mazmorras.";
    if (n === WF.legacy.small + 1 && G.resets()) return what + "Reinicia el Legado en el instructor (10 de oro) y pon " + G.summary(G.build("leveo", n), n) + ".";
    var p = G.point(G.build("leveo", n), n);
    return what + "Pon el punto " + n + " en " + p.t.n + " (" + p.rank + "/" + p.t.max + ").";
  }

  function stepsFor(lvl) {
    var s = C.state, c = C.cls(), sp = C.spec(), steps = [];
    var spells = C.spellsAt(lvl);
    if (spells) {
      var key = spells.filter(function (x) { return x[1] === "clave"; }).map(function (x) { return x[0]; });
      var rest = spells.filter(function (x) { return x[1] !== "clave"; }).map(function (x) { return x[0]; });
      steps.push({ kind: "train", text: "Entrena " + (key.length ? key.join(", ") : rest.join(", ")) + "." +
        (key.length && rest.length ? " Si te sobra dinero: " + rest.join(", ") + "." : "") });
    }
    var t = C.talentFor(lvl);
    if (t) steps.push({ kind: "talent", text: "Pon el punto en " + t[2] + " (" + C.rankAt(t, lvl) + ", " + t[4] + ")." });
    c.milestones.forEach(function (m) {
      if (m.lvl === lvl) steps.push({ kind: "milestone", text: m.t + ": " + m.d });
    });
    WF.dungeons.forEach(function (d) {
      if (C.dungeonVisible(d) && lvl >= d.min && lvl <= d.min + 1) {
        steps.push({ kind: "dungeon", text: "Ya puedes entrar en " + d.name + " (" + d.min + "–" + d.max + ")" + (d.isNew ? ", nueva en Forever; rango estimado." : ".") });
      }
    });
    var r = C.inRange(sp.route, lvl);
    if (r) steps.push({ kind: "spec", text: r.text });
    var seg = C.segmentFor(lvl);
    if (seg) seg.steps.forEach(function (x) { steps.push({ kind: "route", text: x }); });
    /* Al final: las casillas marcadas se guardan por su número y así no se mueven. */
    var lg = legacyStep(lvl);
    if (lg) steps.push({ kind: "legacy", text: lg });
    return steps;
  }

  function renderRail() {
    var s = C.state;
    var done = C.store.get("wf:done:" + s.cls, []);
    var html = "";
    for (var l = 1; l <= MAX; l++) {
      var cls = "tick";
      if (l === 1 || l % 10 === 0) cls += " decade";
      if (l === s.level) cls += " current";
      else if (done.indexOf(l) !== -1) cls += " done";
      else if (l < s.level) cls += " passed";
      html += '<span class="' + cls + '" style="left:' + C.pct(l) + '%"></span>';
    }
    $("rail").innerHTML = html;
    $("level").value = s.level;
    $("level").setAttribute("aria-valuetext", "Nivel " + s.level);
    var byLvl = {};
    C.cls().milestones.forEach(function (m) { (byLvl[m.lvl] = byLvl[m.lvl] || []).push(m.t); });
    $("milestones").innerHTML = Object.keys(byLvl).map(function (l) {
      var title = "Nivel " + l + ": " + byLvl[l].join("; ");
      var edge = C.pct(+l) > 85 ? " end" : (C.pct(+l) < 15 ? " start" : "");
      return '<li style="left:' + C.pct(+l) + '%"><button type="button" class="ms-btn' + edge + '" data-lvl="' + l + '"' +
        (+l === s.level ? ' aria-current="true"' : "") + ' aria-label="' + esc(title) + '"><span class="tip">' + esc(title) + "</span></button></li>";
    }).join("");
  }

  function renderHero(animate) {
    var lvl = C.state.level, seg = C.segmentFor(lvl);
    $("levelNum").textContent = lvl;
    $("zoneName").textContent = seg ? seg.zones.join(", ") : "";
    $("hubName").textContent = seg ? "Base: " + C.hubOf(seg) : "";
    $("specLine").innerHTML = C.icon(C.specIcon(C.state.spec), "ico sm") + " " + esc(C.cls().name + " de " + C.spec().name) + ", " + esc(WF.races[C.state.race].name);
    var before = 0;
    for (var i = 1; i < lvl; i++) before += WF.xpToNext[i];
    var share = Math.round((before / TOTAL_XP) * 100);
    $("xpLine").innerHTML = lvl < MAX
      ? "<strong>" + C.fmt(WF.xpToNext[lvl]) + " XP</strong> para el nivel " + (lvl + 1) + ". Llevas el " + share + " % de la XP total hasta 60."
      : "<strong>Nivel máximo.</strong> Ahora toca equipo previo a banda y reputaciones.";
    $("journeyBar").style.width = (lvl === MAX ? 100 : share) + "%";
    if (animate) {
      var h = $("level-title");
      h.classList.remove("flip");
      void h.offsetWidth;
      h.classList.add("flip");
    }
  }

  function renderPlan() {
    var s = C.state, lvl = s.level;
    $("planLvl").textContent = lvl;
    var key = "wf:steps:" + [s.cls, s.spec, s.faction, s.race, lvl].join(":");
    var checked = C.store.get(key, []);
    var labels = { train: "Instructor", talent: "Talento", milestone: "Hito de clase", dungeon: "Mazmorra", legacy: "Legado", spec: "Para tu rama: " + C.spec().name };
    function item(x, i) {
      var id = "st-" + i;
      return '<li><label for="' + id + '"><input type="checkbox" id="' + id + '" data-i="' + i + '"' +
        (checked.indexOf(i) !== -1 ? " checked" : "") + ' aria-labelledby="' + id + '-t"><span class="txt" id="' + id + '-t">' + esc(x.text) +
        (labels[x.kind] ? '<span class="kind k-' + x.kind + '">' + esc(labels[x.kind]) + "</span>" : "") + "</span></label></li>";
    }
    var prep = [], field = [];
    stepsFor(lvl).forEach(function (x, i) {
      (x.kind === "route" || x.kind === "dungeon" || x.kind === "spec" ? field : prep).push(item(x, i));
    });
    var seg = C.segmentFor(lvl);
    $("steps").innerHTML =
      (prep.length ? '<h3 class="steps-group">Antes de salir</h3><ol class="steps">' + prep.join("") + "</ol>" : "") +
      '<h3 class="steps-group">En la zona' + (seg ? ": " + esc(seg.zones.join(", ")) : "") + '</h3><ol class="steps">' + field.join("") + "</ol>";
    $("steps").dataset.key = key;

    var done = C.store.get("wf:done:" + s.cls, []);
    var isDone = done.indexOf(lvl) !== -1;
    $("toggleDone").setAttribute("aria-pressed", String(isDone));
    $("toggleDone").textContent = isDone ? "Nivel hecho" : "Marcar nivel como hecho";

    var html = "";
    if (lvl >= MAX) {
      html = "<strong>Has llegado a 60.</strong> Completa tu set de mazmorra, la montura épica de clase y entra en Monte Hyjal.";
    } else if (seg) {
      var left = seg.to - lvl;
      var after = C.segmentFor(Math.min(MAX, seg.to + 1));
      html = "<strong>" + (left === 0 ? "Último nivel de este tramo." : left === 1 ? "Te queda 1 nivel en esta zona." : "Te quedan " + left + " niveles en esta zona.") + "</strong> ";
      if (after && after !== seg) html += "Después: " + esc(after.zones.join(", ")) + " (" + after.from + "–" + after.to + ").";
      var nt = C.nextTrainLevel(lvl);
      if (nt) html += " Próxima visita al instructor: nivel " + nt + ".";
    }
    $("nextUp").innerHTML = html;
  }

  function renderLegacy() {
    var G = C.legacy, pts = G.points(), goal = G.goal(), p = pts && G.point(G.build(goal, pts), pts);
    $("legacy").innerHTML = p
      ? '<div class="talent-row">' + C.icon(p.t.i, "ico lg", "") + '<div><p class="talent-name">' + esc(p.t.n) + "</p>" +
        '<p class="talent-meta">' + esc(p.tree.n) + ", " + p.rank + "/" + p.t.max + ". Punto " + pts + " de " + WF.legacy.cap + ".</p></div></div>"
      : '<p class="empty">El primer punto puede llegar a nivel ' + WF.legacy.route[0].lvl + ".</p>";
    $("legacyLink").href = "talentos.html" + C.query() + "#legado";
  }

  function renderSide() {
    var c = C.cls(), lvl = C.state.level, spells = C.spellsAt(lvl);
    var prioName = { clave: "clave", util: "útil", opcional: "opcional" };
    if (spells) {
      $("spells").innerHTML = spells.map(function (x) {
        return "<li><span>" + esc(x[0]) + '</span><span class="prio prio-' + x[1] + '">' + prioName[x[1]] + "</span></li>";
      }).join("");
    } else {
      var nt = C.nextTrainLevel(lvl);
      $("spells").innerHTML = '<li class="empty">Nada nuevo en este nivel.' + (nt ? " Vuelve al instructor a nivel " + nt + "." : "") + "</li>";
    }
    var t = C.talentFor(lvl);
    if (lvl < 10) {
      $("talent").innerHTML = '<p class="empty">Los talentos empiezan a nivel 10.</p>';
    } else if (t) {
      var tal = null;
      WF.talentTrees[C.state.cls].forEach(function (tr) { tr.talents.forEach(function (x) { if (x.n === t[2]) tal = x; }); });
      var nextT = C.spec().talents.filter(function (x) { return x[0] > lvl; })[0];
      $("talent").innerHTML =
        '<div class="talent-row">' + (tal ? C.icon(tal.i, "ico lg", "") : "") + '<div><p class="talent-name">' + esc(t[2]) + "</p>" +
        '<p class="talent-meta">' + esc(t[4]) + ", " + C.rankAt(t, lvl) + ". Punto " + (lvl - 9) + " de 51.</p></div></div>" +
        (nextT ? '<p class="talent-meta">Después, a ' + nextT[0] + ": " + esc(nextT[2]) + ".</p>" : "");
    }
    var near = WF.dungeons.filter(function (d) { return C.dungeonVisible(d) && lvl >= d.min - 1 && lvl <= d.max; });
    $("miniDungeons").innerHTML = near.length
      ? near.map(function (d) {
          return '<li><a href="mazmorras.html' + C.query() + "#" + d.id + '"><span class="dn">' + esc(d.name) +
            (d.isNew ? '<span class="tag-new">nueva</span>' : "") + '</span><span class="rng">' + d.min + "–" + d.max + "</span></a></li>";
        }).join("")
      : '<li class="empty">' + (lvl < 12 ? "La primera mazmorra se abre hacia el nivel 13." : "Ninguna a tu nivel en tu facción.") + "</li>";
    $("talentLink").href = "talentos.html" + C.query();
    renderLegacy();
  }

  C.onRender(function (s, animate) {
    renderRail();
    renderHero(animate);
    renderPlan();
    renderSide();
  });

  $("level").addEventListener("input", function (e) { C.setLevel(parseInt(e.target.value, 10)); });
  $("milestones").addEventListener("click", function (e) {
    var b = e.target.closest(".ms-btn");
    if (b) C.setLevel(parseInt(b.dataset.lvl, 10));
  });
  $("steps").addEventListener("change", function (e) {
    if (e.target.type !== "checkbox") return;
    var list = Array.prototype.map.call($("steps").querySelectorAll("input:checked"), function (x) { return +x.dataset.i; });
    C.store.set($("steps").dataset.key, list);
  });
  $("toggleDone").addEventListener("click", function () {
    var k = "wf:done:" + C.state.cls, done = C.store.get(k, []);
    var i = done.indexOf(C.state.level);
    if (i === -1) done.push(C.state.level); else done.splice(i, 1);
    C.store.set(k, done);
    renderRail();
    renderPlan();
  });

  C.start();
})();
