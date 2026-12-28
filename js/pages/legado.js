/*
 * Vista «Talentos de Legado» de la página «Talentos»: qué subir con cada punto según tu clase, tu rama y tu objetivo,
 * los tres árboles, en qué nivel llega cada punto y cómo conseguir más.
 * Datos en js/data/mundo/legado.js; el reparto lo calcula C.legacy (core.js), que también usa el Plan.
 */
(function () {
  "use strict";

  var WF = window.WF, C = WF.core, $ = C.$, esc = C.esc, G = C.legacy, L = WF.legacy;
  var LEVEO = "Subir de nivel";

  function own() { return L.specs[C.state.cls][C.state.spec]; }
  function link(t) { return { id: t.sp, type: "spell" }; }
  function named(t) { return C.icon(t.i, "ico sm") + C.whName(link(t), esc(t.n)); }

  /* ---------- Cabecera: objetivo, puntos y siguiente paso ---------- */

  function renderIntro(goal) {
    var g = L.goals[goal];
    $("lgIntro").innerHTML = '<div class="intro-head">' + C.icon(C.specIcon(C.state.spec), "ico lg") + "<p>" + esc(g ? g.why : own().why) + "</p></div>" +
      '<p class="tal-src">' + (g ? esc(L.goalSource) : source()) + "</p>";
    $("lgGoals").innerHTML = ["leveo"].concat(Object.keys(L.goals)).map(function (k) {
      return '<button type="button" role="radio" data-goal="' + k + '" aria-checked="' + (k === goal) + '">' + esc(k === "leveo" ? LEVEO : L.goals[k].n) + "</button>";
    }).join("");
  }
  /* Qué parte del reparto dice la guía citada y cuál completa esta web. */
  function source() {
    var o = own(), rest = o.own - L.small;
    return "Primeros puntos según la guía de Wowhead de tu rama (" + esc(o.d) + "). " + (
      o.own >= L.cap ? "También da los talentos del reparto de 16; los puntos y el orden que no concreta los pone esta web." :
      rest > 0 ? "Del reparto de 16, los " + o.own + " primeros puntos salen de ella; el resto lo completa esta web." :
      "De 6 puntos en adelante sigue la regla general de Wowhead.");
  }

  function renderBar(goal, pts, build) {
    var next = pts < L.cap ? G.point(G.build(goal, pts + 1), pts + 1) : null, manual = G.saved() !== null;
    var reset = goal === "leveo" && pts === L.small && G.resets();
    $("swLegacyN").innerHTML = '<span class="sr">Puntos: </span>' + pts + "<small>/" + L.cap + "</small>";
    $("lgPts").innerHTML = '<span class="sr">Puntos de Legado: </span>' + pts + "<small> / " + L.cap + "</small>";
    $("lgLess").disabled = pts === 0;
    $("lgMore").disabled = pts === L.cap;
    $("lgAuto").hidden = !manual;
    $("lgNext").innerHTML = "<span>" + (!next ? "<b>Reparto completo.</b>" : reset ? "Con el punto 6, reinicia y pon <b>" + esc(G.summary(G.build(goal, pts + 1), pts + 1)) + "</b>" :
      "Siguiente punto: <b>" + esc(next.t.n) + "</b> (" + next.rank + "/" + next.t.max + ")") + "</span>" +
      "<small>" + (manual ? "Puntos que has apuntado, los mismos para toda tu cuenta." : "Los que suele tener un primer personaje a nivel " + C.state.level + ". Si tienes otros, cámbialos.") + "</small>";
    var tal = G.ranks(build, pts).talented;
    $("lgWarn").textContent = goal !== "leveo" ? "" :
      C.state.level === C.MAX ? "A nivel 60, Talentoso y Bien descansado ya no hacen nada. Reinicia y elige otro objetivo." :
      tal ? "Con Talentoso " + tal + "/5 vas " + tal + (tal === 1 ? " punto" : " puntos") + " por delante en tus talentos de clase: sigue el mismo orden de la Calculadora." : "";
  }

  /* ---------- Árboles ---------- */

  /* Puntos que le pone el reparto completo o, si no lo usa, el corto. */
  function planned(goal, id) {
    return G.ranks(G.build(goal, L.cap), L.cap)[id] || G.ranks(G.build(goal, L.small), L.small)[id] || 0;
  }

  function renderTrees(goal, pts, build) {
    var ranks = G.ranks(build, pts), next = pts < L.cap ? G.point(G.build(goal, pts + 1), pts + 1).t.id : "";
    $("lgTrees").innerHTML = L.trees.map(function (tree, ti) {
      var spent = tree.talents.reduce(function (a, t) { return a + (ranks[t.id] || 0); }, 0);
      return '<div class="tree tree-' + ti + '" role="group" aria-label="' + esc(tree.n) + ", " + spent + ' puntos"><div class="tree-head"><h2>' + esc(tree.n) +
        '</h2><span class="tree-pts"><b>' + spent + '</b></span></div><div class="tree-grid">' +
        tree.talents.map(function (t) {
          var rq = t.req && G.talent(t.req).t;
          return rq ? '<span class="tal-arrow h' + ((ranks[rq.id] || 0) >= rq.max ? " on" : "") + '" style="--r:' + t.r + ";--c0:" + rq.c + ";--c1:" + t.c + '" aria-hidden="true"></span>' : "";
        }).join("") +
        tree.talents.map(function (t) {
          var r = ranks[t.id] || 0, s = r >= t.max ? "max" : r ? "partial" : planned(goal, t.id) ? "avail" : "locked";
          var st = { max: "al máximo", partial: "en progreso", avail: "más adelante en tu reparto", locked: "fuera de tu reparto" }[s];
          return '<a class="tal st-' + s + (t.id === next ? " is-hl" : "") + '" data-lg="' + t.id + '" ' + C.whAttrs(link(t)) + ' style="grid-row:' + (t.r + 1) + ";grid-column:" + (t.c + 1) + '"' +
            ' aria-describedby="lgTip" aria-label="' + esc(t.n) + ", " + r + " de " + t.max + ", " + st + '. Ver en Wowhead, en otra pestaña">' +
            C.icon(t.i, "tal-ico") + '<span class="rank" aria-hidden="true">' + r + "/" + t.max + "</span></a>";
        }).join("") + "</div></div>";
    }).join("");
  }

  function showTip(btn) {
    if (!btn) { $("lgTip").hidden = true; return; }
    var f = G.talent(btn.dataset.lg), t = f.t, goal = G.goal(), pts = G.points(), build = G.build(goal, pts);
    var r = G.ranks(build, pts)[t.id] || 0, end = planned(goal, t.id), here = G.ranks(build, L.cap)[t.id];
    $("lgTip").innerHTML = '<div class="tt-head">' + C.icon(t.i, "ico lg") + '<div><p class="tt-name">' + esc(t.n) + '</p><p class="tt-rank">Rango ' + r + "/" + t.max + ". " + esc(f.tree.n) + "</p>" +
      '<p class="tt-en">' + esc(t.en) + "</p></div></div>" +
      (t.pts ? '<p class="tt-req ok">Requiere ' + t.pts + " puntos en " + esc(f.tree.n) + "</p>" : "") +
      (t.req ? '<p class="tt-req ok">Requiere ' + esc(G.talent(t.req).t.n) + " al máximo</p>" : "") +
      (r && r < t.max ? '<p class="tt-desc">Ahora: ' + esc(G.text(t, r)) + "</p>" : "") +
      '<p class="tt-desc">' + (t.max > 1 ? "Al máximo: " : "") + esc(G.text(t, t.max)) + "</p>" +
      '<p class="tt-when">' + (here ? "Tu reparto le pone " + here + " de " + t.max + "." : end ? "Con más de 5 puntos, tu reparto le pone " + end + " de " + t.max + "." : "Tu reparto no lo usa.") + "</p>";
    WF.TalentCalc.placeTip($("lgTip"), $("lgCalc"), btn);
  }

  /* ---------- Qué subir en cada nivel, orden, alternativas y puntos ---------- */

  function table(head, rows, cls) {
    return '<table class="pf-table ' + cls + '"><thead><tr>' + head.map(function (h) { return "<th>" + h + "</th>"; }).join("") + "</tr></thead><tbody>" + rows.join("") + "</tbody></table>";
  }

  function levelTable() {
    var lvl = C.state.level, now = G.auto(lvl);
    return '<h2 class="sub">Qué subir en cada nivel</h2><p class="tp-lead">Primer personaje de la cuenta, con una profesión de fabricación al día y las mazmorras hechas. Si te saltas un reto, su punto llega más tarde, pero el orden de los talentos es el mismo.</p>' +
      table(["Nivel", "Reto que te da el punto", "Qué subir"], L.route.map(function (r, i) {
        var n = i + 1, p = G.point(G.build("leveo", n), n), first = n === L.small + 1 && G.resets();
        var what = r.lvl === C.MAX ? "Reinicia y pasa a <b>" + esc(L.goals.mazmorras.n) + "</b>" :
          named(p.t) + ' <b class="pf-n">' + p.rank + "/" + p.t.max + "</b>" + (first ? '<span class="pf-sub">Reinicia en el instructor (10 de oro) y pon ' + esc(G.summary(G.build("leveo", n), n)) + ". Si no quieres gastarlos, deja lo que tienes y ve sumando en Bien descansado.</span>" : "");
        return '<tr class="' + (n === now ? "is-now" : n < now ? "is-done" : "") + '"' + (n === now ? ' aria-current="step"' : "") + '><td class="pf-rng">' + (r.exact ? "" : "Desde ") + r.lvl + "</td><td>" + esc(r.t.replace("{clase}", C.cls().name)) +
          (r.d ? '<span class="pf-sub">' + esc(r.d) + "</span>" : "") + '</td><td class="lg-what">' + what + "</td></tr>";
      }), "lg-levels");
  }

  function order(build, pts, live) {
    var at = 0;
    return '<ol class="tal-order">' + build.map(function (b) {
      var f = G.talent(b[0]), a = at + 1, z = at += b[1], s = !live || pts < a ? "next" : pts >= z ? "done" : "now";
      if (live && pts + 1 === a) s = "now";
      return '<li class="o-' + s + '"><button type="button" data-pts="' + z + '" aria-label="' + esc(f.t.n + ", " + b[1] + " de " + f.t.max) + ". Poner " + z + ' puntos"><span class="o-lv">' + (a === z ? "Punto " + a : "Puntos " + a + "–" + z) + "</span>" + C.icon(f.t.i, "ico sm") +
        '<span class="o-name">' + esc(f.t.n) + '<span class="o-tree">' + esc(G.text(f.t, b[1])) + '</span></span><span class="o-rank">' + b[1] + "/" + f.t.max + "</span></button></li>";
    }).join("") + "</ol>";
  }

  function renderBody(goal, pts) {
    var g = L.goals[goal], few = pts <= L.small, alt = g ? g.alt : own().alt, saves = L.reagents[C.state.cls];
    var html = g
      ? '<h2 class="sub">Orden de puntos</h2>' + order(G.build(goal, pts), pts, true) + (goal === "oficio" ? "" : '<p class="pf-note">' + (saves ? "Con tu clase, Ahorro de componentes te evita pagar " + esc(saves) + "." : "Tu clase no gasta componentes de vendedor, así que no lleva Ahorro de componentes.") + "</p>")
      : levelTable() +
        '<h2 class="sub">Si tienes hasta 5 puntos</h2>' + order(own().few, pts, few) +
        '<h2 class="sub">Si tienes de 6 a 16 puntos</h2><p class="tp-lead">Lo normal desde el segundo personaje.' + (G.resets() ? " Si este ya llevaba el reparto corto, reinicia primero." : " Sigue desde el reparto corto, sin reiniciar.") + "</p>" + order(own().many, pts, !few);
    if (alt.length) html += '<h2 class="sub">Según cómo juegues</h2><ul class="flex">' + alt.map(function (a) {
      return "<li><b>" + named(G.talent(a[0]).t) + "</b><span>" + esc(a[1]) + "</span></li>";
    }).join("") + "</ul>";
    html += '<h2 class="sub">Reiniciar y recompensas</h2><ul class="pf-bullets">' + L.rules.map(function (r) { return "<li>" + esc(r) + "</li>"; }).join("") + "</ul>" +
      '<h2 class="sub">Los 65 retos</h2>' + table(["Categoría", "Puntos", "Cómo se ganan"], L.challenges.map(function (c) {
        return "<tr><td><b>" + esc(c[0]) + '</b></td><td class="pf-n">' + c[1] + "</td><td>" + esc(c[2]) + "</td></tr>";
      }), "lg-ch") +
      '<p class="fine">Árboles, rangos y requisitos de la calculadora de Legado de Wowhead, consultada el 28 de diciembre de 2026. Los niveles marcados con «Desde» son una estimación. «Diplomático» es traducción propia: el juego en español repite ahí el nombre de Estudio dedicado.</p>';
    $("lgBody").innerHTML = html;
  }

  function render() {
    var goal = G.goal(), pts = G.points(), build = G.build(goal, pts);
    var focus = document.activeElement && document.activeElement.dataset.pts;
    $("lgTip").hidden = true;
    renderIntro(goal);
    renderBar(goal, pts, build);
    renderTrees(goal, pts, build);
    renderBody(goal, pts);
    if (focus) { var b = C.byData("#lgBody [data-pts]", "pts", focus); if (b) b.focus(); }
  }

  function setPoints(n) { G.save({ pts: Math.max(0, Math.min(L.cap, n)) }); render(); }

  WF.Legacy = {
    /* Abre la vista y, si se pide un talento, lo señala. */
    open: function (id) {
      WF.TalentCalc.openView("viewLegacy", false);
      var b = C.byData("#lgTrees [data-lg]", "lg", id);
      if (b) { C.spot(b); b.focus({ preventScroll: true }); }
    },
    init: function () {
      $("lgHow").innerHTML = L.how.map(function (h) { return "<li><b>" + esc(h[0]) + "</b><p>" + esc(h[1]) + "</p></li>"; }).join("");
      C.onRender(render);
      $("lgLess").addEventListener("click", function () { setPoints(G.points() - 1); });
      $("lgMore").addEventListener("click", function () { setPoints(G.points() + 1); });
      $("lgAuto").addEventListener("click", function () { G.save({ pts: undefined }); render(); $("lgMore").focus(); });
      $("lgGoals").addEventListener("click", function (e) {
        var b = e.target.closest("[data-goal]");
        if (!b) return;
        G.save({ goal: b.dataset.goal });
        render();
        $("lgGoals").querySelector('[aria-checked="true"]').focus();
      });
      $("lgBody").addEventListener("click", function (e) {
        var b = e.target.closest("[data-pts]");
        if (b) setPoints(+b.dataset.pts);
      });
      var el = $("lgTrees");
      ["mouseover", "focusin"].forEach(function (ev) {
        el.addEventListener(ev, function (e) { showTip(e.target.closest("[data-lg]")); });
      });
      el.addEventListener("mouseleave", function () { showTip(null); });
      el.addEventListener("focusout", function (e) { if (!el.contains(e.relatedTarget)) showTip(null); });
      el.addEventListener("keydown", function (e) { if (e.key === "Escape") showTip(null); });
    }
  };
})();
