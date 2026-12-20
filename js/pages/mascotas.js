/* Página «Mascotas» (Cazador): mascota para tu nivel, mejores mascotas, familias y dónde domesticar cada habilidad. */
(function () {
  "use strict";

  var WF = window.WF, C = WF.core, $ = C.$, esc = C.esc, P = WF.pets;
  var filter = "todas";
  var selected = 1;          // rango del top seleccionado
  var ability = "Mordedura";
  var side = null;           // facción mostrada en la tabla de doma (null: la tuya)

  var USES = { leveo: "Leveo", mazmorras: "Mazmorras", jcj: "JcJ", area: "Tanqueo en área" };
  var FAM_ICON = {};
  P.families.forEach(function (f) { FAM_ICON[f.n] = f.i; });
  var ZONE_AREA = {};
  WF.map.zones.forEach(function (z) { if (z.area) ZONE_AREA[z.n] = z.area; });

  function pet(rank) { return P.top.filter(function (p) { return p.rank === rank; })[0]; }
  function lvlNum(p) { return typeof p.lvl === "number" ? p.lvl : parseInt(p.lvl, 10); }

  /* Recomendación según nivel, rama y facción. */
  function recommend() {
    var s = C.state, l = s.level, out = [];
    if (l < 10) {
      return '<p><b>Aún sin mascota.</b> A nivel 10 haz la misión de clase para aprender Domesticar bestia. Mientras, Disparo Arcano de apertura y Golpe de raptor cuando te alcancen.</p>';
    }
    var best = l >= 58 ? pet(0) : l >= 37 ? pet(1) : pet(2);
    out.push('<div class="now-pet">' + C.icon(FAM_ICON[best.fam], "ico lg") + "<div><p><b>" + esc(best.n) + "</b> (" + esc(best.fam) + ", nivel " + best.lvl + ")</p>" +
      '<p class="muted">' + esc(best.zone) + ". " + esc(best.when) + "</p></div>" +
      '<button type="button" class="link-btn" data-pet="' + best.rank + '">Ver ficha</button></div>');
    if (best.rank === 2 && s.faction === "alianza") out.push('<p class="muted">El Rastrillo está en zona de la Horda. Si no quieres arriesgarte, un jabalí (Embestir) del 10 al 30 también sube bien.</p>');
    if (best.rank === 2 && s.faction === "horda") out.push('<p class="muted">Mulgore es zona de la Horda: con tu ' + esc(WF.races[s.race].name) + " lo tienes a mano.</p>");
    if (l < 37) out.push('<p class="muted">A nivel 37 cambia a Diente partido (Tierras Inhóspitas): ataca aún más rápido.</p>');
    if (s.spec !== "bm") out.push('<p class="muted">Con ' + esc(C.spec().name) + ', tu mascota sobre todo aguanta golpes: un oso con Flagelo (Melenaniebla, nivel 13) o un carroñero con Chirrido desmoralizador te dan más margen.</p>');
    return out.join("");
  }

  function renderTop() {
    var list = P.top.filter(function (p) { return filter === "todas" || p.uses.indexOf(filter) !== -1; });
    $("petFilters").innerHTML = [["todas", "Todas"]].concat(Object.keys(USES).map(function (k) { return [k, USES[k]]; })).map(function (o) {
      return '<button type="button" role="radio" data-f="' + o[0] + '" aria-checked="' + (filter === o[0]) + '">' + o[1] + "</button>";
    }).join("");
    $("petTop").innerHTML = list.length ? list.map(function (p) {
      var reach = C.state.level >= lvlNum(p);
      return '<button type="button" class="pet-card" data-pet="' + p.rank + '" aria-pressed="' + (selected === p.rank) + '">' +
        '<span class="pc-rank">#' + p.rank + "</span>" + C.icon(FAM_ICON[p.fam], "ico lg") +
        '<span class="pc-body"><b>' + esc(p.n) + "</b><small>" + esc(p.fam) + ", nivel " + p.lvl + ". " + esc(p.kind) + (p.forever ? ". Solo en Forever" : "") + "</small>" +
        '<span class="pc-speed"><span class="bar"><i style="width:' + Math.round(100 / p.speed) + '%"></i></span>' + p.speed.toFixed(1).replace(".", ",") + " s</span>" +
        '<span class="pc-uses">' + p.uses.map(function (u) { return '<em>' + USES[u] + "</em>"; }).join("") + "</span></span>" +
        (reach ? "" : '<span class="pc-lock">Nivel ' + lvlNum(p) + "</span>") + "</button>";
    }).join("") : '<p class="empty">Ninguna mascota del top para ese uso.</p>';
    renderDetail();
  }

  function renderDetail() {
    var p = pet(selected);
    if (!p) { $("petDetail").innerHTML = ""; return; }
    var map = "";
    if (p.area) {
      map = '<figure class="pet-map"><div class="pm-wrap"><img src="' + WF.map.zoneImg(p.area) + '" alt="Mapa de ' + esc(p.zone) + '">' +
        p.coords.map(function (c, i) {
          return '<span class="pm-dot" style="left:' + c[1] + "%;top:" + c[2] + '%" title="' + esc((c[0] ? c[0] + ": " : "") + c[1] + ", " + c[2]) + '">' + (i + 1) + "</span>";
        }).join("") + "</div><figcaption>Puntos de aparición en " + esc(p.zone) + "</figcaption></figure>";
    }
    var perMin = Math.round(60 / p.speed);
    $("petDetail").innerHTML =
      '<div class="pd-head">' + C.icon(FAM_ICON[p.fam], "ico lg") + "<div><h3>#" + p.rank + " " + esc(p.n) + "</h3>" +
      '<p class="muted">' + esc(p.fam) + ", nivel " + p.lvl + ". " + esc(p.kind) + (p.forever ? ". Solo en Forever" : "") + "</p></div>" +
      '<div class="pd-links"><code class="pd-macro" title="Macro para buscarlo">/tar ' + esc(p.n) + "</code>" + C.whLink({ es: p.n, list: "npcs" }) + "</div></div>" +
      '<div class="pd-grid"><div>' +
        '<dl class="pd-facts">' +
          "<dt>Dónde</dt><dd>" + esc(p.zone) + ". " + esc(p.where) + "</dd>" +
          (p.coords.length ? "<dt>Coordenadas</dt><dd>" + p.coords.map(function (c, i) { return "<span>" + (i + 1) + ". " + (c[0] ? esc(c[0]) + " " : "") + c[1] + ", " + c[2] + "</span>"; }).join("") + "</dd>" : "") +
          "<dt>Reaparición</dt><dd>" + esc(p.respawn) + "</dd>" +
          "<dt>Velocidad de ataque</dt><dd><b>" + p.speed.toFixed(1).replace(".", ",") + " s</b>: " + perMin + " golpes por minuto (una mascota de 2,0 s da 30).</dd>" +
          "<dt>Dieta</dt><dd>" + esc(p.diet) + "</dd>" +
          "<dt>Te enseña al domesticarla</dt><dd>" + (p.teaches.length ? p.teaches.map(esc).join(", ") : "Nada nuevo: se lo enseñas tú.") + "</dd>" +
          "<dt>Enséñale</dt><dd>" + p.teach.map(function (t) { return '<button type="button" class="chip-ab" data-ab="' + esc(t) + '">' + esc(t) + "</button>"; }).join("") + "</dd>" +
        "</dl>" +
        '<p class="pd-why"><b>Por qué es buena:</b> ' + esc(p.why) + "</p>" +
        '<p class="pd-why"><b>Cuándo usarla:</b> ' + esc(p.when) + "</p>" +
      "</div>" + map + "</div>";
  }

  function renderFamilies() {
    $("petFam").innerHTML = P.families.map(function (f) {
      return '<div class="fam-card" data-fam="' + esc(f.n) + '">' + C.icon(f.i, "ico lg") + '<div><p class="fam-n">' + esc(f.n) + (f.fv ? '<span class="tag-new">' + esc(f.fv) + "</span>" : "") + "</p>" +
        '<p><button type="button" class="chip-ab" data-ab="' + esc(f.ab) + '">' + esc(f.ab) + "</button> solo " + esc(f.n.toLowerCase()) + "</p>" +
        '<p class="muted">' + esc(f.d) + '</p><p class="fam-diet">Come: ' + esc(f.diet.toLowerCase()) + "</p></div></div>";
    }).join("");
  }

  function renderAbilities() {
    var mine = side || C.state.faction;
    $("abList").innerHTML =
      '<p class="ab-group">Comunes</p>' + P.abilities.filter(function (a) { return a.common; }).map(btn).join("") +
      '<p class="ab-group">Propias de cada familia</p>' + P.abilities.filter(function (a) { return !a.common; }).map(btn).join("") +
      '<p class="ab-group">Del instructor de mascotas, sin domesticar nada</p><p class="muted ab-trainer">' + P.trainer.map(esc).join(", ") + "</p>";
    function btn(a) {
      return '<button type="button" class="ab-btn" data-ab="' + esc(a.n) + '" aria-pressed="' + (a.n === ability) + '">' +
        (a.fam ? C.icon(FAM_ICON[a.fam], "ico xs") : "") + esc(a.n) + '<span class="rng">' + a.ranks + "</span></button>";
    }
    var a = P.abilities.filter(function (x) { return x.n === ability; })[0];
    if (!a) return;
    var fam = P.families.filter(function (f) { return f.ab === a.n; })[0];
    var desc = a.d || (fam ? fam.d : "");
    var rows = a.t.map(function (r) {
      var beast = mine === "horda" ? (r[4] || r[3]) : r[3];
      if (!beast) return "<tr><td>Rango " + r[0] + '</td><td colspan="3" class="muted">Aún no se sabe qué bestia lo enseña.</td></tr>';
      var maxTag = r[0] === a.ranks ? ' <span class="tag-new">máximo</span>' : "";
      var zoneLink = ZONE_AREA[beast[2]] ? '<a href="mapa.html' + C.query() + '">' + esc(beast[2]) + "</a>" : esc(beast[2]);
      return "<tr><td>Rango " + r[0] + maxTag + "</td><td>Mascota nv. " + r[1] + "<br><span class=\"muted\">" + r[2] + " PI</span></td>" +
        "<td><b>" + esc(beast[0]) + '</b><br><span class="muted">Nivel ' + esc(beast[1]) + "</span></td><td>" + zoneLink + "</td></tr>";
    }).join("");
    $("abDetail").innerHTML =
      '<div class="ab-head"><div><h3>' + esc(a.n) + "</h3>" +
      '<p class="muted">' + (a.common ? "Común, " + esc(a.who) : "Solo " + esc(a.fam.toLowerCase())) + ". " + a.ranks + (a.ranks === 1 ? " rango" : " rangos") + ".</p></div>" +
      '<div class="seg" role="radiogroup" aria-label="Facción"><button type="button" role="radio" data-side="alianza" aria-checked="' + (mine === "alianza") + '">Alianza</button>' +
      '<button type="button" role="radio" data-side="horda" aria-checked="' + (mine === "horda") + '">Horda</button></div></div>' +
      '<p class="ab-desc">' + esc(desc) + "</p>" +
      '<table class="ab-table"><thead><tr><th>Rango</th><th>Necesita</th><th>Bestia que lo enseña</th><th>Zona</th></tr></thead><tbody>' + rows + "</tbody></table>" +
      '<p class="fine">Las bestias de más nivel enseñan rangos más altos. PI: puntos de instrucción de tu mascota.</p>';
  }

  var firstRender = true;

  function render(s) {
    if (firstRender) { firstRender = false; selected = s.level >= 58 ? 0 : s.level >= 37 ? 1 : s.level >= 10 ? 2 : 1; }
    var isHunter = s.cls === "cazador";
    $("petNotice").hidden = isHunter;
    $("petBody").hidden = !isHunter;
    if (!isHunter) {
      $("petNoticeText").textContent = "Las mascotas son cosa del Cazador. Tu personaje actual es " + C.cls().name + ".";
      return;
    }
    $("petStats").innerHTML = P.stats.map(function (x) { return '<div class="stat"><b>' + esc(x[0]) + "</b><span>" + esc(x[1]) + "</span></div>"; }).join("");
    $("petNow").innerHTML = '<h2 class="sub">Para tu nivel (' + s.level + ")</h2>" + recommend();
    renderTop();
    renderFamilies();
    renderAbilities();
    $("petSteps").innerHTML = P.steps.map(function (x) { return "<li><b>" + esc(x[0]) + "</b><span>" + esc(x[1]) + "</span></li>"; }).join("");
    $("petFaq").innerHTML = P.faq.map(function (f) { return "<details><summary>" + esc(f.q) + "</summary><p>" + esc(f.a) + "</p></details>"; }).join("");
  }

  function openAbility(n) {
    ability = n;
    renderAbilities();
    $("abSection").scrollIntoView({ block: "start" });
  }

  document.addEventListener("click", function (e) {
    var t = e.target.closest("[data-pet]");
    if (t) { selected = +t.dataset.pet; renderTop(); if (t.classList.contains("link-btn")) $("petDetail").scrollIntoView({ block: "start" }); return; }
    t = e.target.closest("#petFilters [data-f]");
    if (t) { filter = t.dataset.f; renderTop(); return; }
    t = e.target.closest(".chip-ab");
    if (t) { openAbility(t.dataset.ab); return; }
    t = e.target.closest(".ab-btn");
    if (t) { ability = t.dataset.ab; renderAbilities(); return; }
    t = e.target.closest("[data-side]");
    if (t) { side = t.dataset.side; renderAbilities(); return; }
    t = e.target.closest("[data-to-hunter]");
    if (t) { var b = document.querySelector('#cbClass [data-cls="cazador"]'); if (b) b.click(); }
  });

  C.onAnchor(function (kind, n) {
    if (kind === "familia") C.spot(C.byData("#petFam [data-fam]", "fam", n));
  });
  C.onRender(render);
  C.start();
})();
