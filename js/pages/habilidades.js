/* Página «Habilidades»: qué comprar al instructor en cada nivel, con icono, coste y lo que hace. */
(function () {
  "use strict";

  var WF = window.WF, C = WF.core, $ = C.$, esc = C.esc;
  var PRIO = { clave: "clave", util: "útil", opcional: "opcional" };
  var PRIO_RANK = { clave: 0, util: 1, opcional: 2 };
  var BADGES = {
    talento: { label: "Talento", note: "solo si tienes el talento" },
    fuera: { label: "Fuera de tu reparto", note: "talento que tu rama no coge" },
    libro: { label: "Libro", note: "se aprende con un objeto, no en el instructor" },
    mision: { label: "Misión", note: "la da una misión de clase" },
    nueva: { label: "Forever", note: "no existía en Classic" }
  };

  /* all: false enseña solo las mejores para tu rama (prioridad clave); true, todas. */
  var opts = C.store.get("wf:skills:opts", { range: "pend", all: false, offBuild: false });

  /* "1g10s" → 11000 monedas de cobre. */
  function copper(s) {
    var m = String(s || "").match(/(\d+)\s*g/), n = m ? +m[1] * 10000 : 0;
    m = String(s || "").match(/(\d+)\s*s/); if (m) n += +m[1] * 100;
    m = String(s || "").match(/(\d+)\s*c/); if (m) n += +m[1];
    return n;
  }
  function money(n) {
    if (!n) return '<span class="money free">Gratis</span>';
    var g = Math.floor(n / 10000), s = Math.floor(n % 10000 / 100), c = n % 100, out = [];
    if (g) out.push(g + '<i class="coin c-g" aria-label="oro"></i>');
    if (s) out.push(s + '<i class="coin c-s" aria-label="plata"></i>');
    if (c) out.push(c + '<i class="coin c-c" aria-label="cobre"></i>');
    return '<span class="money">' + out.join(" ") + "</span>";
  }

  function boughtKey() { return "wf:bought:" + C.state.cls; }
  function bought() { return C.store.get(boughtKey(), []); }

  /* Talentos del árbol por nombre, y nivel al que tu reparto coge cada uno. */
  function talentInfo() {
    var byName = {}, inBuild = {};
    WF.talentTrees[C.state.cls].forEach(function (tr) {
      tr.talents.forEach(function (t) { byName[t.n] = t; });
    });
    C.spec().talents.forEach(function (row) {
      if (!(row[2] in inBuild) || row[0] < inBuild[row[2]]) inBuild[row[2]] = row[0];
    });
    return { byName: byName, inBuild: inBuild };
  }

  /* Todas las filas del instructor ya resueltas para tu clase, rama y facción. */
  function rows() {
    var data = WF.trainer[C.state.cls], s = C.state, tal = talentInfo(), have = bought();
    return data.train.filter(function (r) {
      var race = data.info[r[1]].race;
      if (race && race.indexOf(s.race) === -1) return false;
      return !r[4] || (r[4] !== "a" && r[4] !== "h") || (r[4] === "a") === (s.faction === "alianza");
    }).map(function (r) {
      var inf = data.info[r[1]], flag = r[4] || "", badges = [];
      var prio = C.prioOf(inf, r[0]);
      var desc = inf.d || "", offBuild = false, talLvl = null;
      if (inf.tal) {
        var t = tal.byName[inf.tal];
        if (!desc && t) desc = t.d;
        talLvl = tal.inBuild[inf.tal];
        offBuild = talLvl === undefined;
        badges.push(offBuild ? "fuera" : "talento");
      }
      if (flag === "l") badges.push("libro");
      if (flag === "m") badges.push("mision");
      if (inf.fv && r[2] === 1) badges.push("nueva");
      var id = r[1] + ":" + r[2];
      return {
        /* Los rangos de un talento no se pueden comprar hasta que tu reparto lo coge. */
        id: id, key: r[1], lvl: Math.max(r[0], talLvl || 0), rank: r[2], cost: copper(r[3]), costText: r[3], flag: flag,
        name: inf.n, en: inf.en, icon: inf.i, prio: prio, desc: desc, badges: badges,
        offBuild: offBuild, talLvl: talLvl, bought: have.indexOf(id) !== -1,
        /* Cuenta en el oro a gastar: se compra en el instructor y la llevas. */
        buyable: !offBuild && flag !== "l" && flag !== "x" && r[3] !== ""
      };
    });
  }

  function visible(r) {
    if (r.offBuild) return !!(opts.all && opts.offBuild);
    return !!opts.all || r.prio === "clave";
  }

  /* Habilidad a la que lleva un enlace directo: sale en la lista aunque los filtros la escondan. */
  var linked = null;
  function listed(r) { return visible(r) || r.key === linked; }

  function sum(list) { return list.reduce(function (a, r) { return a + (r.buyable ? r.cost : 0); }, 0); }

  function renderStats(all) {
    var lvl = C.state.level;
    var shown = all.filter(visible);
    var now = shown.filter(function (r) { return r.lvl === lvl; });
    var pending = shown.filter(function (r) { return r.lvl <= lvl && !r.bought && r.buyable; });
    var spent = all.filter(function (r) { return r.bought && !r.offBuild; });
    var total = shown.filter(function (r) { return r.buyable; });
    var next = null;
    shown.forEach(function (r) { if (r.lvl > lvl && (next === null || r.lvl < next)) next = r.lvl; });
    $("skStats").innerHTML =
      '<div class="stat"><b>' + now.length + "</b><span>A tu nivel (" + lvl + ")</span>" + money(sum(now)) + "</div>" +
      '<div class="stat' + (pending.length ? " stat-warn" : "") + '"><b>' + pending.length + "</b><span>Pendientes hasta tu nivel</span>" + money(sum(pending)) + "</div>" +
      '<div class="stat"><b>' + spent.length + "</b><span>Compradas</span>" + (spent.length ? money(sum(spent)) : '<span class="money free">Nada aún</span>') + "</div>" +
      '<div class="stat"><b>' + total.length + "</b><span>" + (opts.all ? "Del 1 al 60, todas" : "Del 1 al 60, las mejores") + "</span>" + money(sum(total)) + "</div>";
    var atNext = shown.filter(function (r) { return r.lvl === next; });
    $("skNext").innerHTML = next
      ? "Próxima visita al instructor: <b>nivel " + next + "</b>, " + atNext.length + (atNext.length === 1 ? " habilidad" : " habilidades") + " por " + money(sum(atNext)) + "."
      : opts.all ? "No te queda nada por aprender." : "No te queda ninguna de las mejores por aprender.";
  }

  var CHECK_SVG = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';

  function card(r) {
    var meta = [];
    if (r.rank > 1) meta.push("Rango " + r.rank);
    if (r.talLvl !== null && r.talLvl !== undefined) meta.push("tu reparto lo coge a nivel " + r.talLvl);
    var cost = r.flag === "l" ? '<span class="money free">Libro</span>'
      : r.flag === "m" && !r.cost ? '<span class="money free">Misión</span>'
      : r.flag === "x" ? '<span class="money free">Sin precio</span>'
      : r.flag === "t" && !r.cost ? '<span class="money free">Con el talento</span>'
      : money(r.cost);
    var cid = "sk-" + r.id.replace(":", "-");
    var label = esc(r.name) + (r.rank > 1 ? ", rango " + r.rank : "");
    return '<li class="sk' + (r.bought ? " is-bought" : "") + (r.offBuild ? " is-off" : "") + '" data-card="' + r.id + '">' +
      '<label class="sk-check" for="' + cid + '" title="' + (r.bought ? "Comprada. Pulsa para desmarcar" : "Marcar como comprada") + '">' +
        '<input type="checkbox" class="sr" id="' + cid + '" data-id="' + r.id + '"' + (r.bought ? " checked" : "") + ">" +
        '<span class="sk-box">' + CHECK_SVG + "</span>" +
        '<span class="sk-state">' + (r.bought ? "Comprada" : "Comprar") + '</span><span class="sr"> ' + label + "</span>" +
      "</label>" +
      '<span class="sk-ico">' + C.icon(r.icon, "ico sk-img", "") + (r.rank > 1 ? '<span class="sk-rank">' + r.rank + "</span>" : "") +
        '<span class="sk-done" aria-hidden="true">' + CHECK_SVG + "</span></span>" +
      '<div class="sk-body">' +
        '<p class="sk-name">' + C.whName({ es: r.name, en: r.en, own: r.badges.indexOf("nueva") !== -1 }, esc(r.name)).replace("<a ", '<a title="' + esc(r.en) + ' en Wowhead" ') +
          r.badges.map(function (b) { return '<span class="badge b-' + b + '">' + BADGES[b].label + "</span>"; }).join("") + "</p>" +
        (meta.length ? '<p class="sk-meta">' + esc(meta.join(" · ")) + "</p>" : "") +
        (r.desc ? '<p class="sk-desc">' + esc(r.desc) + "</p>" : "") +
      "</div>" +
      '<div class="sk-side">' + cost + (opts.all ? '<span class="prio prio-' + r.prio + '">' + PRIO[r.prio] + "</span>" : "") + "</div>" +
    "</li>";
  }

  var nextLvl = null;

  function groupsOf(all) {
    var groups = {};
    all.filter(listed).forEach(function (r) { (groups[r.lvl] = groups[r.lvl] || []).push(r); });
    Object.keys(groups).forEach(function (l) {
      groups[l].sort(function (a, b) {
        return (a.offBuild - b.offBuild) || (PRIO_RANK[a.prio] - PRIO_RANK[b.prio]) || a.name.localeCompare(b.name, "es");
      });
    });
    return groups;
  }

  /* Cabecera de un nivel: etiqueta, progreso de compra y lo que falta por pagar. */
  function levelHead(l, list) {
    var lvl = C.state.level, data = WF.trainer[C.state.cls];
    var mine = list.filter(function (r) { return !r.offBuild; });
    var got = mine.filter(function (r) { return r.bought; }).length;
    var left = mine.filter(function (r) { return !r.bought && r.buyable; });
    var done = mine.length > 0 && got === mine.length;
    var tag = l === lvl ? '<span class="sk-tag now">Tu nivel</span>'
      : l === nextLvl ? '<span class="sk-tag">Próxima visita</span>'
      : l < lvl && !done ? '<span class="sk-tag late">Pendiente</span>' : "";
    var pctDone = mine.length ? Math.round(got / mine.length * 100) : 0;
    return '<h2 class="sk-lvl-h"><button type="button" class="sk-lvl" data-setlvl="' + l + '" title="Ponerme a nivel ' + l + '"><small>Nivel</small>' + l + "</button></h2>" +
      '<div class="sk-sum">' +
        '<div class="sk-sum-top">' + tag +
          (done ? '<span class="sk-alldone">' + CHECK_SVG + "Todo comprado</span>"
            : "<span>Por comprar: " + money(sum(left)) + "</span>") +
          (data.unverifiedFrom && l >= data.unverifiedFrom ? '<span class="sk-unv">Datos sin verificar</span>' : "") +
        "</div>" +
        '<div class="sk-progress" role="progressbar" aria-label="Compradas en el nivel ' + l + '" aria-valuemin="0" aria-valuemax="' + mine.length + '" aria-valuenow="' + got + '">' +
          '<span class="sk-bar"><i style="width:' + pctDone + '%"></i></span><span class="sk-count"><b>' + got + "</b> de " + mine.length + " compradas</span>" +
        "</div>" +
      "</div>" +
      (done ? '<button type="button" class="ghost sk-all" data-none="' + l + '">Desmarcar todo</button>'
        : '<button type="button" class="ghost sk-all is-main" data-all="' + l + '">' + CHECK_SVG + "Marcar todo comprado</button>");
  }

  function sectionClass(l, list) {
    var lvl = C.state.level;
    var mine = list.filter(function (r) { return !r.offBuild; });
    var done = mine.length > 0 && mine.every(function (r) { return r.bought; });
    return "sk-level" + (l === lvl ? " is-now" : "") + (l < lvl ? " is-past" : "") + (done ? " is-done" : "");
  }

  /* Las compradas se ocultan salvo que pidas verlas. */
  function shownCards(list) {
    return opts.showBought ? list : list.filter(function (r) { return !r.bought || r.key === linked; });
  }

  function renderList(all) {
    var lvl = C.state.level;
    var groups = groupsOf(all);
    var levels = Object.keys(groups).map(Number).sort(function (a, b) { return a - b; }).filter(function (l) {
      if (opts.range === "todos" || opts.showBought) return true;
      return l >= lvl || groups[l].some(function (r) { return (!r.bought && !r.offBuild) || r.key === linked; });
    }).filter(function (l) { return shownCards(groups[l]).length > 0; });
    nextLvl = levels.filter(function (l) { return l > lvl; })[0] || null;
    $("skList").innerHTML = levels.length ? levels.map(function (l) {
      return '<section class="' + sectionClass(l, groups[l]) + '" id="nivel-' + l + '" aria-label="Nivel ' + l + '">' +
        '<header class="sk-head">' + levelHead(l, groups[l]) + "</header>" +
        '<ul class="sk-grid">' + shownCards(groups[l]).map(card).join("") + "</ul></section>";
    }).join("") : '<p class="empty">No queda nada por comprar aquí. Pulsa «Mostrar compradas» para repasar lo que ya tienes' + (opts.all ? "" : " o «Ver todas las habilidades» para ver el resto") + ".</p>";
  }

  /* Tras marcar o desmarcar: actualiza fichas, cabeceras y totales sin rehacer la lista,
     para que nada salte de sitio ni se pierda el foco. */
  function refresh(changed) {
    var all = rows(), groups = groupsOf(all), byId = {};
    all.forEach(function (r) { byId[r.id] = r; });
    renderStats(all);
    document.querySelectorAll("#skList [data-card]").forEach(function (li) {
      var r = byId[li.dataset.card];
      if (!r) return;
      var was = li.classList.contains("is-bought");
      li.classList.toggle("is-bought", r.bought);
      li.querySelector("input").checked = r.bought;
      li.querySelector(".sk-state").textContent = r.bought ? "Comprada" : "Comprar";
      li.querySelector(".sk-check").title = r.bought ? "Comprada. Pulsa para desmarcar" : "Marcar como comprada";
      if (r.bought && !was && changed.indexOf(r.id) !== -1) {
        li.classList.remove("pop"); void li.offsetWidth; li.classList.add("pop");
      }
    });
    document.querySelectorAll("#skList .sk-level").forEach(function (sec) {
      var l = +sec.id.replace("nivel-", ""), list = groups[l];
      if (!list) return;
      var focusAll = document.activeElement && document.activeElement.closest && document.activeElement.closest(".sk-head") === sec.querySelector(".sk-head");
      sec.className = sectionClass(l, list);
      sec.querySelector(".sk-head").innerHTML = levelHead(l, list);
      if (focusAll) { var btn = sec.querySelector(".sk-all"); if (btn) btn.focus(); }
    });
  }

  function renderControls() {
    function seg(id, key, items) {
      $(id).innerHTML = items.map(function (it) {
        return '<button type="button" role="radio" data-k="' + key + '" data-v="' + it[0] + '" aria-checked="' + (opts[key] === it[0]) + '">' + it[1] + "</button>";
      }).join("");
    }
    seg("skRange", "range", [["pend", "Pendientes y próximos"], ["todos", "Todos los niveles"]]);
    $("skAll").textContent = opts.all ? "Ver solo las mejores" : "Ver todas las habilidades";
    $("skOff").hidden = !opts.all;
    $("skBought").setAttribute("aria-pressed", String(!!opts.showBought));
    $("skOff").setAttribute("aria-pressed", String(!!opts.offBuild));
    $("skLegend").innerHTML = Object.keys(BADGES).filter(function (b) { return b !== "fuera" || (opts.all && opts.offBuild); }).map(function (b) {
      return '<li><span class="badge b-' + b + '">' + BADGES[b].label + "</span> " + BADGES[b].note + "</li>";
    }).join("") +
      (opts.all ? '<li><span class="prio prio-clave">clave</span> <span class="prio prio-util">útil</span> <span class="prio prio-opcional">opcional</span> prioridad para tu rama</li>' : "");
  }

  function render() {
    var all = rows();
    $("skClass").textContent = C.cls().name;
    $("skNote").innerHTML = (opts.all ? "Todas, con su prioridad para " : "Solo las mejores para ") + "<b>" + esc(C.spec().name) + "</b>";
    renderControls();
    renderStats(all);
    renderList(all);
    var unv = WF.trainer[C.state.cls].unverifiedFrom;
    $("skUnv").hidden = !unv;
    if (unv) $("skUnv").textContent = "Del " + unv + " al 60, la lista del " + C.cls().name + " sale de un resumen de la fuente y está pendiente de verificar.";
  }

  function setBought(ids, on) {
    var have = bought();
    ids.forEach(function (id) {
      var i = have.indexOf(id);
      if (on && i === -1) have.push(id);
      if (!on && i !== -1) have.splice(i, 1);
    });
    C.store.set(boughtKey(), have);
    refresh(on ? ids : []);
    if (on && !opts.showBought) hideBought(ids);
  }

  var hideTimer = null, undoTimer = null, lastMarked = [];

  /* Deja ver la marca un momento, desvanece la ficha y repinta sin ella. */
  function hideBought(ids) {
    document.querySelectorAll("#skList [data-card]").forEach(function (li) {
      if (ids.indexOf(li.dataset.card) !== -1) li.classList.add("leaving");
    });
    clearTimeout(hideTimer);
    hideTimer = setTimeout(function () { renderList(rows()); }, 550);
  }

  function showUndo(ids) {
    lastMarked = ids;
    $("skUndoText").textContent = ids.length === 1 ? "1 habilidad marcada como comprada" : ids.length + " habilidades marcadas como compradas";
    $("skUndo").hidden = false;
    clearTimeout(undoTimer);
    undoTimer = setTimeout(function () { $("skUndo").hidden = true; }, 8000);
  }

  /* Marca solo las que faltaban y ofrece deshacerlo. */
  function buy(ids) {
    var have = bought();
    var fresh = ids.filter(function (id) { return have.indexOf(id) === -1; });
    if (!fresh.length) return;
    setBought(fresh, true);
    showUndo(fresh);
  }

  function idsAt(l) {
    return rows().filter(function (r) { return r.lvl === l && listed(r) && !r.offBuild; })
      .map(function (r) { return r.id; });
  }

  document.querySelector(".skills").addEventListener("click", function (e) {
    var b = e.target.closest("[data-k]");
    if (b) {
      opts[b.dataset.k] = b.dataset.v;
      C.store.set("wf:skills:opts", opts);
      render();
      return;
    }
    if (e.target.closest("#skAll")) {
      opts.all = !opts.all;
      C.store.set("wf:skills:opts", opts);
      render();
      return;
    }
    if (e.target.closest("#skOff")) {
      opts.offBuild = !opts.offBuild;
      C.store.set("wf:skills:opts", opts);
      render();
      return;
    }
    if (e.target.closest("#skBought")) {
      opts.showBought = !opts.showBought;
      C.store.set("wf:skills:opts", opts);
      render();
      return;
    }
    if (e.target.closest("#skUndoBtn")) {
      clearTimeout(hideTimer);
      $("skUndo").hidden = true;
      setBought(lastMarked, false);
      renderList(rows());
      return;
    }
    if (e.target.closest("#skJump")) {
      var sec = $("nivel-" + C.state.level) || document.querySelector(".sk-level:not(.is-past)");
      if (sec) sec.scrollIntoView({ block: "start" });
      return;
    }
    var all = e.target.closest("[data-all]");
    if (all) { buy(idsAt(+all.dataset.all)); return; }
    var none = e.target.closest("[data-none]");
    if (none) { setBought(idsAt(+none.dataset.none), false); return; }
    var lv = e.target.closest("[data-setlvl]");
    if (lv) C.setLevel(+lv.dataset.setlvl);
  });

  $("skList").addEventListener("change", function (e) {
    if (e.target.type !== "checkbox") return;
    if (e.target.checked) buy([e.target.dataset.id]);
    else setBought([e.target.dataset.id], false);
  });
  /* Toda la ficha marca o desmarca, salvo el enlace a Wowhead y la propia casilla. */
  $("skList").addEventListener("click", function (e) {
    var li = e.target.closest("[data-card]");
    if (!li || e.target.closest("a, label, input, button")) return;
    if (window.getSelection && String(window.getSelection())) return;
    li.querySelector("input").click();
  });

  C.onAnchor(function (kind, key) {
    if (kind !== "habilidad") return;
    linked = key;
    var mine = rows().filter(function (r) { return r.key === key; });
    if (!mine.length) { linked = null; C.toast("Esa habilidad no es para tu raza o tu facción."); return; }
    render();
    /* El rango que toca: el último que ya puedes aprender o, si no, el primero. */
    var now = mine.filter(function (r) { return r.lvl <= C.state.level; }).pop() || mine[0];
    C.spot(C.byData("#skList [data-card]", "card", now.id));
  });

  var linkedFor = C.state.cls;
  C.onRender(function (s) {
    if (s.cls !== linkedFor) { linked = null; linkedFor = s.cls; }      // las claves son de cada clase
    clearTimeout(hideTimer);
    $("skUndo").hidden = true;
    render();
  });
  C.start();
})();
