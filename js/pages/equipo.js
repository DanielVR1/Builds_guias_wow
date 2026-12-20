/* Página «Equipo y farmeo»: objetos del tramo para tu rama y facción, estadísticas y farmeo. */
(function () {
  "use strict";

  var WF = window.WF, C = WF.core, $ = C.$, esc = C.esc;

  function itemHtml(it) {
    return '<li data-item="' + esc(it.n) + '">' +
      "<span>" + C.itemName(it) + (it.en ? '<span class="ien">' + esc(it.en) + "</span>" : "") + "</span>" +
      '<span class="slot">' + esc(it.s) + "</span>" +
      '<span class="src">Dónde: <b>' + esc(it.src) + "</b></span>" +
      '<span class="note">' + esc(it.note) + "</span></li>";
  }

  C.onRender(function (s) {
    var g = C.gearFor(s.level);
    $("gearRange").textContent = g.from + "–" + g.to;
    $("gearFor").textContent = "Para " + C.cls().name + " de " + C.spec().name + ", " + WF.factions[s.faction].name + ".";
    $("items").innerHTML = g.items.map(itemHtml).join("") || '<li class="empty">Sin objetos destacados para tu rama en este tramo.</li>';

    $("gearAll").innerHTML = C.cls().gear.map(function (b) {
      var gb = C.gearFor(b.from);
      var cur = gb.from === g.from;
      return '<details class="gear-step"' + (cur ? " open" : "") + "><summary>Niveles " + b.from + "–" + b.to + (cur ? " (tu tramo)" : "") +
        '</summary><ul class="items compact">' + gb.items.map(itemHtml).join("") + "</ul></details>";
    }).join("");

    $("stats").innerHTML = C.spec().stats.map(function (x) {
      return "<li><div><b>" + esc(x.stat) + "</b><span>" + esc(x.note) + "</span></div></li>";
    }).join("");

    var f = WF.farming.filter(function (x) { return s.level >= x.from && s.level <= x.to; })[0] || WF.farming[0];
    $("farm").innerHTML = f.spots.map(function (x) {
      return "<li><b>" + esc(x.what) + "</b><span>" + esc(x.where) + ". " + esc(x.why) + "</span></li>";
    }).join("");
  });

  C.onAnchor(function (kind, n) {
    if (kind !== "objeto") return;
    var li = C.byData("#gearAll [data-item]", "item", n);
    if (!li) { C.toast("Ese objeto no es para tu rama o tu facción."); return; }
    li.closest("details").open = true;
    C.spot(li);
  });
  C.start();
})();
