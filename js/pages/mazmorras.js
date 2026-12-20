/* Página «Mazmorras»: gráfico de rangos 1–60 con tu nivel marcado y botín para tu rama. */
(function () {
  "use strict";

  var WF = window.WF, C = WF.core, $ = C.$, esc = C.esc;
  var selected = location.hash ? location.hash.slice(1) : null;

  function renderChart() {
    var lvl = C.state.level, onlyNew = $("onlyNew").checked;
    var list = WF.dungeons.slice().sort(function (a, b) { return a.min - b.min || a.max - b.max; })
      .filter(function (d) { return !onlyNew || d.isNew; });
    var chart = $("chart");
    chart.style.setProperty("--pos", (lvl - 1) / (C.MAX - 1));
    chart.innerHTML = list.map(function (d) {
      var inR = lvl >= d.min && lvl <= d.max;
      var left = C.pct(d.min), width = Math.max(C.pct(d.max) - left, 1.2);
      var labelLeft = left + width > 82 ? "calc(" + left + "% - 3.4rem)" : "calc(" + (left + width) + "% + .45rem)";
      var label = d.name + ", niveles " + d.min + " a " + d.max + (d.isNew ? ", nueva en Forever" : "") + (d.side !== "ambas" ? ", solo " + WF.factions[d.side].name : "");
      return '<div role="listitem"><button type="button" class="drow' + (inR ? " in" : "") + (d.isNew ? " new" : "") + (C.dungeonVisible(d) ? "" : " other") +
        '" data-dng="' + d.id + '" aria-pressed="' + (selected === d.id) + '" aria-label="' + esc(label) + '">' +
        '<span class="dname">' + (d.side !== "ambas" ? '<span class="fac fac-' + d.side + '" aria-hidden="true">' + (d.side === "alianza" ? "A" : "H") + "</span>" : "") +
        esc(d.name) + (d.isNew ? '<span class="tag-new">nueva</span>' : "") + "</span>" +
        '<span class="track"><span class="bar" style="left:' + left + "%;width:" + width + '%"></span>' +
        '<span class="blabel" style="left:' + labelLeft + '">' + d.min + "–" + d.max + "</span></span></button></div>";
    }).join("");
    renderDetail();
  }

  function renderDetail() {
    var box = $("dngDetail");
    var d = WF.dungeons.filter(function (x) { return x.id === selected; })[0];
    if (!d) {
      var near = WF.dungeons.filter(function (x) { return C.dungeonVisible(x) && C.state.level >= x.min && C.state.level <= x.max; });
      box.innerHTML = '<h2 class="sub">Elige una mazmorra</h2><p class="map-help">Pulsa una fila para ver su rango, dónde está y el botín para tu rama.</p>' +
        (near.length ? '<p class="map-now">A tu nivel: <b>' + near.map(function (x) { return esc(x.name); }).join(", ") + "</b>.</p>" : "");
      return;
    }
    var loot = [];
    C.cls().gear.forEach(function (b) {
      C.gearFor(b.from).items.forEach(function (it) { if (it.src.indexOf(d.name) !== -1) loot.push(it); });
    });
    var side = d.side === "ambas" ? "Ambas facciones" : "Solo " + WF.factions[d.side].name;
    box.innerHTML =
      "<h2>" + esc(d.name) + (d.isNew ? '<span class="tag-new">nueva</span>' : "") + "</h2>" +
      '<p class="meta">' + esc(d.en) + ". Niveles " + d.min + "–" + d.max + ". " + esc(d.where) + ". " + side + ".</p>" +
      '<p class="meta">' + C.whLink({ es: d.name, en: d.en, own: d.isNew }, "Jefes, misiones y botín completo en Wowhead") + "</p>" +
      (d.isNew ? '<p class="meta">Mazmorra nueva de Forever: el rango de nivel es una estimación y el botín está por confirmar.</p>' : "") +
      '<p class="map-sub">Botín para ' + esc(C.cls().name + " de " + C.spec().name) + "</p>" +
      (loot.length
        ? '<ul class="items compact">' + loot.map(function (it) {
            return "<li><span>" + C.itemName(it) + "</span><span class=\"slot\">" + esc(it.s) + '</span><span class="note">' + esc(it.note) + "</span></li>";
          }).join("") + "</ul>"
        : '<p class="empty">Sin botín destacado registrado para tu rama en esta mazmorra.</p>');
  }

  C.onRender(function () {
    renderChart();
    $("raids").innerHTML = WF.raids.map(function (r) {
      return "<li>" + C.whName({ es: r.name, en: r.en, own: r.isNew }, "<b>" + esc(r.name) + "</b>") + " <span>" + esc(r.en) + ". " + esc(r.where) + ".</span>" + (r.isNew ? '<span class="tag-new">nueva</span>' : "") + "</li>";
    }).join("");
  });

  $("chart").addEventListener("click", function (e) {
    var b = e.target.closest("[data-dng]");
    if (!b) return;
    selected = selected === b.dataset.dng ? null : b.dataset.dng;
    try { history.replaceState(null, "", location.search + (selected ? "#" + selected : "")); } catch (err) { /* file:// */ }
    renderChart();
  });
  $("onlyNew").addEventListener("change", renderChart);
  C.onAnchor(function (kind, id) {
    if (id === "bandas") { C.spot($("raids")); return; }
    if (!WF.dungeons.some(function (d) { return d.id === id; })) return;
    selected = id;
    $("onlyNew").checked = false;
    renderChart();
    C.spot(C.byData("#chart [data-dng]", "dng", id));
  });

  C.start();
})();
