/*
 * Datos del mundo de WoW: Forever.
 * Niveles de zona: tabla de nivel recomendado de Warcraft Tavern (Forever).
 * Curva de XP: la misma que Classic según Blizzard.
 * Rutas y centros de misiones: base Classic, adaptada a la tabla de zonas de Forever.
 */
window.WF = window.WF || {};

/* XP necesaria para pasar del nivel N al N+1 (índice = nivel). Total 1→60: 4 084 700. */
WF.xpToNext = [
  0, 400, 900, 1400, 2100, 2800, 3600, 4500, 5400, 6500, 7600,
  8800, 10100, 11400, 12900, 14400, 16000, 17700, 19400, 21300, 23200,
  25200, 27300, 29400, 31700, 34000, 36400, 38900, 41400, 44300, 47400,
  50800, 54500, 58600, 62800, 67100, 71600, 76100, 80800, 85700, 90700,
  95800, 101000, 106300, 111800, 117500, 123200, 129100, 135100, 141200, 147500,
  153900, 160400, 167100, 173900, 180800, 187900, 195000, 202300, 209800
];

WF.factions = {
  alianza: { name: "Alianza" },
  horda: { name: "Horda" }
};

WF.races = {
  humano: { name: "Humano", faction: "alianza", start: "Bosque de Elwynn" },
  enano: { name: "Enano", faction: "alianza", start: "Dun Morogh" },
  gnomo: { name: "Gnomo", faction: "alianza", start: "Dun Morogh" },
  elfo: { name: "Elfo de la noche", faction: "alianza", start: "Teldrassil" },
  orco: { name: "Orco", faction: "horda", start: "Durotar" },
  trol: { name: "Trol", faction: "horda", start: "Durotar" },
  tauren: { name: "Tauren", faction: "horda", start: "Mulgore" },
  nomuerto: { name: "No-muerto", faction: "horda", start: "Claros de Tirisfal" },
  /* Raza nueva de Forever, sin nombre oficial en español: se elige facción al crearla.
     Alta Orden (High Order) va con la Alianza y Windshaper con la Horda; empiezan en Zephras Isle. */
  sky_a: { name: "Skyborne (Alta Orden)", faction: "alianza", start: "Zephras Isle" },
  sky_h: { name: "Skyborne (Windshaper)", faction: "horda", start: "Zephras Isle" }
};

