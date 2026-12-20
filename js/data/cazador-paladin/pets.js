/*
 * Mascotas del Cazador en WoW: Forever.
 * Datos de doma (bestias, niveles, zonas, coordenadas, velocidades y rangos) recopilados por
 * guiahunterbm.com/forever/mascotas (diciembre de 2026). Textos resumidos para esta guía.
 * Coordenadas en % del mapa de la zona, como en el juego.
 */
window.WF = window.WF || {};

WF.pets = {
  stats: [["18", "Familias"], ["4", "Habilidades activas a la vez"], ["1", "Habilidad propia por familia"], ["Nv. 10", "Tu primera mascota"]],

  /* Mejores mascotas. `uses`: leveo, mazmorras, jcj, area. `area`: ID del mapa de la zona. */
  top: [
    { rank: 0, n: "Ta'shkal", fam: "Felino", lvl: 58, kind: "Secreto", forever: true, speed: 1.0,
      zone: "Monte Hyjal", where: "Se invoca en un farol de Monte Hyjal", coords: [["Farol", 26.5, 65.0]],
      respawn: "No aparece solo: lo invocas con la Figurilla de gato corrupta, que se recoge en las charcas verdes de sangre vil de Felblood Scar (Monte Hyjal).",
      diet: "Pescado y carne", teaches: ["Acechar", "Pavor"], teach: ["Mordedura", "Zarpa", "Carrerilla"],
      why: "Ataca cada 1,0 s, como Diente partido: más golpes, más críticos y Frenesí casi siempre activo, con la ventaja de daño del felino. Tiene un aspecto único.",
      when: "Para todo desde 58: leveo final, mazmorras, banda y JcJ.", uses: ["leveo", "mazmorras", "jcj"] },
    { rank: 1, n: "Diente partido", fam: "Felino", lvl: 37, kind: "Raro", speed: 1.0, area: 3,
      zone: "Tierras Inhóspitas", where: "Recorre tres puntos de la zona", coords: [["Centro-oeste", 43.4, 37.2], ["Norte", 54.0, 15.8], ["Este", 62.2, 31.6]],
      respawn: "Unas 6–8 h. Se mueve entre tres zonas: recórrelas con una macro /tar Diente partido.",
      diet: "Pescado y carne", teaches: ["Carrerilla"], teach: ["Mordedura", "Zarpa", "Acechar"],
      why: "La bestia más rápida del mundo abierto: un golpe por segundo. Cada crítico activa Frenesí, así que lo mantiene casi siempre.",
      when: "Desde 37 para todo. En JcJ, sus golpes constantes retrasan los hechizos de los lanzadores.", uses: ["leveo", "mazmorras", "jcj"] },
    { rank: 2, n: "El Rastrillo", fam: "Felino", lvl: 10, kind: "Raro", speed: 1.2, area: 215,
      zone: "Mulgore", where: "Norte de Mulgore, al este de Cima del Trueno", coords: [["", 48.4, 17.0], ["", 49.4, 15.0], ["", 49.9, 26.3], ["", 51.3, 26.7], ["", 51.8, 30.8]],
      respawn: "Unas 1–2 h. Zona de la Horda: la Alianza puede ir, pero con cuidado.",
      diet: "Pescado y carne", teaches: [], teach: ["Mordedura", "Zarpa", "Carrerilla", "Acechar"],
      why: "Felino rápido (1,2 s) desde tu primera mascota: el mejor compañero para subir desde 10.",
      when: "Del 10 al 37, hasta que puedas domesticar a Diente partido.", uses: ["leveo"] },
    { rank: 3, n: "Lupo esclavizante", fam: "Lobo", lvl: "18–19", kind: "Élite", speed: 1.2,
      zone: "Castillo de Colmillo Oscuro", where: "Dentro de la mazmorra (Bosque de Argénteos)", coords: [],
      respawn: "Siempre está: si falla la doma, reinicia la mazmorra.",
      diet: "Carne", teaches: [], teach: ["Aullido furioso", "Mordedura", "Carrerilla"],
      why: "El lobo más rápido. Aullido furioso sube el poder de ataque cuerpo a cuerpo de tu grupo cercano.",
      when: "Mazmorras y bandas con muchos cuerpo a cuerpo. Solo, un felino pega más.", uses: ["mazmorras"] },
    { rank: 4, n: "Escupetripas", fam: "Carroñero", lvl: 52, kind: "Raro", speed: 1.2, area: 4,
      zone: "Las Tierras Devastadas", where: "Vuela de norte a sur por el este de la zona", coords: [["Norte", 59.4, 36.0], ["Centro", 59.4, 41.4], ["Sur", 59.4, 46.6]],
      respawn: "Unas 6–8 h.",
      diet: "Pescado y carne", teaches: ["Lanzada (rango 3)"], teach: ["Chirrido desmoralizador", "Mordedura", "Zarpa"],
      why: "Rápido (1,2 s) y con Chirrido desmoralizador, que reduce el poder de ataque de los enemigos cercanos.",
      when: "Tirones de varios enemigos, élites que pegan fuerte y mazmorras sin guerrero.", uses: ["area", "mazmorras"] },
    { rank: 5, n: "Melenaniebla", fam: "Oso", lvl: 13, kind: "Raro", forever: true, speed: 1.6,
      zone: "Isla de Zephras", where: "Bajo las Ruinas de Ban'Aethal (zona nueva de Forever, niveles 1–12)", coords: [["", 60.0, 33.3]],
      respawn: "Entre 15 min y 1 h.",
      diet: "Pan, queso, pescado, fruta, hongos y carne", teaches: ["Flagelo"], teach: ["Mordedura", "Zarpa", "Carrerilla"],
      why: "Oso rápido para su familia y con Flagelo, que golpea a tres enemigos a la vez: mantiene la amenaza de todos.",
      when: "Para subir tirando de varios enemigos a niveles bajos.", uses: ["area", "leveo"] }
  ],

  steps: [
    ["Guárdala", "Deja tu mascota en el establo."],
    ["Domestica", "Con Domesticar bestia, una bestia que ya tenga la habilidad. No puede tener más nivel que tú."],
    ["Aprende", "Úsala en combate hasta que el chat te diga que has aprendido la habilidad."],
    ["Enséñasela", "Recupera tu mascota y enséñasela con Doma de bestias, gastando puntos de instrucción (suben con su nivel y su lealtad)."]
  ],

  families: [
    { n: "Jabalí", i: "ability_hunter_pet_boar", ab: "Embestir", d: "Carga contra el enemigo, lo inmoviliza 1 s y su siguiente golpe pega más.", diet: "Pan, queso, pescado, fruta, hongos y carne" },
    { n: "Lobo", i: "ability_hunter_pet_wolf", ab: "Aullido furioso", d: "Más poder de ataque cuerpo a cuerpo para tu grupo cercano durante 1 min.", diet: "Carne" },
    { n: "Felino", i: "ability_hunter_pet_cat", ab: "Acechar", d: "Sigilo a media velocidad; su primer golpe hace un 20 % más de daño.", diet: "Pescado y carne" },
    { n: "Araña", i: "ability_hunter_pet_spider", ab: "Telaraña", d: "Inmoviliza al enemigo 4 s y le hace daño de Naturaleza.", diet: "Carne" },
    { n: "Escórpido", i: "ability_hunter_pet_scorpid", ab: "Veneno de escórpido", d: "Daño de Naturaleza en el tiempo que se acumula hasta 5 veces.", diet: "Carne" },
    { n: "Tortuga", i: "ability_hunter_pet_turtle", ab: "Escudo de caparazón", d: "Un 50 % menos de daño recibido durante 12 s, atacando más lento pero más fuerte.", diet: "Pan, pescado, fruta y hongos" },
    { n: "Gorila", i: "ability_hunter_pet_gorilla", ab: "Pisotón de trueno", d: "Daño de Naturaleza a todos los enemigos a 8 m.", diet: "Pan, fruta y hongos" },
    { n: "Serpiente alada", i: "ability_hunter_pet_windserpent", ab: "Aliento de relámpagos", d: "Daño de Naturaleza a distancia que ignora la armadura.", diet: "Pan, queso y pescado" },
    { n: "Oso", i: "ability_hunter_pet_bear", ab: "Flagelo", d: "Golpea a la vez a hasta 3 enemigos cercanos.", diet: "Pan, queso, pescado, fruta, hongos y carne", fv: "Habilidad nueva en Forever" },
    { n: "Raptor", i: "ability_hunter_pet_raptor", ab: "Desgarro salvaje", d: "Hace sangrar al enemigo durante 18 s.", diet: "Carne", fv: "Habilidad nueva en Forever" },
    { n: "Hiena", i: "ability_hunter_pet_hyena", ab: "Desgarre de tendón", d: "Daño y un 50 % menos de velocidad de movimiento al enemigo.", diet: "Carne", fv: "Habilidad nueva en Forever" },
    { n: "Cangrejo", i: "ability_hunter_pet_crab", ab: "Pellizco", d: "Daño instantáneo y un 50 % menos de velocidad de movimiento al enemigo.", diet: "Pan, pescado, fruta y hongos", fv: "Habilidad nueva en Forever" },
    { n: "Crocolisco", i: "ability_hunter_pet_crocolisk", ab: "Desmembramiento", d: "Daño y menos sanación recibida por el enemigo. No se acumula con Golpe mortal.", diet: "Pescado y carne", fv: "Habilidad nueva en Forever" },
    { n: "Zancudo", i: "ability_hunter_pet_tallstrider", ab: "Nube de polvo", d: "Reduce la armadura del enemigo durante 30 s. No se acumula con Fuego feérico.", diet: "Pan, queso, fruta y hongos", fv: "Habilidad nueva en Forever" },
    { n: "Ave rapaz", i: "ability_hunter_pet_owl", ab: "¡Mío!", d: "Daño y desarma al enemigo unos segundos.", diet: "Pescado y carne", fv: "Habilidad nueva en Forever" },
    { n: "Carroñero", i: "ability_hunter_pet_vulture", ab: "Chirrido desmoralizador", d: "Daño y menos poder de ataque a los enemigos cercanos durante 30 s. No se acumula con Rugido desmoralizador.", diet: "Pescado y carne", fv: "Habilidad nueva en Forever" },
    { n: "Murciélago", i: "ability_hunter_pet_bat", ab: "Explosión sónica", d: "Daño de Naturaleza y hechizos del enemigo un 30 % más lentos durante 20 s.", diet: "Fruta y hongos", fv: "Habilidad nueva en Forever" },
    { n: "Zorro", i: "inv_misc_foxkit", ab: "Baile de timador", d: "Un 50 % más de esquiva y más velocidad de ataque durante 12 s.", diet: "Fruta y carne", fv: "Familia nueva en Forever" }
  ],

  trainer: ["Gruñido", "Gran aguante", "Armadura natural", "Resistencias"],

  /*
   * Dónde domesticar cada habilidad. `t`: [rango, nivel de la mascota, puntos de instrucción, Alianza, Horda].
   * Cada bestia: [nombre, niveles, zona]. null en Horda: la misma que en Alianza. null en ambas: aún no se sabe.
   */
  abilities: [
    { n: "Mordedura", common: true, who: "15 familias", ranks: 8, d: "Muerde al enemigo: ataque principal de casi todas las familias.", t: [
      [1, 1, 1, ["Githyiss la Vil", "5", "Teldrassil"], ["Carroñero andrajoso", "2–3", "Claros de Tirisfal"]],
      [4, 24, 10, ["Viuda sanguijuela", "24", "Los Humedales"], ["Trepamusgo gigante", "24–25", "Laderas de Trabalomas"]],
      [8, 56, 25, ["Ghostfang Alpha", "56–57", "Monte Hyjal"], null]] },
    { n: "Zarpa", common: true, who: "7 familias", ranks: 8, d: "Araña al enemigo: ataque principal de las familias sin Mordedura.", t: [
      [1, 1, 1, ["Lechuza estrígida", "5–6", "Teldrassil"], ["Trabajador escórpido", "3", "Durotar"]],
      [4, 24, 10, ["Oso viejo de Vallefresno", "25–26", "Vallefresno"], null],
      [8, 56, 25, ["Ursius", "56", "Cuna del Invierno"], null]] },
    { n: "Carrerilla", common: true, who: "14 familias", ranks: 3, d: "Un 40 % más de velocidad de movimiento durante 15 s.", t: [
      [1, 30, 15, ["Zancarena", "30–31", "Desolace"], null],
      [3, 50, 25, ["Gruñón", "50", "Las Tierras Devastadas"], null]] },
    { n: "Lanzada", common: true, who: "4 familias voladoras", ranks: 3, d: "Un 40 % más de velocidad de movimiento durante 15 s (versión de las voladoras).", t: [
      [1, 30, 15, ["Águila ratonera joven Mesa", "31–32", "Tierras Altas de Arathi"], null],
      [3, 50, 25, ["Cazador Cortezaférrea", "50–51", "Frondavil"], null]] },
    { n: "Pavor", common: true, who: "Todas las familias", ranks: 6, d: "Reduce la amenaza que genera tu mascota.", t: [
      [1, 5, 8, ["Sable de la Noche", "5–6", "Teldrassil"], ["Murciumbrío mayor", "6–7", "Claros de Tirisfal"]],
      [3, 25, 12, ["Acechador del risco", "25–26", "Las Mil Agujas"], null],
      [6, 55, 18, ["Cachorro Sable de Hielo", "55–56", "Cuna del Invierno"], null]] },
    { n: "Embestir", fam: "Jabalí", ranks: 6, t: [
      [1, 1, 5, ["Joven jabalí Cardo", "1–2", "Teldrassil"], ["Jabalí jaspeado", "1–2", "Durotar"]],
      [3, 24, 13, ["Panzallena", "24", "Montañas Crestagrana"], ["Agam'ar", "24–25", "Horado Rajacieno (mazmorra)"]],
      [6, 60, 25, ["Cerdo infestado", "60", "Tierras de la Peste del Este"], null]] },
    { n: "Aullido furioso", fam: "Lobo", ranks: 4, t: [
      [1, 10, 10, ["Coyote líder", "11–12", "Páramos de Poniente"], ["Lupo", "10–11", "Bosque de Argénteos"]],
      [2, 24, 15, ["Masadura Nicroyermo", "25–26", "Bosque del Ocaso"], ["Alfa Fangarra", "27–28", "Vallefresno"]],
      [4, 56, 25, ["Ghostfang Alpha", "56–57", "Monte Hyjal"], null]] },
    { n: "Acechar", fam: "Felino", ranks: 3, t: [
      [1, 30, 15, ["León montés", "32–33", "Montañas de Alterac"], null],
      [3, 50, 25, ["Acechador Jaguero", "50", "Vega de Tuercespina"], null]] },
    { n: "Telaraña", fam: "Araña", ranks: 5, t: [
      [1, 12, 0, ["Rondador del risco", "13–14", "Loch Modan"], ["Acechamusgo", "12–13", "Bosque de Argénteos"]],
      [3, 36, 0, ["Ermitaña Niebla Negra", "36–37", "Marjal Revolcafango"], null],
      [4, 48, 0, ["Araña de lava abrasadora", "47–49", "La Garganta de Fuego"], null],
      [5, null, null, null, null]] },
    { n: "Veneno de escórpido", fam: "Escórpido", ranks: 4, t: [
      [1, 8, 10, ["Escórpido Venocola", "9–10", "Durotar"], null],
      [2, 24, 15, ["Sacudidor Scorpashi", "30–31", "Desolace"], null],
      [4, 56, 25, ["Tnazario Latigosólido", "56–57", "Silithus"], null]] },
    { n: "Escudo de caparazón", fam: "Tortuga", ranks: 1, t: [
      [1, 20, 15, ["Quijaforte", "30–31", "Laderas de Trabalomas"], null]] },
    { n: "Pisotón de trueno", fam: "Gorila", ranks: 4, t: [
      [1, 30, 15, ["Gorila Velo de Bruma", "32–33", "Vega de Tuercespina"], null],
      [2, 40, 20, ["Gorila del Valle Velo de Bruma viejo", "40–41", "Vega de Tuercespina"], null],
      [3, 50, 25, ["Tronador de Un'Goro", "52–53", "Cráter de Un'Goro"], null],
      [4, null, null, null, null]] },
    { n: "Aliento de relámpagos", fam: "Serpiente alada", ranks: 6, t: [
      [2, 12, 5, ["Volutador descarriado", "15–16", "Los Baldíos"], null],
      [3, 24, 10, ["Serpiente nubosa", "25–26", "Las Mil Agujas"], ["Washte Pawne", "25", "Los Baldíos"]],
      [6, 60, 25, ["Vale Screamer", "60", "Feralas"], null]] },
    { n: "Flagelo", fam: "Oso", ranks: 5, t: [
      [1, 12, 0, ["Oso negro grizul", "13–14", "Loch Modan"], ["Grisoso gigante", "12–13", "Bosque de Argénteos"]],
      [3, 36, 0, ["Oso Cueracero", "41–42", "Feralas"], null],
      [5, 60, 0, ["Ursius", "56", "Cuna del Invierno"], null]] },
    { n: "Desgarro salvaje", fam: "Raptor", ranks: 5, t: [
      [1, 12, 0, ["Estridador solescama", "13–15", "Los Baldíos"], null],
      [3, 36, 0, ["Estridador Faucerroja", "36–37", "Marjal Revolcafango"], null],
      [5, 60, 0, ["Ravasaurio Pellejo Venenoso", "50–51", "Cráter de Un'Goro"], null]] },
    { n: "Desgarre de tendón", fam: "Hiena", ranks: 5, t: [
      [1, 12, 0, ["Can de manada Kolkar", "13", "Los Baldíos"], null],
      [3, 36, 0, ["Zarpósea rabiosa", "36–38", "Desolace"], null],
      [5, 60, 0, ["Matriarca hiena risitas", "60", "Las Tierras Devastadas"], null]] },
    { n: "Pellizco", fam: "Cangrejo", ranks: 5, t: [
      [1, 12, 0, ["Corremareas", "12–14", "Costa Oscura"], null],
      [3, 36, 0, ["Reptador de la arena", "36–37", "Riverglades"], null],
      [5, 60, 0, ["Methuselah Crab", "60", "Pantano de las Penas"], null]] },
    { n: "Desmembramiento", fam: "Crocolisco", ranks: 5, t: [
      [1, 12, 0, ["Crocolisco del lago", "14–15", "Loch Modan"], null],
      [3, 36, 0, ["Mentovilo secorrón", "36–37", "Marjal Revolcafango"], null],
      [4, 48, 0, ["Anciano Faucedaga", "48–49", "Marjal Revolcafango"], null],
      [5, null, null, null, null]] },
    { n: "Nube de polvo", fam: "Zancudo", ranks: 5, t: [
      [1, 12, 0, ["Zancudo del bosque", "14–16", "Costa Oscura"], ["Zancudo de llanura flotador", "12–13", "Los Baldíos"]],
      [3, 36, 0, ["Zancaalta itinerante", "37–38", "Riverglades"], null],
      [5, 60, 0, ["Zancalunas gigante", "60", "Claro de la Luna"], null]] },
    { n: "¡Mío!", fam: "Ave rapaz", ranks: 5, t: [
      [1, 10, 0, ["Noctigrito", "10", "Teldrassil"], null],
      [3, 30, 0, ["Búho de marisma", "–", "Montañas de Alterac"], null],
      [5, 50, 0, ["Hyjal Owl", "56–57", "Monte Hyjal"], null]] },
    { n: "Chirrido desmoralizador", fam: "Carroñero", ranks: 4, t: [
      [1, 8, 10, ["Desgarrador joven", "10–11", "Páramos de Poniente"], ["Aguilón garrudo", "8–10", "Mulgore"]],
      [2, 24, 15, ["Buitre de los Llanos de Sal", "32–34", "Las Mil Agujas"], null],
      [4, 56, 25, ["Zaricotl", "55", "Tierras Inhóspitas"], null]] },
    { n: "Explosión sónica", fam: "Murciélago", ranks: 5, t: [
      [1, 12, 0, ["Murciumbrío de las laderas", "12–13", "Bosque de Argénteos"], null],
      [3, 36, 0, ["Murciumbrío cacareador", "37–38", "Riverglades"], null],
      [5, 60, 0, ["Gargantuan Plaguebat", "60", "Tierras de la Peste del Este"], null]] },
    { n: "Baile de timador", fam: "Zorro", ranks: 1, t: [
      [1, 20, 0, ["Zorro gris", "22–23", "Bosque del Ocaso"], ["Zorro hojalatón", "56–57", "Monte Hyjal"]]] }
  ],

  faq: [
    { q: "¿Cuál es la mejor mascota para el Cazador en Forever?", a: "Un felino rápido. Diente partido (nivel 37, Tierras Inhóspitas) ataca cada 1,0 s; Ta'shkal (58, Monte Hyjal) igual, pero hay que invocarlo. Para empezar, El Rastrillo (10, Mulgore) ataca cada 1,2 s." },
    { q: "¿Cuántas habilidades puede tener activas mi mascota?", a: "Cuatro activas a la vez; las pasivas, todas las que quieras. Cada familia tiene además una habilidad propia que ninguna otra puede aprender." },
    { q: "¿Cómo aprende mi mascota un rango nuevo de Mordedura o Zarpa?", a: "Domestica una bestia que ya lo tenga, úsala en combate hasta aprenderlo y enséñaselo a tu mascota con Doma de bestias. Vale la pena buscar el siguiente rango cada 8–10 niveles." },
    { q: "¿Qué cambió en diciembre?", a: "El 8 de diciembre las mascotas pasaron a hacer un 20 % menos de daño y a tener un 25 % más de vida." }
  ]
};
