/* Página «Clase y ramas»: las tres ramas, consejos por nivel, hitos, cambios de Forever y preguntas. */
(function () {
  "use strict";

  var WF = window.WF, C = WF.core, $ = C.$, esc = C.esc;

  C.onRender(function (s) {
    var c = C.cls(), sp = C.spec();
    $("className").textContent = c.name;
    $("tipsSpec").textContent = sp.name;

    $("specCards").innerHTML = Object.keys(c.specs).map(function (k) {
      var x = c.specs[k];
      var split = [0, 0, 0];
      var trees = WF.talentTrees[s.cls];
      x.talents.forEach(function (t) {
        trees.forEach(function (tr, i) { if (tr.name === t[4]) split[i] += t[1] - t[0] + 1; });
      });
      return '<button type="button" class="spec-card" data-spec="' + k + '" aria-pressed="' + (k === s.spec) + '">' +
        '<span class="sc-head">' + C.icon(C.specIcon(k), "ico lg") + "<span><b>" + esc(x.name) + "</b><small>" + esc(x.summary) + "</small></span></span>" +
        '<span class="sc-split">' + split.join(" / ") + "</span>" +
        '<span class="sc-text">' + esc(x.intro.split(". ")[0]) + ".</span></button>";
    }).join("");

    var tips = C.inRange(sp.tips.map(function (t) { return { from: t.from, to: t.to, list: t.list }; }), s.level);
    var route = C.inRange(sp.route, s.level);
    $("tips").innerHTML = tips.list.concat(route ? [route.text] : []).map(function (t) { return "<li>" + esc(t) + "</li>"; }).join("");

    $("msList").innerHTML = c.milestones.map(function (m) {
      return '<li class="' + (s.level >= m.lvl ? "reached" : "") + '"><span class="lv">' + m.lvl + "</span><div><b>" + esc(m.t) + "</b><span>" + esc(m.d) + "</span></div></li>";
    }).join("");
    $("changes").innerHTML = c.changes.map(function (x) { return "<dt>" + esc(x.t) + "</dt><dd>" + esc(x.d) + "</dd>"; }).join("");
    $("faq").innerHTML = c.faq.map(function (f) {
      return "<details><summary>" + esc(f.q) + "</summary><p>" + esc(f.a) + "</p></details>";
    }).join("");
  });

  $("specCards").addEventListener("click", function (e) {
    var b = e.target.closest("[data-spec]");
    if (b) C.setSpec(b.dataset.spec);
  });

  C.start();
})();