/* Tramos de la ruta. `races` limita el tramo a esas razas; sin `races` vale para toda la facción. */
WF.routes = {
  alianza: [
    { from: 1, to: 5, races: ["humano"], zones: ["Bosque de Elwynn"], hub: "Abadía de Villanorte",
      steps: ["Acepta todas las misiones de la abadía antes de salir.", "Limpia lobos y kóbolds de los alrededores en un solo recorrido.", "Entrena en la abadía al llegar a 4.", "Termina las misiones de Villanorte y baja a Villadorada."] },
    { from: 6, to: 10, races: ["humano"], zones: ["Bosque de Elwynn"], hub: "Villadorada",
      steps: ["Fija tu piedra de hogar en la posada de Villadorada.", "Haz las granjas del oeste y la mina de Jaspe en la misma salida.", "Sube a Ventormenta a entrenar en los niveles pares.", "Al llegar a 10, pasa a los Páramos de Poniente."] },
    { from: 1, to: 5, races: ["enano", "gnomo"], zones: ["Dun Morogh"], hub: "Valle de Crestanevada",
      steps: ["Acepta todas las misiones del valle.", "Caza trogg y jabalíes en la misma ronda.", "Entrena al llegar a 4.", "Sal por el túnel hacia Kharanos."] },
    { from: 6, to: 11, races: ["enano", "gnomo"], zones: ["Dun Morogh"], hub: "Kharanos",
      steps: ["Fija la piedra de hogar en Kharanos.", "Encadena las misiones de los gnolls y de la cantera.", "Entrena en Forjaz en los niveles pares.", "Al llegar a 11, ve a Loch Modan por el paso del este."] },
    { from: 1, to: 5, races: ["elfo"], zones: ["Teldrassil"], hub: "Cañada Umbría",
      steps: ["Acepta todas las misiones de la cañada.", "Limpia grells y jabalíes de la zona inicial.", "Entrena al llegar a 4.", "Baja a Dolanaar."] },
    { from: 6, to: 11, races: ["elfo"], zones: ["Teldrassil"], hub: "Dolanaar",
      steps: ["Fija la piedra de hogar en Dolanaar.", "Haz las cadenas de los furbolgs y del lago.", "Entrena en Darnassus en los niveles pares.", "Al llegar a 11, toma el barco de Rut'theran a Costa Oscura."] },
    { from: 1, to: 12, races: ["sky_a"], zones: ["Zephras Isle"], hub: "Thendal / Valanaar",
      steps: ["Empiezas en la aldea de Thendal: acepta todas las misiones antes de salir.", "Valanaar es la capital de la isla: instructor de clase, banco y subasta.", "La isla te lleva hasta el nivel 12 aproximadamente; las dos facciones están en fases separadas.", "Antes de irte puedes aprender a montar en los establos de la isla."] },
    { from: 13, to: 20, races: ["sky_a"], zones: ["Páramos de Poniente", "Montañas Crestagrana"], hub: "Colina del Centinela / Villa del Lago",
      steps: ["Toma el barco celeste del puerto de Valanaar (lado izquierdo). Según Warcraft Tavern va a Dalaran; está sin confirmar.", "Baja a Ventormenta y sigue la ruta humana: Páramos de Poniente y Crestagrana.", "Haz las Minas de la Muerte con grupo entre 18 y 20.", "A 20, pasa al Bosque del Ocaso y Los Humedales."] },
    { from: 10, to: 15, races: ["humano"], zones: ["Páramos de Poniente"], hub: "Colina del Centinela",
      steps: ["Empieza la cadena de la Hermandad Defias: lleva a las Minas de la Muerte.", "Haz murlocs de la costa y gnolls en la misma salida.", "Recoge carne y fruta de las granjas para las misiones de recolección.", "Guarda las misiones de las Minas de la Muerte para hacerlas en grupo."] },
    { from: 11, to: 15, races: ["enano", "gnomo"], zones: ["Loch Modan"], hub: "Thelsamar",
      steps: ["Fija la piedra de hogar en Thelsamar.", "Haz los trogg de la presa y las arañas del norte.", "Consigue el camino de vuelo a Forjaz.", "A 15, cruza a Montañas Crestagrana por Ventormenta."] },
    { from: 11, to: 18, races: ["elfo"], zones: ["Costa Oscura"], hub: "Auberdine",
      steps: ["Fija la piedra de hogar en Auberdine.", "Recorre la costa de sur a norte: murlocs, furbolgs y ruinas.", "Haz los barcos naufragados en una sola pasada.", "A 18, baja a Vallefresno."] },
    { from: 15, to: 20, races: ["humano", "enano", "gnomo"], zones: ["Montañas Crestagrana", "Páramos de Poniente"], hub: "Villa del Lago",
      steps: ["Fija la piedra de hogar en Villa del Lago.", "Haz los gnolls y los orcos Roca Negra del este.", "Vuelve a Poniente para terminar lo pendiente.", "Haz las Minas de la Muerte con grupo entre 18 y 20."] },
    { from: 18, to: 22, races: ["elfo"], zones: ["Vallefresno"], hub: "Astranaar",
      steps: ["Fija la piedra de hogar en Astranaar.", "Haz las cadenas de los sátiros y de los furbolgs Zarpaletal.", "Busca grupo para las Cavernas de Brazanegra.", "A 22, toma el barco a Menethil."] },
    { from: 20, to: 25, zones: ["Bosque del Ocaso", "Los Humedales"], hub: "Villa Oscura / Puerto de Menethil",
      steps: ["Alterna: Bosque del Ocaso hasta 23 y Humedales hasta 25.", "En el Ocaso, guarda la cadena de los no-muertos para cuando vayas en pareja.", "En los Humedales, haz murlocs y raptores en la misma salida.", "Prueba la Excavación de los Humedales si tienes grupo (mazmorra nueva)."] },
    { from: 25, to: 30, zones: ["Los Humedales", "Laderas de Trabalomas", "Las Mil Agujas"], hub: "Costa Sur / Viento Libre",
      steps: ["Termina los Humedales y sube a Laderas de Trabalomas.", "Haz las Mil Agujas si te faltan misiones verdes.", "Busca grupo para Castillo de Colmillo Oscuro.", "A 30, la ruta se junta con la Horda: zonas compartidas y en disputa."] }
  ],
  horda: [
    { from: 1, to: 5, races: ["orco", "trol"], zones: ["Durotar"], hub: "Valle de los Retos",
      steps: ["Acepta todas las misiones del valle.", "Caza jabalíes y escórpidos en la misma ronda.", "Entrena al llegar a 4.", "Sal hacia Cerrotajo."] },
    { from: 6, to: 10, races: ["orco", "trol"], zones: ["Durotar"], hub: "Cerrotajo",
      steps: ["Fija la piedra de hogar en Cerrotajo.", "Haz la costa y las islas de los trols Lanza Negra.", "Entrena en Orgrimmar en los niveles pares.", "A 10, cruza a Los Baldíos."] },
    { from: 1, to: 5, races: ["tauren"], zones: ["Mulgore"], hub: "Campamento Narache",
      steps: ["Acepta todas las misiones del campamento.", "Caza llanuras y jabalíes en una sola ronda.", "Entrena al llegar a 4.", "Baja al Poblado Pezuña de Sangre."] },
    { from: 6, to: 10, races: ["tauren"], zones: ["Mulgore"], hub: "Poblado Pezuña de Sangre",
      steps: ["Fija la piedra de hogar en el poblado.", "Haz los gnolls y el pozo de agua.", "Entrena en Cima del Trueno en los niveles pares.", "A 10, sal hacia Los Baldíos."] },
    { from: 1, to: 5, races: ["nomuerto"], zones: ["Claros de Tirisfal"], hub: "Camposanto",
      steps: ["Acepta todas las misiones del Camposanto.", "Limpia zombis y lobos en un solo recorrido.", "Entrena al llegar a 4.", "Ve a Rémol."] },
    { from: 6, to: 10, races: ["nomuerto"], zones: ["Claros de Tirisfal"], hub: "Rémol",
      steps: ["Fija la piedra de hogar en Rémol.", "Haz las granjas y los Escarlata del este en la misma salida.", "Entrena en Entrañas en los niveles pares.", "Mira las Ruinas de Lordaeron (mazmorra nueva) a partir de 16."] },
    { from: 1, to: 12, races: ["sky_h"], zones: ["Zephras Isle"], hub: "Thendal / Valanaar",
      steps: ["Empiezas en la aldea de Thendal: acepta todas las misiones antes de salir.", "Valanaar es la capital de la isla: instructor de clase, banco y subasta.", "La isla te lleva hasta el nivel 12 aproximadamente; las dos facciones están en fases separadas.", "Antes de irte puedes aprender a montar en los establos de la isla."] },
    { from: 13, to: 20, races: ["sky_h"], zones: ["Los Baldíos", "Sierra Espolón"], hub: "El Cruce / Refugio Roca del Sol",
      steps: ["Toma el barco celeste del puerto de Valanaar (lado derecho). Según Warcraft Tavern va a Cima del Trueno; está sin confirmar.", "Baja a Los Baldíos y fija la piedra de hogar en El Cruce.", "Busca grupo para las Cuevas de los Lamentos (17–24).", "A 18–20, sigue la ruta de la Horda hacia Vallefresno."] },
    { from: 10, to: 15, races: ["orco", "trol", "tauren"], zones: ["Los Baldíos"], hub: "El Cruce",
      steps: ["Fija la piedra de hogar en El Cruce.", "Haz el norte de Los Baldíos: centauros, jabalíes y el oasis.", "Acepta las misiones de las Cuevas de los Lamentos.", "Si eres orco o trol, Sima Ígnea en Orgrimmar a partir de 13."] },
    { from: 10, to: 15, races: ["nomuerto"], zones: ["Bosque de Argénteos"], hub: "El Sepulcro",
      steps: ["Fija la piedra de hogar en El Sepulcro.", "Haz los lobos, murlocs y la cadena de los Renegados.", "Acepta las misiones de Castillo de Colmillo Oscuro para más adelante.", "A 15, toma el zepelín a Los Baldíos."] },
    { from: 15, to: 20, zones: ["Los Baldíos", "Sierra Espolón"], hub: "El Cruce / Refugio Roca del Sol",
      steps: ["Haz el sur de Los Baldíos y el Fuerte del Norte.", "Sube a Sierra Espolón y haz el primer anillo de misiones.", "Busca grupo para las Cuevas de los Lamentos (17–24).", "A 18, baja a Vallefresno."] },
    { from: 18, to: 22, zones: ["Vallefresno"], hub: "Puesto del Hachazo",
      steps: ["Fija la piedra de hogar en el Puesto del Hachazo.", "Haz las misiones de los elfos de la noche y de los furbolgs.", "Ojo con los guardias de la Alianza en Astranaar.", "Busca grupo para las Cavernas de Brazanegra."] },
    { from: 22, to: 25, zones: ["Laderas de Trabalomas"], hub: "Molino Tarren",
      steps: ["Fija la piedra de hogar en Molino Tarren.", "Haz el campo de Trabalomas y las granjas.", "Busca grupo para Castillo de Colmillo Oscuro (22–30).", "A 25, vuela a Las Mil Agujas."] },
    { from: 25, to: 30, zones: ["Las Mil Agujas", "Sierra Espolón"], hub: "Poblado Viento Libre",
      steps: ["Fija la piedra de hogar en Viento Libre.", "Haz las mesetas y el campo de carreras de los goblins.", "Termina lo pendiente en Sierra Espolón.", "A 30, la ruta se junta con la Alianza: zonas compartidas y en disputa."] }
  ],
  /* A partir de 30 la ruta es común. `hubs` da el centro por facción. */
  shared: [
    { from: 30, to: 34, zones: ["Tierras Altas de Arathi", "Montañas de Alterac", "Vega de Tuercespina"],
      hubs: { alianza: "Refugio de la Zaga", horda: "Sentencia" },
      steps: ["Haz Arathi y las colinas de Alterac en una sola estancia.", "Entra en la Vega de Tuercespina por el norte: tigres, raptores y panteras.", "Prueba la Ciudad de Dalaran (mazmorra nueva) si tienes grupo.", "Guarda las páginas de Tuercespina: se entregan juntas."] },
    { from: 34, to: 37, zones: ["Desolace", "Vega de Tuercespina"],
      hubs: { alianza: "Punta de Nijel", horda: "Aldea Cazasombras" },
      steps: ["Haz Desolace: centauros, kodos y la cadena de los sátiros.", "Vuelve a Tuercespina para el campamento rebelde y Bahía del Botín.", "Acepta las misiones del Monasterio Escarlata si aún no lo has hecho.", "Ve guardando dinero para la montura (nivel 40 en Classic)."] },
    { from: 37, to: 40, zones: ["Marjal Revolcafango", "Tierras Inhóspitas", "Pantano de las Penas", "Riverglades"],
      hubs: { alianza: "Theramore", horda: "Poblado Murohelecho" },
      steps: ["Haz Revolcafango y las Tierras Inhóspitas.", "Riverglades (zona nueva, nivel 35) tiene misiones verdes de apoyo.", "Busca grupo para Uldaman a partir de 41.", "Ten el dinero de la montura listo antes de llegar a 40."] },
    { from: 40, to: 43, zones: ["Tanaris", "Tierras del Interior", "Shen'dralas", "Feralas"],
      hubs: { alianza: "Gadgetzan / Pico Nidal", horda: "Gadgetzan / Poblado Sañadiente" },
      steps: ["Compra la montura en cuanto puedas: el resto de la ruta va más rápido.", "Explora Shen'dralas (zona nueva, nivel 40).", "Haz Tanaris por la zona de los piratas y las tribus Wastewander.", "Busca grupo para Zul'Farrak a partir de 44."] },
    { from: 43, to: 46, zones: ["La Garganta de Fuego", "Feralas", "Azshara"],
      hubs: { alianza: "Bastión Plumaluna", horda: "Campamento Mojache" },
      steps: ["Haz Feralas: yetis, ogros y la costa.", "La Garganta de Fuego da buena XP desde 43.", "Prueba la Prisión de la Isla de Alcaz (mazmorra nueva) si tienes grupo.", "Guarda las misiones de Maraudon para hacerlas en una sola visita."] },
    { from: 46, to: 48, zones: ["Frondavil", "Las Tierras Devastadas", "Azshara"],
      hubs: { alianza: "Fortaleza de Nethergarde", horda: "Rocal (Pantano de las Penas)" },
      steps: ["Haz Frondavil: jabalíes corruptos y sátiros.", "Las Tierras Devastadas tienen misiones de recolección muy rápidas.", "Busca grupo para Maraudon (46–55).", "Vende tela de tejido mágico y seda: la subasta paga bien."] },
    { from: 48, to: 50, zones: ["Cráter de Un'Goro"],
      hubs: { alianza: "Refugio de Marshal", horda: "Refugio de Marshal" },
      steps: ["Haz todo Un'Goro: dinosaurios, cristales y el volcán.", "Recoge cristales de poder mientras vas: los piden varias misiones.", "Evita los dinosaurios élite si vas solo.", "A 50, sube a Las Estepas Ardientes."] },
    { from: 50, to: 53, zones: ["Las Estepas Ardientes", "Tierras de la Peste del Oeste"],
      hubs: { alianza: "Vigilia de Morgan / Campamento del Orvallo", horda: "Peñasco Llamarada / El Baluarte" },
      steps: ["Haz las Estepas Ardientes y deja Roca Negra para grupos.", "En las Tierras de la Peste del Oeste, haz las granjas y la cadena de la Plaga.", "Busca grupo para Profundidades de Roca Negra.", "Acepta las misiones de Scholomance para más adelante."] },
    { from: 53, to: 55, zones: ["Cuna del Invierno", "Tierras de la Peste del Este"],
      hubs: { alianza: "Vista Eterna", horda: "Vista Eterna" },
      steps: ["Haz Cuna del Invierno: furbolgs, yetis y sables de hielo.", "Empieza las Tierras de la Peste del Este desde la Capilla de la Esperanza de la Luz.", "Prueba el Bastión de Fauces Negras (mazmorra nueva) si tienes grupo.", "Haz Cumbre de Roca Negra inferior a partir de 55."] },
    { from: 55, to: 58, zones: ["Silithus", "Paso de la Muerte", "Cuna del Invierno"],
      hubs: { alianza: "Fuerte Cenarion", horda: "Fuerte Cenarion" },
      steps: ["Haz Silithus y el Paso de la Muerte.", "Termina Cuna del Invierno.", "Haz La Masacre y las mazmorras de 55–60 que tengas cerca.", "Empieza la misión de tu set de mazmorra si ya la tienes disponible."] },
    { from: 58, to: 60, zones: ["Tierras de la Peste del Este", "Monte Hyjal"],
      hubs: { alianza: "Capilla de la Esperanza de la Luz", horda: "Capilla de la Esperanza de la Luz" },
      steps: ["Termina las Tierras de la Peste del Este.", "Haz Scholomance y Stratholme para el equipo previo a banda.", "A 60, entra en Monte Hyjal: zona de nivel máximo.", "Prepara la misión de montura épica de clase."] }
  ]
};

