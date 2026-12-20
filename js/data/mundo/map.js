/*
 * Mapa real de Azeroth (imágenes de mapas de Classic servidas por el CDN de Wowhead).
 * `x`, `y`: centro de la zona en el mapa del mundo de 1022 × 668 px.
 * `area`: ID de la zona; su mapa detallado está en `zoneImg`.
 * `n` debe coincidir con los nombres de zona de las rutas (world.js).
 * Rango: nivel recomendado de Forever (Warcraft Tavern) y fin de rango de Classic.
 */
window.WF = window.WF || {};

WF.map = {
  worldImg: "https://wow.zamimg.com/images/wow/classic/maps/eses/original/-1.jpg",
  worldSize: [1022, 668],
  zoneImg: function (area) { return "https://wow.zamimg.com/images/wow/classic/maps/eses/zoom/" + area + ".jpg"; },
  continents: {
    k: { name: "Kalimdor", view: [110, 85, 300, 490] },
    e: { name: "Reinos del Este", view: [665, 60, 270, 500] }
  },
  zones: [
    /* Kalimdor */
    { n: "Teldrassil", k: "k", x: 165, y: 108, area: 141, min: 1, max: 10 },
    { n: "Costa Oscura", k: "k", x: 212, y: 190, area: 148, min: 10, max: 20 },
    { n: "Monte Hyjal", k: "k", x: 275, y: 172, min: 60, max: 60 },
    { n: "Cuna del Invierno", k: "k", x: 305, y: 158, area: 618, min: 53, max: 60 },
    { n: "Frondavil", k: "k", x: 248, y: 195, area: 361, min: 45, max: 55 },
    { n: "Azshara", k: "k", x: 345, y: 235, area: 16, min: 45, max: 55 },
    { n: "Vallefresno", k: "k", x: 245, y: 245, area: 331, min: 18, max: 30 },
    { n: "Sierra Espolón", k: "k", x: 195, y: 285, area: 406, min: 15, max: 27 },
    { n: "Los Baldíos", k: "k", x: 272, y: 330, area: 17, min: 10, max: 25 },
    { n: "Durotar", k: "k", x: 308, y: 300, area: 14, min: 1, max: 10 },
    { n: "Desolace", k: "k", x: 160, y: 330, area: 405, min: 30, max: 40 },
    { n: "Mulgore", k: "k", x: 225, y: 360, area: 215, min: 1, max: 10 },
    { n: "Marjal Revolcafango", k: "k", x: 300, y: 385, area: 15, min: 35, max: 45 },
    { n: "Feralas", k: "k", x: 165, y: 420, area: 357, min: 35, max: 50 },
    { n: "Las Mil Agujas", k: "k", x: 250, y: 420, area: 400, min: 25, max: 35 },
    { n: "Tanaris", k: "k", x: 290, y: 470, area: 440, min: 40, max: 50 },
    { n: "Cráter de Un'Goro", k: "k", x: 235, y: 475, area: 490, min: 48, max: 55 },
    { n: "Silithus", k: "k", x: 185, y: 482, area: 1377, min: 55, max: 60 },

    /* Reinos del Este */
    { n: "Claros de Tirisfal", k: "e", x: 778, y: 126, area: 85, min: 1, max: 10 },
    { n: "Tierras de la Peste del Oeste", k: "e", x: 819, y: 146, area: 28, min: 50, max: 58 },
    { n: "Tierras de la Peste del Este", k: "e", x: 876, y: 120, area: 139, min: 53, max: 60 },
    { n: "Bosque de Argénteos", k: "e", x: 696, y: 207, area: 130, min: 10, max: 20 },
    { n: "Montañas de Alterac", k: "e", x: 763, y: 171, area: 36, min: 30, max: 40 },
    { n: "Laderas de Trabalomas", k: "e", x: 732, y: 233, area: 267, min: 20, max: 30 },
    { n: "Tierras del Interior", k: "e", x: 834, y: 181, area: 47, min: 40, max: 50 },
    { n: "Tierras Altas de Arathi", k: "e", x: 799, y: 232, area: 45, min: 30, max: 40 },
    { n: "Los Humedales", k: "e", x: 789, y: 295, area: 11, min: 20, max: 30 },
    { n: "Dun Morogh", k: "e", x: 737, y: 342, area: 1, min: 1, max: 10 },
    { n: "Loch Modan", k: "e", x: 809, y: 337, area: 38, min: 10, max: 20 },
    { n: "Tierras Inhóspitas", k: "e", x: 830, y: 368, area: 3, min: 35, max: 45 },
    { n: "La Garganta de Fuego", k: "e", x: 768, y: 377, area: 51, min: 43, max: 50 },
    { n: "Las Estepas Ardientes", k: "e", x: 789, y: 403, area: 46, min: 50, max: 58 },
    { n: "Bosque de Elwynn", k: "e", x: 748, y: 423, area: 12, min: 1, max: 10 },
    { n: "Montañas Crestagrana", k: "e", x: 809, y: 423, area: 44, min: 15, max: 25 },
    { n: "Pantano de las Penas", k: "e", x: 834, y: 448, area: 8, min: 35, max: 45 },
    { n: "Páramos de Poniente", k: "e", x: 713, y: 459, area: 40, min: 10, max: 20 },
    { n: "Bosque del Ocaso", k: "e", x: 758, y: 464, area: 10, min: 20, max: 30 },
    { n: "Paso de la Muerte", k: "e", x: 799, y: 474, area: 41, min: 55, max: 60 },
    { n: "Las Tierras Devastadas", k: "e", x: 829, y: 494, area: 4, min: 45, max: 55 },
    { n: "Vega de Tuercespina", k: "e", x: 742, y: 520, area: 33, min: 30, max: 45 }
  ],
  /* Zonas nuevas de Forever sin posición conocida en el mapa. */
  unplaced: [
    { n: "Zephras Isle", min: 1, max: 12 },
    { n: "Riverglades", min: 35, max: 40 },
    { n: "Shen'dralas", min: 40, max: 45 }
  ],
  /* Mazmorras cuya ubicación es una ciudad o un lugar que no es zona del mapa. */
  dungeonZone: {
    "Orgrimmar": "Durotar",
    "Ventormenta": "Bosque de Elwynn",
    "Montaña Roca Negra": "Las Estepas Ardientes"
  }
};
