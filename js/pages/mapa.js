/* Página «Mapa»: mapa real de Azeroth con las zonas marcadas según tu nivel y el detalle de cada zona. */
(function () {
  "use strict";

  var WF = window.WF, C = WF.core, $ = C.$, esc = C.esc, M = WF.map;
  var selected = null;
  var view = "both";

  /* Etiquetas cortas para el mapa y lado de la etiqueta (l: a la izquierda del marcador). */
  var LABEL = {
    "Costa Oscura": ["Costa Oscura", "l"], "Monte Hyjal": ["Hyjal"], "Cuna del Invierno": ["Cuna del Invierno"],
    "Sierra Espolón": ["Espolón", "l"], "Marjal Revolcafango": ["Revolcafango"], "Las Mil Agujas": ["Mil Agujas"],
    "Cráter de Un'Goro": ["Un'Goro"], "Claros de Tirisfal": ["Tirisfal", "l"], "Tierras de la Peste del Oeste": ["Peste del Oeste"],
    "Tierras de la Peste del Este": ["Peste del Este"], "Bosque de Argénteos": ["Argénteos"], "Montañas de Alterac": ["Alterac"],
    "Laderas de Trabalomas": ["Trabalomas", "l"], "Tierras del Interior": ["Interior"], "Tierras Altas de Arathi": ["Arathi"],
    "Los Humedales": ["Humedales"], "Dun Morogh": ["Dun Morogh", "l"], "Tierras Inhóspitas": ["Inhóspitas"],
    "La Garganta de Fuego": ["Garganta", "l"], "Las Estepas Ardientes": ["Estepas"], "Bosque de Elwynn": ["Elwynn", "l"],
    "Montañas Crestagrana": ["Crestagrana"], "Pantano de las Penas": ["Penas"], "Páramos de Poniente": ["Poniente", "l"],
    "Bosque del Ocaso": ["Ocaso", "l"], "Paso de la Muerte": ["Paso"], "Las Tierras Devastadas": ["Devastadas"],
    "Vega de Tuercespina": ["Tuercespina"], "Desolace": ["Desolace", "l"], "Feralas": ["Feralas", "l"], "Silithus": ["Silithus", "l"],
    "Teldrassil": ["Teldrassil", "l"], "Vallefresno": ["Vallefresno"], "Los Baldíos": ["Baldíos"], "Mulgore": ["Mulgore", "l"]
  };

  function zoneByName(n) {
    return M.zones.filter(function (z) { return z.n === n; })[0] || M.unplaced.filter(function (z) { return z.n === n; })[0] || null;
  }
  function currentZones() { var seg = C.segmentFor(C.state.level); return seg ? seg.zones : []; }
  function status(z) {
    var l = C.state.level;
    if (currentZones().indexOf(z.n) !== -1) return "current";
    if (l >= z.min && l <= z.max) return "in";
    return l > z.max ? "low" : "high";
  }
  var statusText = { current: "zona recomendada ahora", in: "a tu nivel", low: "por debajo de tu nivel", high: "por encima de tu nivel" };

  /* Orden de visita: número del primer tramo de tu ruta que pasa por cada zona. */
  function routeOrder() {
    var order = {}, i = 0, last = null;
    for (var l = 1; l <= C.MAX; l++) {
      var seg = C.segmentFor(l);
      if (!seg || seg === last) continue;
      last = seg; i++;
      seg.zones.forEach(function (n) { if (!order[n]) order[n] = i; });
    }
    return order;
  }

  function panel(k, height) {
    var cont = M.continents[k], v = cont.view;
    var order = routeOrder(), cur = currentZones(), curOrder = order[cur[0]];
    var svg = '<figure class="map-panel"><svg class="map-svg" viewBox="' + v.join(" ") + '" style="height:' + height + "px;width:" + Math.round(height * v[2] / v[3]) + 'px"' +
      ' role="group" aria-label="Mapa de ' + esc(cont.name) + '">' +
      '<image href="' + M.worldImg + '" x="0" y="0" width="' + M.worldSize[0] + '" height="' + M.worldSize[1] + '" preserveAspectRatio="none"/>' +
      '<rect class="map-dim" x="' + v[0] + '" y="' + v[1] + '" width="' + v[2] + '" height="' + v[3] + '"/>';
    M.zones.filter(function (z) { return z.k === k; }).forEach(function (z) {
      var s = status(z), o = order[z.n], lab = LABEL[z.n] || [z.n], left = lab[1] === "l";
      var r = o ? 7 : 4.6;
      svg += '<g class="zone z-' + s + (selected === z.n ? " is-sel" : "") + (o ? " is-stop" : "") + '" data-zone="' + esc(z.n) + '" tabindex="0" role="button" aria-pressed="' + (selected === z.n) + '"' +
        ' aria-label="' + esc(z.n) + ", niveles " + z.min + " a " + z.max + ", " + statusText[s] + (o ? ", parada " + o + " de tu ruta" : "") + '">' +
        '<circle class="hit" cx="' + z.x + '" cy="' + z.y + '" r="13"/>' +
        (s === "current" ? '<circle class="halo" cx="' + z.x + '" cy="' + z.y + '" r="' + (r + 4) + '"/>' : "") +
        '<circle class="dot" cx="' + z.x + '" cy="' + z.y + '" r="' + r + '"/>' +
        (o ? '<text class="num' + (o === curOrder ? " now" : "") + '" x="' + z.x + '" y="' + (z.y + 2.6) + '" text-anchor="middle">' + o + "</text>" : "") +
        '<text class="lab" x="' + (z.x + (left ? -(r + 2.5) : r + 2.5)) + '" y="' + (z.y + 3.1) + '" text-anchor="' + (left ? "end" : "start") + '">' + esc(lab[0]) + "</text>" +
        "</g>";
    });
    return svg + "</svg><figcaption>" + esc(cont.name) + "</figcaption></figure>";
  }

  function renderMap() {
    var wrap = $("mapWrap");
    var focused = document.activeElement && document.activeElement.closest && document.activeElement.closest("#mapWrap .zone");
    var focusName = focused && focused.dataset.zone;
    wrap.innerHTML = view === "both" ? panel("k", 640) + panel("e", 640) : panel(view, 760);
    wrap.className = "map-wrap view-" + view;
    if (focusName) {
      var again = wrap.querySelector('.zone[data-zone="' + focusName.replace(/"/g, '\\"') + '"]');
      if (again) again.focus();
    }
    document.querySelectorAll("#mapViews [data-view]").forEach(function (b) {
      b.setAttribute("aria-checked", String(b.dataset.view === view));
    });
  }

  function dungeonsIn(n) {
    return WF.dungeons.filter(function (d) {
      var where = d.where.replace(" (estimado)", "");
      return where === n || M.dungeonZone[where] === n;
    });
  }

  function renderDetail() {
    var box = $("mapDetail");
    var z = selected && zoneByName(selected);
    if (!z) {
      z = zoneByName(currentZones()[0] || "");
      if (!z) { box.innerHTML = '<p class="map-help">Pulsa una zona del mapa para ver su rango de nivel y su mapa.</p>'; return; }
    }
    var s = status(z);
    var vs = C.segments().filter(function (x) { return x.zones.indexOf(z.n) !== -1; });
    var ds = dungeonsIn(z.n);
    var html = '<div class="md-head"><h2>' + esc(z.n) + "</h2>" +
      '<p class="map-range">Niveles ' + (z.min === z.max ? z.min : z.min + "–" + z.max) + ' <span class="z-tag z-' + s + '">' + statusText[s] + "</span></p>" +
      (selected ? "" : '<p class="md-hint">Tu zona actual. Pulsa otra en el mapa para verla.</p>') +
      '<p class="md-hint">' + C.whLink({ es: z.n, own: z.x === undefined }, "Misiones, PNJ y criaturas en Wowhead") + "</p></div>";
    if (z.area) {
      html += '<figure class="zone-img"><img src="' + M.zoneImg(z.area) + '" alt="Mapa de ' + esc(z.n) + '" loading="lazy" onerror="this.parentNode.classList.add(\'missing\')"><figcaption>Mapa de la zona en WoW Classic</figcaption></figure>';
    } else {
      html += '<p class="map-help">' + (z.x === undefined ? "Zona nueva de Forever: ubicación y mapa por confirmar." : "Zona sin mapa en WoW Classic.") + "</p>";
    }
    html += '<p class="map-sub">En tu ruta</p>';
    html += vs.length ? '<ul class="map-list">' + vs.map(function (x) {
      return '<li><button type="button" class="link-btn" data-go="' + x.from + '">Niveles ' + x.from + "–" + x.to + "</button>" +
        (x.zones.length > 1 ? "<span> con " + esc(x.zones.filter(function (y) { return y !== z.n; }).join(", ")) + "</span>" : "") + "</li>";
    }).join("") + "</ul>" : '<p class="map-help">Tu ruta no pasa por aquí.' + (s === "high" ? " Puedes venir a hacer misiones sueltas a partir de nivel " + z.min + "." : "") + "</p>";
    if (ds.length) {
      html += '<p class="map-sub">Mazmorras</p><ul class="map-list">' + ds.map(function (d) {
        return '<li><a href="mazmorras.html' + C.query() + "#" + d.id + '">' + esc(d.name) + '</a> <span class="rng">' + d.min + "–" + d.max + "</span>" + (d.isNew ? '<span class="tag-new">nueva</span>' : "") + "</li>";
      }).join("") + "</ul>";
    }
    box.innerHTML = html;
  }

  function renderUnplaced() {
    $("mapNew").innerHTML = M.unplaced.map(function (z) {
      return '<li><button type="button" class="new-zone z-' + status(z) + '" data-zone="' + esc(z.n) + '" aria-pressed="' + (selected === z.n) + '">' +
        esc(z.n) + ' <span class="rng">' + z.min + "+</span></button></li>";
    }).join("");
  }

  function render() { renderMap(); renderDetail(); renderUnplaced(); }
  function pick(n) { selected = selected === n ? null : n; render(); }

  $("mapWrap").addEventListener("click", function (e) { var g = e.target.closest(".zone"); if (g) pick(g.dataset.zone); });
  $("mapWrap").addEventListener("keydown", function (e) {
    var g = e.target.closest(".zone");
    if (g && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); pick(g.dataset.zone); }
  });
  $("mapNew").addEventListener("click", function (e) { var b = e.target.closest("[data-zone]"); if (b) pick(b.dataset.zone); });
  $("mapDetail").addEventListener("click", function (e) {
    var b = e.target.closest("[data-go]");
    if (b) C.setLevel(parseInt(b.dataset.go, 10));
  });
  $("mapViews").addEventListener("click", function (e) {
    var b = e.target.closest("[data-view]");
    if (b) { view = b.dataset.view; renderMap(); }
  });

  C.onAnchor(function (kind, n) {
    if (kind !== "zona" || !zoneByName(n)) return;
    selected = n;
    render();
  });
  C.onRender(render);
  C.start();
})();