/* Dónde farmear por tramo de nivel. */
WF.farming = [
  { from: 1, to: 15, spots: [
    { what: "Tela de lino y cuero ligero", where: "Humanoides y bestias de tu zona inicial", why: "Primeras bolsas y venta en la subasta." },
    { what: "Cobre", where: "Minas de Elwynn, Dun Morogh, Durotar y Tirisfal", why: "Herrería e ingeniería de principiante." }
  ]},
  { from: 15, to: 30, spots: [
    { what: "Tela de lana", where: "Defias de Poniente, murlocs de los Humedales, Ocaso", why: "Vendas y bolsas de 8 casillas." },
    { what: "Cuero medio", where: "Raptores de los Humedales y Los Baldíos", why: "Peletería y venta en la subasta." },
    { what: "Estaño y plata", where: "Montañas Crestagrana, Humedales, Sierra Espolón", why: "La plata se vende muy bien." }
  ]},
  { from: 30, to: 45, spots: [
    { what: "Tela de seda", where: "Piratas de Bahía del Botín, centauros de Desolace", why: "Bolsas de 10 casillas y dinero para la montura." },
    { what: "Cuero pesado", where: "Panteras y raptores de la Vega de Tuercespina", why: "Peletería: armaduras de cuero y malla, y se vende bien." },
    { what: "Hierro y mithril", where: "Tierras Inhóspitas, Arathi, Tierras del Interior", why: "Herrería: armas y armaduras de malla y placas; el mithril se paga caro." }
  ]},
  { from: 45, to: 55, spots: [
    { what: "Tela de tejido mágico", where: "Piratas de Tanaris, ogros de Feralas", why: "Bolsas grandes; se vende rápido." },
    { what: "Cuero grueso", where: "Yetis de Feralas, dinosaurios de Un'Goro", why: "Peletería de alto nivel." },
    { what: "Cristales de poder y torio", where: "Cráter de Un'Goro", why: "Misiones y venta." }
  ]},
  { from: 55, to: 60, spots: [
    { what: "Cuero de demosaurio", where: "Demosaurios de Un'Goro (pegan fuerte: mejor en pareja o con control)", why: "Piezas de demosaurio de peletería: muy buenas a nivel 60 para quien lleva cuero o malla." },
    { what: "Tela rúnica", where: "Tierras de la Peste, Cuna del Invierno, Paso de la Muerte", why: "Reputación y bolsas de 14 casillas." },
    { what: "Equipo de mazmorra", where: "Profundidades de Roca Negra, Scholomance, Stratholme", why: "Tu set de mazmorra y abalorios clave." }
  ]}
];

