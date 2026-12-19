/* Rangos entrenables: el rango más alto de cada habilidad a tu nivel, agrupado por nivel. */
(function () {
  "use strict";

  var WF = window.WF;
  var filter = "clase";
  var state = null;

  var BADGES = {
    nueva: { label: "Nueva", note: "no existía en Classic" },
    entrenable: { label: "Ahora entrenable", note: "antes era un talento" },
    mascota: { label: "Mascota", note: "la enseña el entrenador de mascotas" }
  };

  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function $(id) { return document.getElementById(id); }

  /* Convierte la tabla de hechizos por nivel en { nombre base: rango más alto a tu nivel }. */
  function classRanks(lvl) {
    var spells = WF.classes[state.cls].spells, out = {};
    Object.keys(spells).map(Number).sort(function (a, b) { return a - b; }).forEach(function (l) {
      (WF.core.spellsAt(l) || []).forEach(function (s) {
        var m = s[0].match(/^(.*?)\s*\(([^)]*)\)\s*$/);
        var base = m ? m[1] : s[0], note = m ? m[2] : "", rank = 1;
        var rm = note.match(/^rango (\d+)$/);
        if (rm) rank = +rm[1];
        var e = out[base] || (out[base] = { name: base, badges: {}, prio: s[1], rank: 0, lvl: 0, note: "" });
        if (/nuevo en Forever/.test(note)) e.badges.nueva = true;
        if (/base en Forever/.test(note)) e.badges.entrenable = true;
        if (!rm && note && !/Forever/.test(note)) e.note = note;
        if (l <= lvl && rank >= e.rank) { e.rank = rank; e.lvl = l; e.prio = s[1]; }
      });
    });
    return Object.keys(out).map(function (k) { return out[k]; }).filter(function (e) { return e.lvl > 0; });
  }

  function petRanks(lvl) {
    var list = WF.classes[state.cls].petSkills || [];
    return list.map(function (p) {
      var i = -1;
      p[1].forEach(function (l, j) { if (l <= lvl) i = j; });
      return i < 0 ? null : { name: p[0], rank: i + 1, lvl: p[1][i], badges: { mascota: true }, prio: "", note: "" };
    }).filter(Boolean);
  }

  function render() {
    var lvl = state.level;
    var cl = classRanks(lvl), pet = petRanks(lvl);
    var news = cl.filter(function (e) { return e.badges.nueva || e.badges.entrenable; });
    var hasPet = !!(WF.classes[state.cls].petSkills);
    var opts = [["clase", WF.classes[state.cls].name, cl.length]];
    if (hasPet) opts.push(["mascota", "Mascota", pet.length]);
    if (hasPet) opts.push(["todas", "Todas", cl.length + pet.length]);
    /* Solo el Cazador y el Paladín marcan qué habilidades son nuevas en Forever. */
    if (news.length) opts.push(["forever", "Novedades de Forever", news.length]);
    if (!news.length && filter === "forever") filter = "clase";
    if (!hasPet && (filter === "mascota" || filter === "todas")) filter = "clase";

    $("rankFilters").hidden = opts.length < 2;
    $("rankFilters").innerHTML = opts.map(function (o) {
      return '<button type="button" role="radio" data-f="' + o[0] + '" aria-checked="' + (filter === o[0]) + '">' + esc(o[1]) + " <span>" + o[2] + "</span></button>";
    }).join("");
    $("rankLead").textContent = "El rango más alto de cada habilidad que puedes entrenar a nivel " + lvl + ", ordenado por el nivel al que se aprende. " + (WF.classes[state.cls].spellsFromTrainer
      ? "Niveles del instructor de Forever según method.gg."
      : "Niveles de entrenamiento según Classic, con los cambios conocidos de Forever.");
    $("rankLegend").innerHTML = Object.keys(BADGES).filter(function (b) { return b !== "mascota" || hasPet; }).map(function (b) {
      return '<li><span class="badge b-' + b + '">' + BADGES[b].label + "</span> " + BADGES[b].note + "</li>";
    }).join("");

    var list = filter === "clase" ? cl : filter === "mascota" ? pet : filter === "forever" ? news : cl.concat(pet);
    var groups = {};
    list.forEach(function (e) { (groups[e.lvl] = groups[e.lvl] || []).push(e); });
    var prioName = { clave: "clave", util: "útil", opcional: "opcional" };
    var levels = Object.keys(groups).map(Number).sort(function (a, b) { return a - b; });
    $("rankList").innerHTML = levels.length ? levels.map(function (l) {
      return '<div class="rank-row"><span class="rank-lvl"><small>Nivel</small>' + l + '</span><ul class="rank-items">' +
        groups[l].map(function (e) {
          var badges = Object.keys(e.badges).map(function (b) { return '<span class="badge b-' + b + '">' + BADGES[b].label + "</span>"; }).join("");
          return '<li><span class="ri-name">' + esc(e.name) + "</span>" +
            (e.rank > 1 ? '<span class="ri-rank">Rango ' + e.rank + "</span>" : "") +
            (e.note ? '<span class="ri-rank">' + esc(e.note) + "</span>" : "") +
            badges + (e.prio ? '<span class="prio prio-' + e.prio + '">' + prioName[e.prio] + "</span>" : "") + "</li>";
        }).join("") + "</ul></div>";
    }).join("") : '<p class="empty">Nada que mostrar con este filtro a nivel ' + lvl + ".</p>";
  }

  WF.Trainer = {
    init: function () {
      $("rankFilters").addEventListener("click", function (e) {
        var b = e.target.closest("[data-f]");
        if (!b) return;
        filter = b.dataset.f;
        render();
      });
      WF.core.onRender(function (s) { state = s; render(); });
    }
  };
})();