/*
 * Mazmorras. Las marcadas con `isNew` son nuevas en Forever: su rango de nivel y ubicación
 * se estiman a partir del orden en que las listan las guías (novato / experimentado / maestro)
 * y están pendientes de confirmar.
 */
WF.dungeons = [
  { id: "sima", name: "Sima Ígnea", en: "Ragefire Chasm", min: 13, max: 18, where: "Orgrimmar", side: "horda" },
  { id: "salon", name: "Salón de los Thanes", en: "Hall of Thanes", min: 15, max: 21, where: "Por confirmar", side: "ambas", isNew: true },
  { id: "lordaeron", name: "Ruinas de Lordaeron", en: "Ruins of Lordaeron", min: 16, max: 22, where: "Claros de Tirisfal (estimado)", side: "ambas", isNew: true },
  { id: "cuevas", name: "Cuevas de los Lamentos", en: "Wailing Caverns", min: 17, max: 24, where: "Los Baldíos", side: "ambas" },
  { id: "minas", name: "Minas de la Muerte", en: "The Deadmines", min: 17, max: 26, where: "Páramos de Poniente", side: "alianza" },
  { id: "excavacion", name: "Excavación de los Humedales", en: "Excavation Site: Wetlands", min: 22, max: 28, where: "Los Humedales", side: "ambas", isNew: true },
  { id: "colmillo", name: "Castillo de Colmillo Oscuro", en: "Shadowfang Keep", min: 22, max: 30, where: "Bosque de Argénteos", side: "ambas" },
  { id: "mazmorras", name: "Las Mazmorras", en: "The Stockade", min: 24, max: 32, where: "Ventormenta", side: "alianza" },
  { id: "brazanegra", name: "Cavernas de Brazanegra", en: "Blackfathom Deeps", min: 24, max: 32, where: "Vallefresno", side: "ambas" },
  { id: "gnomeregan", name: "Gnomeregan", en: "Gnomeregan", min: 29, max: 38, where: "Dun Morogh", side: "ambas" },
  { id: "horado", name: "Horado Rajacieno", en: "Razorfen Kraul", min: 29, max: 38, where: "Los Baldíos", side: "ambas" },
  { id: "dalaran", name: "Ciudad de Dalaran", en: "City of Dalaran", min: 30, max: 36, where: "Montañas de Alterac (estimado)", side: "ambas", isNew: true },
  { id: "monasterio", name: "Monasterio Escarlata", en: "Scarlet Monastery", min: 28, max: 45, where: "Claros de Tirisfal", side: "ambas" },
  { id: "ahogada", name: "La Ciudad Ahogada", en: "The Drowned City", min: 33, max: 39, where: "Por confirmar", side: "ambas", isNew: true },
  { id: "kroldok", name: "Bastión Krol'Dok", en: "Krol'Dok Stronghold", min: 37, max: 43, where: "Por confirmar", side: "ambas", isNew: true },
  { id: "zahurda", name: "Zahúrda Rajacieno", en: "Razorfen Downs", min: 37, max: 46, where: "Los Baldíos", side: "ambas" },
  { id: "uldaman", name: "Uldaman", en: "Uldaman", min: 41, max: 51, where: "Tierras Inhóspitas", side: "ambas" },
  { id: "zulfarrak", name: "Zul'Farrak", en: "Zul'Farrak", min: 44, max: 54, where: "Tanaris", side: "ambas" },
  { id: "alcaz", name: "Prisión de la Isla de Alcaz", en: "Alcaz Island Prison", min: 45, max: 51, where: "Marjal Revolcafango (estimado)", side: "ambas", isNew: true },
  { id: "maraudon", name: "Maraudon", en: "Maraudon", min: 46, max: 55, where: "Desolace", side: "ambas" },
  { id: "templo", name: "El Templo de Atal'Hakkar", en: "Sunken Temple", min: 50, max: 60, where: "Pantano de las Penas", side: "ambas" },
  { id: "fauces", name: "Bastión de Fauces Negras", en: "Blackmaw Hold", min: 51, max: 57, where: "Por confirmar", side: "ambas", isNew: true },
  { id: "brd", name: "Profundidades de Roca Negra", en: "Blackrock Depths", min: 52, max: 60, where: "Montaña Roca Negra", side: "ambas" },
  { id: "lbrs", name: "Cumbre de Roca Negra", en: "Blackrock Spire", min: 55, max: 60, where: "Montaña Roca Negra", side: "ambas" },
  { id: "masacre", name: "La Masacre", en: "Dire Maul", min: 56, max: 60, where: "Feralas", side: "ambas" },
  { id: "terraza", name: "Terraza del Modelador", en: "Shaper's Terrace", min: 57, max: 60, where: "Por confirmar", side: "ambas", isNew: true },
  { id: "scholo", name: "Scholomance", en: "Scholomance", min: 58, max: 60, where: "Tierras de la Peste del Oeste", side: "ambas" },
  { id: "strat", name: "Stratholme", en: "Stratholme", min: 58, max: 60, where: "Tierras de la Peste del Este", side: "ambas" }
];

WF.raids = [
  { name: "Guarida de Onyxia", en: "Onyxia's Lair", where: "Marjal Revolcafango" },
  { name: "Cima Hyjal", en: "Hyjal Summit", where: "Monte Hyjal", isNew: true },
  { name: "Profundidades del Túmulo", en: "Barrow Deeps", where: "Por confirmar", isNew: true }
];

/* Últimos cambios de Blizzard por clase, del más reciente al más antiguo. `cls` vacío: todas las clases. */
WF.news = [
  { date: "18 dic 2026", text: "Una ventaja de acampada deja de contar mientras tengas activa otra equivalente que no sea de acampada (por ejemplo, el Pozo de maná con Bendición de sabiduría)." },
  { date: "17 dic 2026", text: "Las hierbas dan el doble por nodo, las pociones de maná caen el doble de veces y las recetas de cocina ya no se ligan al recogerlas." },
  { date: "15 dic 2026", cls: "guerrero", text: "Golpe mortal hace el 150 % del daño del arma; Golpe de lanza genera 15 de Ira en vez de costarla y se reutiliza cada 15 s; Enfurecer también salta al atacar y llega al 25 % si recibes un crítico; Voluntad de hierro pasa a 3 rangos." },
  { date: "15 dic 2026", cls: "paladin", text: "Choque Sagrado duplica su sanación base; Juramento de la Luz refuerza más tus sanaciones y no cuesta maná; Infusión de Luz dura 15 s completos; Iluminación devuelve el 70 % del maná." },
  { date: "15 dic 2026", cls: "sacerdote", text: "Penitencia duplica su curación base; Protección del alma abarata un 60 % el escudo; Infusión de poder se aplica siempre también a ti y refuerza Palabra de poder: escudo." },
  { date: "15 dic 2026", cls: "chaman", text: "Mareas vivas cura al aplicarse, se reutiliza cada 8 s y refuerza un 50 % Sanación en cadena; Purificación acelera tus curaciones y Enfoque de marea ahorra hasta un 10 % de maná." },
  { date: "14 dic 2026", cls: "mago", text: "La probabilidad de aplicar Frío invernal con Descarga de Escarcha depende ahora de su tiempo de lanzamiento." },
  { date: "11 dic 2026", cls: "mago", text: "Los rangos bajos de Barrera de hielo y Escudo de maná absorben hasta un 20 % más, y los resguardos contra el Fuego y la Escarcha, hasta un 30 %." },
  { date: "11 dic 2026", cls: "sacerdote", text: "Los rangos 1 a 9 de Palabra de poder: escudo absorben más: un 30 % los seis primeros." },
  { date: "11 dic 2026", cls: "brujo", text: "Los rangos 1 a 4 de Drenar vida hacen un 20 % más, y el 5, un 9 %." },
  { date: "8 dic 2026", cls: "cazador", text: "Mascotas: un 20 % menos de daño y un 25 % más de vida; se corrige Invocar halcón." },
  { date: "8 dic 2026", cls: "brujo", text: "Demonios: un 25 % más de vida y un 20 % menos de daño en sus golpes; Cauce de salud cura un 25 % más." },
  { date: "7 dic 2026", cls: "druida", text: "Reacción natural da hasta un 10 % de esquiva, Piel gruesa da más armadura y Lacerar duplica su daño por carga. Magullar, Lacerar y Mordedura primigenia generan menos amenaza." },
  { date: "7 dic 2026", cls: "paladin", text: "Furia recta da un 80 % más de amenaza; Sello de furia convierte todo su daño en escudo, pero hace un 18 % menos; Choque Sagrado sana un 20 % más." },
  { date: "7 dic 2026", cls: "picaro", text: "Eviscerar hace un 11 % más de daño, Veneno mortal un 35 %, Veneno instantáneo un 20 %, y Garrote y Ruptura un 18 %. También mejoran Mutilar, Agresión, Hemorragia, Cuchillo de bota y Marca de la muerte." },
  { date: "7 dic 2026", cls: "chaman", text: "Llamada del trueno reduce a la mitad el maná de tus relámpagos; Maestría con relámpagos se reutiliza cada 2 min; Arma vorágine da además golpe con hechizos y daño." },
  { date: "7 dic 2026", cls: "sacerdote", text: "Tejido de las Sombras sube al 3 % por carga y Tortura mental mejorada llega al 25 %." },
  { date: "4 dic 2026", cls: "cazador", text: "Disparo Arcano hace un 30 % menos de daño; Marca del cazador y Aura de disparo certero dan 90 de poder de ataque a distancia; Invocar halcón, un 25 % menos de daño; Descarga pasa a 30 s de reutilización." },
  { date: "1 dic 2026", text: "Cada punto de Aguante por encima de 20 da 15 de salud en vez de 10. Vendas, comida, bebida y pociones de sanación recuperan un 25 % más. Los enemigos del mundo abierto pegan un 20 % más." },
  { date: "25 nov 2026", cls: "brujo", text: "Más salud base para abisario, diablillo, súcubo e íncubo; todos los demonios pueden hacer críticos cuerpo a cuerpo." },
  { date: "10 nov 2026", cls: "brujo", text: "Suplicio: mientras lo canalizas, tus efectos en el tiempo avanzan al doble de velocidad." },
  { date: "21 sep 2026", cls: "paladin", text: "Golpe sagrado a nivel 6; Consagración y Bendición de reyes pasan a ser de entrenador a nivel 20; la Sentencia ya no gasta el sello." }
];
