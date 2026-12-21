/*
 * Pícaro en WoW: Forever: datos de clase, árboles de talentos y habilidades del instructor.
 * Talentos: filas, columnas, rangos y requisitos de la calculadora de Wowhead (cliente 1.60.1, diciembre de 2026); las
 * descripciones, resumidas de metabot.gg y zockify.com.
 * Repartos (revisados el 19 de diciembre de 2026 con Icy Veins, Wowhead, Forever Hispano, ConquestCapped y WoW Forever Tools):
 *   - Asesinato (31/15/5), Icy Veins, 30 de noviembre.
 *   - Combate (16/35/0), Wowhead, 2 de diciembre.
 *   - Sutileza (12/8/31), Wowhead, 18 de diciembre.
 * Instructor: lista de hechizos de Forever de method.gg.
 */
(function () {
  "use strict";
  var WF = window.WF;
  WF.classes = WF.classes || {}; WF.talentTrees = WF.talentTrees || {}; WF.trainer = WF.trainer || {};

  WF.classes.picaro = {
    name: "Pícaro",
    icon: "classicon_rogue",
    races: ["humano", "enano", "elfo", "gnomo", "sky_a", "orco", "nomuerto", "trol", "sky_h"],
    defaultChar: { faction: "horda", race: "nomuerto" },
    defaultSpec: "combate",
    talentSource: "Árboles de Forever (cliente 1.60.1, diciembre de 2026), contrastados con la calculadora de Wowhead: filas, columnas, rangos y requisitos coinciden.",
    changes: [
      { t: "Pinchazo", d: "Habilidad nueva a nivel 24: golpe rápido que no falla, cuesta 5 de Energía y te devuelve 15 (25 en el rango 2). 10 s de reutilización." },
      { t: "Al acecho", d: "Nueva a nivel 18: fuera de combate y con la Energía llena, tu siguiente habilidad cuesta menos." },
      { t: "Energía continua", d: "La Energía se regenera de forma continua, no a golpes cada 2 s." },
      { t: "Puntos de combo", d: "Se quedan en el objetivo anterior aunque cambies de objetivo." },
      { t: "Hachas", d: "Ya puedes llevar hachas de una mano." },
      { t: "Venenos", d: "Más cargas, y conviven con piedras de afilar en la misma arma. Por un error, de momento se ligan al recogerlos." },
      { t: "Aporrear y Distraer", d: "Aporrear ya no rompe tu Sigilo; Distraer reduce la detección de Sigilo de los enemigos 10 s." },
      { t: "Talentos nuevos", d: "Mutilar, Ponzoña, Salpicadura de sangre, Destello de acero, Tajo y corte, Cuchillo de bota y Marca de la muerte, entre otros. Desaparecen las especializaciones por arma." }
    ],
    faq: [
      { q: "¿Qué rama uso para subir de nivel con el Pícaro?", a: "Combate con espadas, hachas o mazas: Golpe siniestro, Pinchazo, Respuesta a 22 y Aluvión de acero a 32. Es la más cómoda." },
      { q: "¿Cuándo consigo los venenos?", a: "Con la misión de clase de nivel 20. Después, Veneno instantáneo en las dos armas y Veneno mortal en la secundaria desde 30." },
      { q: "¿Qué es Pinchazo?", a: "Una habilidad nueva de nivel 24: golpe barato que no falla, genera puntos de combo y te devuelve Energía. Úsalo cada 10 s." },
      { q: "¿Cuántos puntos de talento tengo a nivel 60?", a: "51: el primero a nivel 10 y luego uno por nivel. Cada fila pide 5 puntos más en ese árbol." }
    ],
    milestones: [
      { lvl: 10, t: "Hacer picadillo y Aporrear", d: "Más velocidad de ataque y tu primer control: en Forever Aporrear no rompe el Sigilo." },
      { lvl: 18, t: "Al acecho y Emboscada", d: "Abre desde Sigilo con la Energía llena." },
      { lvl: 20, t: "Venenos", d: "Misión de clase de nivel 20: aprendes a preparar venenos." },
      { lvl: 24, t: "Pinchazo", d: "Habilidad nueva de Forever: úsala en cada reutilización." },
      { lvl: 30, t: "Golpe en los riñones y Veneno mortal", d: "Tu aturdimiento con puntos de combo y el veneno para la mano secundaria." },
      { lvl: 60, t: "Equipo previo a banda", d: "Set de mazmorra Sombras, piezas de demosaurio, Mano de la justicia y Amplitud de Puño Negro." }
    ],
    gear: [
      { from: 1, to: 10, items: [
        { n: "Dos armas de una mano del vendedor", q: "c", s: "Una mano", src: "Vendedor de armas de tu ciudad", note: "La más lenta en la mano principal." },
        { n: "Piezas verdes «del Mono»", s: "Cualquiera", src: "Subasta o botín", note: "Agilidad y Aguante." }
      ]},
      { from: 10, to: 20, items: [
        { n: "Púa cruel", q: "r", en: "Cruel Barb", s: "Una mano", specs: ["combate"], src: "Minas de la Muerte (Edwin VanCleef)", note: "Espada para la mano principal." },
        { n: "Set Defias Ennegrecido", q: "u", en: "Blackened Defias", s: "Cuero", src: "Minas de la Muerte", note: "Cuero con Agilidad; varias piezas en la misma mazmorra." },
        { n: "Daga lenta para la mano principal", specs: ["asesinato", "sutileza"], s: "Daga", src: "Subasta o botín", note: "Puñalada y Mutilar escalan con el daño de la daga." }
      ]},
      { from: 20, to: 30, items: [
        { n: "Recompensas de Castillo de Colmillo Oscuro", q: "r", s: "Varias", src: "Castillo de Colmillo Oscuro", note: "Revisa las misiones de la mazmorra: dan equipo azul." },
        { n: "Cuero «del Mono»", s: "Cuero", src: "Subasta", note: "La Agilidad te da poder de ataque, crítico y esquiva." },
        { specs: ["combate"], n: "Colmillo oscuro", q: "r", en: "Shadowfang", s: "Espada de una mano", src: "Castillo de Colmillo Oscuro (botín raro de la mazmorra)", note: "Espada lenta con daño de Sombras extra: buena mano principal." }
      ]},
      { from: 30, to: 40, items: [
        { n: "Armas de una mano del Monasterio Escarlata", q: "r", s: "Una mano", src: "Monasterio Escarlata", note: "La mazmorra del tramo: repite el Armería y la Catedral." },
        { n: "Arma rápida para la mano secundaria", specs: ["combate"], s: "Una mano", src: "Subasta", note: "Más golpes, más venenos aplicados." }
      ]},
      { from: 40, to: 50, items: [
        { n: "Anillo Piedra Negra", q: "r", en: "Blackstone Ring", s: "Anillo", src: "Maraudon (Princesa Theradras)", note: "Poder de ataque, golpe y Aguante." },
        { n: "Cuero «del Mono» de nivel 40+", s: "Cuero", src: "Subasta y mazmorras", note: "Busca golpe hasta llegar a un 5 %." }
      ]},
      { from: 50, to: 60, items: [
        { n: "Polainas y guanteletes de demosaurio", q: "u", en: "Devilsaur set", s: "Cuero", src: "Peletería con cuero de Un'Goro", note: "Se siguen usando a nivel 60 por el golpe." },
        { n: "Set Sombras", q: "r", en: "Shadowcraft Armor", s: "Set de mazmorra", src: "Roca Negra, Scholomance, Stratholme", note: "Tu set de mazmorra." },
        { n: "Mano de la justicia", q: "r", en: "Hand of Justice", s: "Abalorio", src: "Profundidades de Roca Negra", note: "Ataques adicionales." },
        { n: "Amplitud de Puño Negro", q: "r", en: "Blackhand's Breadth", s: "Abalorio", src: "Cumbre de Roca Negra superior (Drakkisath)", note: "Crítico." }
      ]}
    ],
    specs: {
      asesinato: {
        name: "Asesinato", tree: 0, icon: "ability_rogue_eviscerate", summary: "Dagas, venenos y Mutilar",
        intro: "Dagas en las dos manos y venenos: Malicia y Despiadado primero, Letalidad a 22, Sangre fría a 25, Ponzoña a 30, Sellar el destino a 37 y Mutilar a 40. Después, Oportunidad en Sutileza y Golpe de gracia y Precisión en Combate. Es más lenta antes de los venenos (20) y brilla desde 30.",
        source: { n: "Icy Veins", d: "30 de noviembre de 2026" },
        keys: ["Malicia", "Venenos viles", "Ponzoña", "Mutilar"],
        talents: [
          [10, 11, "Ataques sin remordimiento", "2/2", "Asesinato"],
          [12, 14, "Malicia", "3/5", "Asesinato"],
          [15, 17, "Despiadado", "3/3", "Asesinato"],
          [18, 19, "Malicia", "5/5", "Asesinato"],
          [20, 20, "Salpicadura de sangre", "1/1", "Asesinato"],
          [21, 22, "Letalidad", "2/2", "Asesinato"],
          [23, 24, "Hacer picadillo mejorado", "2/3", "Asesinato"],
          [25, 25, "Sangre fría", "1/1", "Asesinato"],
          [26, 29, "Venenos viles", "4/5", "Asesinato"],
          [30, 30, "Ponzoña", "1/1", "Asesinato"],
          [31, 34, "Golpes implacables", "4/5", "Asesinato"],
          [35, 37, "Sellar el destino", "3/3", "Asesinato"],
          [38, 38, "Golpes implacables", "5/5", "Asesinato"],
          [39, 39, "Venenos viles", "5/5", "Asesinato"],
          [40, 40, "Mutilar", "1/1", "Asesinato"],
          [41, 45, "Oportunidad", "5/5", "Sutileza"],
          [46, 48, "Golpe de gracia", "3/3", "Combate"],
          [49, 50, "Reflejos relámpago", "2/5", "Combate"],
          [51, 53, "Precisión", "3/3", "Combate"],
          [54, 56, "Heridas punzantes", "3/3", "Combate"],
          [57, 58, "Compostura", "2/2", "Combate"],
          [59, 60, "Resistencia", "2/2", "Combate"]
        ],
        keyTalents: [
          { tree: "Asesinato", t: "Malicia y Letalidad", d: "Más crítico y críticos más fuertes con todos tus golpes." },
          { tree: "Asesinato", t: "Salpicadura de sangre y Hacer picadillo mejorado", d: "Ruptura, Garrote y Hacer picadillo duran más: menos remates repetidos." },
          { tree: "Asesinato", t: "Venenos viles y Ponzoña", d: "Tus venenos pegan más y, tras Pinchazo, se aplican más a menudo." },
          { tree: "Asesinato", t: "Golpes implacables y Sellar el destino", d: "Energía de vuelta con los remates y un punto de combo extra con cada crítico." },
          { tree: "Asesinato", t: "Mutilar", d: "Golpe con las dos dagas que da 2 puntos de combo y pega más a objetivos envenenados." },
          { tree: "Sutileza", t: "Oportunidad", d: "Mutilar, Puñalada y Emboscada, hasta un 20 % más fuertes." }
        ],
        flexTalents: [
          { t: "Gubia mejorada en vez de Ataques sin remordimiento", when: "Si usas Gubia para recolocarte detrás del enemigo." },
          { t: "Golpe en los riñones mejorado", when: "En grupo o JcJ, para que el objetivo aturdido reciba más daño." },
          { t: "Venenos mejorados", when: "Si tu arma secundaria es lenta y los venenos no saltan." }
        ],
        stats: [
          { stat: "Agilidad", note: "Poder de ataque, crítico y esquiva." },
          { stat: "Daño de la daga principal", note: "Puñalada, Emboscada y Mutilar escalan con ella." },
          { stat: "Golpe", note: "Con dos armas fallas mucho: hasta el tope, por delante del crítico." },
          { stat: "Crítico", note: "Activa Sellar el destino." },
          { stat: "Poder de ataque", note: "Daño de todos los golpes." }
        ],
        route: [
          { from: 1, to: 19, text: "Golpe siniestro con la daga hasta tener Emboscada; abre desde Sigilo y remata con Eviscerar." },
          { from: 20, to: 29, text: "Haz la misión de venenos: Veneno instantáneo en las dos dagas." },
          { from: 30, to: 39, text: "Veneno mortal en la secundaria. Pinchazo para activar Ponzoña antes de los golpes fuertes." },
          { from: 40, to: 60, text: "Mutilar es tu generador de combo: Hacer picadillo y Ruptura para gastarlos." }
        ],
        tips: [
          { from: 1, to: 29, list: ["Puñalada solo desde la espalda: déjala para cuando el enemigo te mira a otro lado.", "Vende pieles y botín: los venenos cuestan dinero."] },
          { from: 30, to: 60, list: ["Pinchazo antes de Mutilar para aprovechar Ponzoña.", "Golpe en los riñones con 5 puntos para élites."] }
        ]
      },
      combate: {
        name: "Combate", tree: 1, icon: "ability_backstab", summary: "Espadas o mazas, Aluvión de acero: la más cómoda",
        intro: "Golpe siniestro con espadas, hachas o mazas: Golpes eficientes y Golpe de gracia primero, Desvío y Respuesta a 22 para aguantar mejor, Agresión, Aluvión de acero a 32 y Subidón de adrenalina a 42. Después, Asesinato para crítico, Hacer picadillo mejorado y Sangre fría a 60. Es la rama más cómoda para subir.",
        source: { n: "Wowhead", d: "2 de diciembre de 2026" },
        keys: ["Golpes eficientes", "Golpe de gracia", "Aluvión de acero", "Subidón de adrenalina"],
        talents: [
          [10, 11, "Golpes eficientes", "2/2", "Combate"],
          [12, 13, "Ataques sin remordimiento", "2/2", "Asesinato"],
          [14, 16, "Golpe de gracia", "3/3", "Combate"],
          [17, 18, "Precisión", "2/3", "Combate"],
          [19, 21, "Desvío", "3/3", "Combate"],
          [22, 22, "Respuesta", "1/1", "Combate"],
          [23, 24, "Compostura", "2/2", "Combate"],
          [25, 25, "Precisión", "3/3", "Combate"],
          [26, 26, "Resistencia", "1/2", "Combate"],
          [27, 28, "Pericia con armas", "2/2", "Combate"],
          [29, 31, "Agresión", "3/3", "Combate"],
          [32, 32, "Aluvión de acero", "1/1", "Combate"],
          [33, 34, "Especialización en doble empuñadura", "2/2", "Combate"],
          [35, 35, "Ejecución impecable", "1/1", "Combate"],
          [36, 36, "Tajo y corte", "1/5", "Combate"],
          [37, 41, "Destello de acero", "5/5", "Combate"],
          [42, 42, "Subidón de adrenalina", "1/1", "Combate"],
          [43, 46, "Tajo y corte", "5/5", "Combate"],
          [47, 49, "Malicia", "3/5", "Asesinato"],
          [50, 52, "Hacer picadillo mejorado", "3/3", "Asesinato"],
          [53, 54, "Malicia", "5/5", "Asesinato"],
          [55, 56, "Vigor", "2/2", "Asesinato"],
          [57, 58, "Letalidad", "2/2", "Asesinato"],
          [59, 59, "Despiadado", "1/3", "Asesinato"],
          [60, 60, "Sangre fría", "1/1", "Asesinato"]
        ],
        keyTalents: [
          { tree: "Combate", t: "Golpes eficientes", d: "Golpe siniestro cuesta 6 de Energía menos: más golpes por combate." },
          { tree: "Combate", t: "Desvío y Respuesta", d: "Paras más y, tras parar, respondes con un golpe del 150 % que desarma." },
          { tree: "Combate", t: "Golpe de gracia y Agresión", d: "Eviscerar y Golpe siniestro pegan bastante más." },
          { tree: "Combate", t: "Aluvión de acero", d: "Más velocidad y un golpe extra a un enemigo cercano durante 15 s." },
          { tree: "Combate", t: "Destello de acero y Subidón de adrenalina", d: "Pinchazo devuelve más Energía y, desde 42, el doble de Energía durante 15 s." },
          { tree: "Asesinato", t: "Malicia, Hacer picadillo mejorado y Letalidad", d: "Críticos más frecuentes y más fuertes, y Hacer picadillo casi permanente." }
        ],
        flexTalents: [
          { t: "Cambiar talentos a 20", when: "Wowhead lo propone para llegar a Respuesta cuanto antes, ya que los primeros puntos se reparten entre dos árboles." },
          { t: "Sprint mejorado", when: "Si haces JcJ o huyes a menudo de tirones malos." },
          { t: "Patada mejorada", when: "Para silenciar lanzadores en mazmorras." }
        ],
        stats: [
          { stat: "Agilidad", note: "Poder de ataque, crítico y esquiva." },
          { stat: "Daño del arma principal", note: "Golpe siniestro escala con el arma: lenta y fuerte en la principal." },
          { stat: "Golpe", note: "Con dos armas, tu estadística más valiosa hasta el tope." },
          { stat: "Crítico", note: "Más daño con Golpe siniestro y Eviscerar." },
          { stat: "Aguante", note: "Recibes golpes de frente." }
        ],
        route: [
          { from: 1, to: 19, text: "Golpe siniestro y Eviscerar; Hacer picadillo desde 10 en enemigos que duran." },
          { from: 20, to: 31, text: "Misión de venenos a 20: Veneno instantáneo en las dos armas. Respuesta desde 22 cada vez que pares y Pinchazo desde 24." },
          { from: 32, to: 60, text: "Aluvión de acero para dos enemigos y, desde 42, Subidón de adrenalina para élites y tirones malos." }
        ],
        tips: [
          { from: 1, to: 23, list: ["Abre con Golpe bajo o Emboscada cuando los tengas.", "Si eres de la Horda, guarda una daga para Emboscada."] },
          { from: 24, to: 60, list: ["Pinchazo cada 10 s: es Energía gratis.", "Veneno mortal en la mano secundaria desde 30.", "Esfumarse te saca de un mal tirón."] }
        ]
      },
      sutileza: {
        name: "Sutileza", tree: 2, icon: "ability_stealth", summary: "Sigilo, Hemorragia y Marca de la muerte",
        intro: "Aperturas desde Sigilo y control: Oportunidad, Trabajo sucio y Camuflaje primero, Premeditación a 23, Golpe fantasmal a 25, Hemorragia a 30, Preparación a 31 y Marca de la muerte a 40. Después, Golpe de gracia en Combate y Malicia en Asesinato. Va muy bien en JcJ; para subir es más lenta que Combate.",
        source: { n: "Wowhead", d: "18 de diciembre de 2026" },
        keys: ["Oportunidad", "Hemorragia", "Cuchillo de bota", "Marca de la muerte"],
        talents: [
          [10, 14, "Oportunidad", "5/5", "Sutileza"],
          [15, 16, "Trabajo sucio", "2/2", "Sutileza"],
          [17, 19, "Camuflaje", "3/3", "Sutileza"],
          [20, 22, "Hojas dentadas", "3/3", "Sutileza"],
          [23, 23, "Premeditación", "1/1", "Sutileza"],
          [24, 24, "Iniciativa", "1/3", "Sutileza"],
          [25, 25, "Golpe fantasmal", "1/1", "Sutileza"],
          [26, 27, "Iniciativa", "3/3", "Sutileza"],
          [28, 29, "Escurridizo", "2/2", "Sutileza"],
          [30, 30, "Hemorragia", "1/1", "Sutileza"],
          [31, 31, "Preparación", "1/1", "Sutileza"],
          [32, 33, "Trucos sucios", "2/2", "Sutileza"],
          [34, 34, "Huida rápida", "1/2", "Sutileza"],
          [35, 39, "Cuchillo de bota", "5/5", "Sutileza"],
          [40, 40, "Marca de la muerte", "1/1", "Sutileza"],
          [41, 43, "Golpe de gracia", "3/3", "Combate"],
          [44, 48, "Malicia", "5/5", "Asesinato"],
          [49, 51, "Despiadado", "3/3", "Asesinato"],
          [52, 53, "Ataques sin remordimiento", "2/2", "Asesinato"],
          [54, 54, "Salpicadura de sangre", "1/1", "Asesinato"],
          [55, 56, "Golpes eficientes", "2/2", "Combate"],
          [57, 59, "Precisión", "3/3", "Combate"],
          [60, 60, "Letalidad", "1/2", "Asesinato"]
        ],
        keyTalents: [
          { tree: "Sutileza", t: "Oportunidad y Trabajo sucio", d: "Aperturas desde Sigilo más fuertes y baratas, y Garrote ya no pide estar a la espalda." },
          { tree: "Sutileza", t: "Camuflaje", d: "Te mueves más rápido en Sigilo: menos tiempo perdido entre enemigos." },
          { tree: "Sutileza", t: "Premeditación, Iniciativa y Golpe fantasmal", d: "Empiezas con puntos de combo y, desde 25, repites la apertura en pleno combate." },
          { tree: "Sutileza", t: "Hemorragia y Hojas dentadas", d: "Generador de combo con cualquier arma, sangrados más fuertes y menos armadura enemiga." },
          { tree: "Sutileza", t: "Cuchillo de bota y Marca de la muerte", d: "Pinchazo da 2 puntos de combo y, desde 40, un remate que guarda daño y lo descarga a los 6 s." },
          { tree: "Asesinato", t: "Malicia y Despiadado", d: "Más crítico y puntos de combo para el siguiente enemigo." }
        ],
        flexTalents: [
          { t: "Subir como Combate y cambiar a 18 o a 30", when: "Wowhead recomienda cambiar los talentos en uno de esos dos niveles, porque los primeros niveles de Sutileza son lentos." },
          { t: "Emboscada mejorada", when: "Si llevas daga y abres siempre con Emboscada." },
          { t: "Maestro del engaño", when: "Si quieres pasar sin que te vean entre enemigos de más nivel." }
        ],
        stats: [
          { stat: "Agilidad", note: "Poder de ataque, crítico y esquiva." },
          { stat: "Daño del arma principal", note: "Emboscada y Hemorragia escalan con el arma (Hemorragia más con daga)." },
          { stat: "Golpe", note: "Que la apertura no falle." },
          { stat: "Crítico", note: "Más daño en la apertura." },
          { stat: "Aguante", note: "Para aguantar cuando se acaba el Sigilo." }
        ],
        route: [
          { from: 1, to: 22, text: "Abre siempre desde Sigilo: Golpe bajo o Garrote, y remata con Eviscerar. Misión de venenos a 20." },
          { from: 23, to: 29, text: "Premeditación antes de abrir para empezar con puntos de combo; Golpe fantasmal para repetir la apertura." },
          { from: 30, to: 60, text: "Hemorragia como generador y Marca de la muerte desde 40 para los remates." }
        ],
        tips: [
          { from: 1, to: 29, list: ["Con Trabajo sucio, Garrote se puede usar de frente.", "Aporrear ya no rompe el Sigilo: controla a uno y abre con el otro."] },
          { from: 30, to: 60, list: ["Preparación reinicia Esfumarse, Sprint y Evasión: tu segunda vida.", "Cuchillo de bota hace que Pinchazo dé 2 puntos de combo."] }
        ]
      }
    }
  };

  WF.talentTrees.picaro = [
    { id: "assa", name: "Asesinato", talents: [
      { id: "a1", n: "Gubia mejorada", en: "Improved Gouge", r: 0, c: 0, max: 3, i: "ability_gouge", fv: "cambia", d: "Gubia dura hasta 1,5 s más. Antes estaba en Combate." },
      { id: "a2", n: "Ataques sin remordimiento", en: "Remorseless Attacks", r: 0, c: 1, max: 2, i: "ability_fiegndead", d: "Tras matar a un enemigo, tu siguiente golpe tiene más crítico durante 20 s." },
      { id: "a3", n: "Malicia", en: "Malice", r: 0, c: 2, max: 5, i: "ability_racial_bloodrage", d: "Hasta un 5 % más de crítico con ataques y venenos." },
      { id: "a4", n: "Despiadado", en: "Ruthlessness", r: 1, c: 0, max: 3, i: "ability_druid_disembowel", d: "Tus remates pueden darte un punto de combo para el siguiente objetivo." },
      { id: "a5", n: "Exponer armadura mejorado", en: "Improved Expose Armor", r: 1, c: 1, max: 2, i: "ability_warrior_riposte", fv: "cambia", d: "Exponer armadura cuesta menos y, a 5 puntos de combo, te devuelve uno." },
      { id: "a6", n: "Hacer picadillo mejorado", en: "Improved Slice and Dice", r: 1, c: 3, max: 3, i: "ability_rogue_slicedice", d: "Hacer picadillo dura hasta un 45 % más." },
      { id: "a7", n: "Vigor", en: "Vigor", r: 2, c: 0, max: 2, i: "spell_nature_earthbindtotem", fv: "cambia", d: "Hasta 10 de Energía máxima más." },
      { id: "a8", n: "Salpicadura de sangre", en: "Blood Splatter", r: 2, c: 1, max: 1, i: "ability_rogue_rupture", fv: "nuevo", d: "Ruptura dura 6 s más y Garrote, 9 s más." },
      { id: "a9", n: "Letalidad", en: "Lethality", r: 2, c: 2, max: 2, i: "ability_criticalstrike", req: "a3", fv: "cambia", d: "Los críticos de Golpe siniestro, Puñalada, Mutilar, Hemorragia y otros golpes hacen hasta un 20 % más de daño." },
      { id: "a10", n: "Sangre fría", en: "Cold Blood", r: 3, c: 1, max: 1, i: "spell_ice_lament", fv: "cambia", d: "Tu siguiente golpe o Eviscerar es crítico seguro." },
      { id: "a11", n: "Venenos viles", en: "Vile Poisons", r: 3, c: 0, max: 5, i: "ability_rogue_feigndeath", fv: "cambia", d: "Tus venenos hacen hasta un 20 % más de daño." },
      { id: "a12", n: "Venenos mejorados", en: "Improved Poisons", r: 3, c: 2, max: 5, i: "ability_poisons", d: "Tus venenos se aplican más a menudo y a veces no gastan carga." },
      { id: "a13", n: "Golpes implacables", en: "Relentless Strikes", r: 4, c: 0, max: 5, i: "ability_warrior_decisivestrike", fv: "cambia", d: "Tus remates pueden devolverte 25 de Energía según los puntos de combo." },
      { id: "a14", n: "Ponzoña", en: "Venom", r: 4, c: 1, max: 1, i: "inv_sword_31", fv: "nuevo", d: "Tras Pinchazo, tus venenos hacen un 30 % más de daño y se aplican más durante 6 s." },
      { id: "a15", n: "Golpe en los riñones mejorado", en: "Improved Kidney Shot", r: 4, c: 2, max: 2, i: "ability_rogue_kidneyshot", fv: "cambia", d: "El objetivo de Golpe en los riñones recibe hasta un 10 % más de daño de tus ataques y venenos." },
      { id: "a16", n: "Sellar el destino", en: "Seal Fate", r: 5, c: 2, max: 3, i: "spell_shadow_chilltouch", fv: "cambia", d: "Los críticos de tus generadores de combo pueden darte un punto extra (casi siempre con 3 puntos)." },
      { id: "a17", n: "Mutilar", en: "Mutilate", r: 6, c: 1, max: 1, i: "ability_rogue_deadlybrew", req: "a14", fv: "nuevo", d: "Golpe con las dos armas que da 2 puntos de combo; un 50 % más de daño contra objetivos envenenados." }
    ]},
    { id: "combat", name: "Combate", talents: [
      { id: "c1", n: "Golpe de gracia", en: "Coup de Grace", r: 0, c: 0, max: 3, i: "ability_rogue_eviscerate", fv: "cambia", d: "Eviscerar hace hasta un 20 % más de daño. Antes era Eviscerar mejorado." },
      { id: "c2", n: "Golpes eficientes", en: "Efficient Strikes", r: 0, c: 1, max: 2, i: "spell_shadow_ritualofsacrifice", fv: "cambia", d: "Golpe siniestro y Hemorragia cuestan hasta 6 de Energía menos." },
      { id: "c3", n: "Reflejos relámpago", en: "Lightning Reflexes", r: 0, c: 2, max: 5, i: "spell_nature_invisibilty", d: "Hasta un 5 % más de esquiva." },
      { id: "c4", n: "Heridas punzantes", en: "Puncturing Wounds", r: 1, c: 0, max: 3, i: "ability_backstab", fv: "nuevo", d: "Más crítico con Puñalada y Mutilar; Puñalada puede dar un punto de combo extra." },
      { id: "c5", n: "Desvío", en: "Deflection", r: 1, c: 1, max: 3, i: "ability_parry", fv: "cambia", d: "Hasta un 6 % más de parada." },
      { id: "c6", n: "Precisión", en: "Precision", r: 1, c: 2, max: 3, i: "ability_marksmanship", fv: "cambia", d: "Hasta un 3 % más de golpe." },
      { id: "c7", n: "Sprint mejorado", en: "Improved Sprint", r: 1, c: 3, max: 2, i: "ability_rogue_sprint", fv: "cambia", d: "Sprint puede quitarte los efectos de lentitud." },
      { id: "c8", n: "Resistencia", en: "Endurance", r: 2, c: 0, max: 2, i: "spell_shadow_shadowward", d: "Sprint y Evasión se reutilizan hasta un 60 % antes." },
      { id: "c9", n: "Respuesta", en: "Riposte", r: 2, c: 1, max: 1, i: "ability_warrior_challange", req: "c5", d: "Tras parar, golpe del 150 % del arma que desarma al enemigo." },
      { id: "c10", n: "Compostura", en: "Composure", r: 2, c: 3, max: 2, i: "ability_rogue_fleetfooted", fv: "nuevo", d: "Al acecho te ahorra hasta 10 de Energía más." },
      { id: "c11", n: "Patada mejorada", en: "Improved Kick", r: 3, c: 0, max: 2, i: "ability_kick", d: "Patada puede silenciar al objetivo 2 s." },
      { id: "c12", n: "Ejecución impecable", en: "Flawless Execution", r: 3, c: 1, max: 1, i: "inv_sword_35", fv: "nuevo", d: "Eviscerar cuesta 15 de Energía menos." },
      { id: "c13", n: "Pericia con armas", en: "Weapon Expertise", r: 3, c: 2, max: 2, i: "spell_holy_blessingofstrength", req: "c6", fv: "cambia", d: "Hasta un 2 % menos de probabilidad de que esquiven o paren tus ataques." },
      { id: "c14", n: "Agresión", en: "Aggression", r: 3, c: 3, max: 3, i: "ability_racial_avatar", fv: "cambia", d: "Golpe siniestro y Eviscerar hacen hasta un 30 % más de daño." },
      { id: "c15", n: "Especialización en doble empuñadura", en: "Dual Wield Specialization", r: 4, c: 0, max: 2, i: "ability_dualwield", fv: "cambia", d: "Más daño con la mano secundaria." },
      { id: "c16", n: "Aluvión de acero", en: "Blade Flurry", r: 4, c: 1, max: 1, i: "ability_warrior_punishingblow", d: "Un 20 % más de velocidad de ataque y tus golpes alcanzan a un enemigo cercano durante 15 s." },
      { id: "c17", n: "Tajo y corte", en: "Hack and Slash", r: 4, c: 2, max: 5, i: "inv_sword_27", fv: "cambia", d: "Bonificación según el arma: hachas y espadas, ataques adicionales; dagas y armas de puño, crítico; mazas, ignoran armadura." },
      { id: "c18", n: "Destello de acero", en: "Flash of Steel", r: 5, c: 2, max: 5, i: "ability_rogue_restlessblades", fv: "nuevo", d: "Pinchazo te devuelve hasta 15 de Energía más y se reutiliza hasta 2 s antes." },
      { id: "c19", n: "Subidón de adrenalina", en: "Adrenaline Rush", r: 6, c: 1, max: 1, i: "spell_shadow_shadowworddominate", req: "c16", fv: "cambia", d: "El doble de regeneración de Energía durante 15 s." }
    ]},
    { id: "sub", name: "Sutileza", talents: [
      { id: "s1", n: "Montaje", en: "Setup", r: 0, c: 0, max: 3, i: "spell_nature_mirrorimage", fv: "cambia", d: "Al esquivar o resistir un ataque puedes ganar un punto de combo." },
      { id: "s2", n: "Maestro del engaño", en: "Master of Deception", r: 0, c: 1, max: 3, i: "spell_shadow_charm", fv: "cambia", d: "Los enemigos te detectan en Sigilo como si tuvieras más nivel." },
      { id: "s3", n: "Oportunidad", en: "Opportunity", r: 0, c: 2, max: 5, i: "ability_warrior_warcry", d: "Puñalada, Garrote, Emboscada y Mutilar hacen hasta un 20 % más de daño." },
      { id: "s4", n: "Trabajo sucio", en: "Dirty Deeds", r: 1, c: 0, max: 2, i: "spell_shadow_summonsuccubus", fv: "cambia", d: "Golpe bajo y Garrote cuestan hasta 20 de Energía menos, y Garrote ya no pide estar a la espalda." },
      { id: "s5", n: "Camuflaje", en: "Camouflage", r: 1, c: 1, max: 3, i: "ability_stealth", fv: "cambia", d: "Te mueves más rápido en Sigilo y se reutiliza antes." },
      { id: "s6", n: "Emboscada mejorada", en: "Improved Ambush", r: 1, c: 2, max: 3, i: "ability_rogue_ambush", fv: "cambia", d: "Emboscada tiene hasta un 45 % más de crítico." },
      { id: "s7", n: "Trucos sucios", en: "Dirty Tricks", r: 1, c: 3, max: 2, i: "ability_sap", fv: "nuevo", d: "Aporrear y Ceguera cuestan menos Energía." },
      { id: "s8", n: "Iniciativa", en: "Initiative", r: 2, c: 0, max: 3, i: "spell_shadow_fumble", d: "Emboscada, Garrote y Golpe bajo pueden darte un punto de combo extra." },
      { id: "s9", n: "Premeditación", en: "Premeditation", r: 2, c: 1, max: 1, i: "spell_shadow_possession", fv: "cambia", d: "Pon 2 puntos de combo en el objetivo antes de abrir." },
      { id: "s10", n: "Hojas dentadas", en: "Serrated Blades", r: 2, c: 2, max: 3, i: "inv_sword_17", fv: "cambia", d: "Tus ataques ignoran armadura y Ruptura hace hasta un 30 % más de daño." },
      { id: "s11", n: "Escurridizo", en: "Elusiveness", r: 3, c: 0, max: 2, i: "spell_magic_lesserinvisibilty", fv: "cambia", d: "Esfumarse y Ceguera se reutilizan hasta 90 s antes." },
      { id: "s12", n: "Golpe fantasmal", en: "Ghostly Strike", r: 3, c: 1, max: 1, i: "spell_shadow_curse", d: "Golpe tras el que puedes usar Emboscada o Garrote sin Sigilo durante 7 s (dato de un resumen de metabot)." },
      { id: "s13", n: "Sentidos agudizados", en: "Heightened Senses", r: 4, c: 0, max: 2, i: "ability_ambush", d: "Detectas mejor el Sigilo y te alcanzan menos hechizos y ataques a distancia." },
      { id: "s14", n: "Preparación", en: "Preparation", r: 4, c: 1, max: 1, i: "spell_shadow_antishadow", d: "Reinicia la reutilización de tus otras habilidades de Pícaro." },
      { id: "s15", n: "Hemorragia", en: "Hemorrhage", r: 4, c: 2, max: 1, i: "spell_shadow_lifedrain", req: "s10", fv: "cambia", d: "Golpe que da un punto de combo y hace que Ruptura y Garrote peguen un 40 % más durante 15 s. Más daño con daga." },
      { id: "s16", n: "Huida rápida", en: "Quick Getaway", r: 3, c: 3, max: 2, i: "ability_rogue_blackjack", req: "s7", fv: "nuevo", d: "Aporrear afecta a un objetivo más y, tras aporrear, corres un 30 % más rápido 3 s." },
      { id: "s17", n: "Cuchillo de bota", en: "Boot Knife", r: 5, c: 2, max: 5, i: "inv_sword_32", fv: "nuevo", d: "Pinchazo da 2 puntos de combo; con 5 puntos, además genera Energía y tu siguiente remate cuesta 10 menos." },
      { id: "s18", n: "Marca de la muerte", en: "Death Mark", r: 6, c: 1, max: 1, i: "ability_creature_cursed_02", req: "s14", fv: "nuevo", d: "Remate de 25 de Energía que guarda daño por punto de combo y lo descarga a los 6 s. 10 s de reutilización." }
    ]}
  ];

  WF.trainer.picaro = {
    info: {
      stealth: { n: "Sigilo", en: "Stealth", i: "ability_stealth", p: "clave", d: "Te vuelves invisible y te mueves más despacio. Abre los combates desde aquí." },
      evis: { n: "Eviscerar", en: "Eviscerate", i: "ability_rogue_eviscerate", p: "clave", d: "Remate que gasta los puntos de combo en daño." },
      picklock: { n: "Forzar cerradura", en: "Pick Lock", i: "spell_nature_moonkey", p: "opcional", d: "Abre cerraduras y cofres." },
      ss: { n: "Golpe siniestro", en: "Sinister Strike", i: "spell_shadow_ritualofsacrifice", p: "clave", sp: { asesinato: "clave:39", sutileza: "clave:29" }, d: "Golpe con el arma que da un punto de combo." },
      bs: { n: "Puñalada", en: "Backstab", i: "ability_backstab", p: "util", sp: { asesinato: "clave:39", sutileza: "clave:29" }, d: "Golpe fuerte por la espalda. Necesita daga." },
      pickpocket: { n: "Robar", en: "Pick Pocket", i: "inv_misc_bag_11", p: "opcional", d: "Roba dinero y objetos a un humanoide desde Sigilo." },
      gouge: { n: "Gubia", en: "Gouge", i: "ability_gouge", p: "util", d: "Incapacita al enemigo unos segundos; el daño lo despierta." },
      evasion: { n: "Evasión", en: "Evasion", i: "spell_shadow_shadowward", p: "clave", d: "Esquivas casi todo durante 15 s." },
      sap: { n: "Aporrear", en: "Sap", i: "ability_sap", p: "util", sp: { sutileza: "clave" }, d: "Deja fuera de combate a un humanoide desde Sigilo. En Forever no rompe tu Sigilo." },
      snd: { n: "Hacer picadillo", en: "Slice and Dice", i: "ability_rogue_slicedice", p: "clave", sp: { sutileza: "util" }, d: "Remate que acelera tus ataques." },
      sprint: { n: "Sprint", en: "Sprint", i: "ability_rogue_sprint", p: "clave", d: "Corres mucho más rápido unos segundos." },
      kick: { n: "Patada", en: "Kick", i: "ability_kick", p: "clave", d: "Interrumpe un hechizo." },
      garrote: { n: "Garrote", en: "Garrote", i: "ability_rogue_garrote", p: "util", sp: { sutileza: "clave" }, d: "Apertura desde Sigilo que hace sangrar al objetivo." },
      expose: { n: "Exponer armadura", en: "Expose Armor", i: "ability_warrior_riposte", p: "opcional", d: "Remate que reduce la armadura del objetivo." },
      feint: { n: "Amago", en: "Feint", i: "ability_rogue_feint", p: "opcional", d: "Reduce tu amenaza. En Forever, el doble." },
      ambush: { n: "Emboscada", en: "Ambush", i: "ability_rogue_ambush", p: "util", sp: { asesinato: "clave", sutileza: "clave" }, d: "Apertura desde Sigilo con mucho daño. Necesita daga." },
      poised: { n: "Al acecho", en: "Poised", i: "ability_rogue_fleetfooted", p: "util", sp: { sutileza: "clave" }, fv: true, d: "Fuera de combate y con la Energía llena, tu siguiente habilidad cuesta menos." },
      ipoison: { n: "Veneno instantáneo", en: "Instant Poison", i: "ability_poisons", p: "clave", d: "Veneno para el arma que inflige daño de Naturaleza al golpear." },
      cpoison: { n: "Veneno entorpecedor", en: "Crippling Poison", i: "ability_poisonsting", p: "opcional", d: "Veneno que ralentiza al objetivo." },
      poisons: { n: "Venenos", en: "Poisons", i: "trade_brewpoison", p: "clave", d: "Aprendes a preparar venenos. Misión de clase de nivel 20." },
      premed: { n: "Premeditación", en: "Premeditation", i: "spell_shadow_possession", p: "clave", tal: "Premeditación" },
      riposte: { n: "Respuesta", en: "Riposte", i: "ability_warrior_challange", p: "util", tal: "Respuesta" },
      rupture: { n: "Ruptura", en: "Rupture", i: "ability_rogue_rupture", p: "util", sp: { asesinato: "clave" }, d: "Remate que hace sangrar al objetivo." },
      distract: { n: "Distraer", en: "Distract", i: "ability_rogue_distract", p: "opcional", d: "Los enemigos miran a otro lado; en Forever también detectan peor el Sigilo." },
      vanish: { n: "Esfumarse", en: "Vanish", i: "ability_vanish", p: "clave", d: "Desapareces y entras en Sigilo en pleno combate." },
      shank: { n: "Pinchazo", en: "Shank", i: "ability_theblackarrow", p: "clave", fv: true, d: "Golpe rápido que no falla, da un punto de combo y te devuelve Energía. 10 s de reutilización." },
      dtraps: { n: "Detectar trampas", en: "Detect Traps", i: "ability_spy", p: "opcional", d: "Ves las trampas cercanas." },
      mnpoison: { n: "Veneno de aturdimiento mental", en: "Mind-numbing Poison", i: "spell_nature_nullifydisease", p: "opcional", d: "Veneno que alarga los lanzamientos del objetivo." },
      coldblood: { n: "Sangre fría", en: "Cold Blood", i: "spell_ice_lament", p: "util", tal: "Sangre fría" },
      ghostly: { n: "Golpe fantasmal", en: "Ghostly Strike", i: "spell_shadow_curse", p: "util", tal: "Golpe fantasmal" },
      cheap: { n: "Golpe bajo", en: "Cheap Shot", i: "ability_cheapshot", p: "clave", d: "Apertura desde Sigilo que aturde al objetivo." },
      dpoison: { n: "Veneno mortal", en: "Deadly Poison", i: "ability_rogue_dualweild", p: "clave", d: "Veneno que se acumula en el objetivo. Para la mano secundaria." },
      flurry: { n: "Aluvión de acero", en: "Blade Flurry", i: "ability_warrior_punishingblow", p: "clave", tal: "Aluvión de acero" },
      disarmtrap: { n: "Desarmar trampa", en: "Disarm Trap", i: "spell_shadow_grimward", p: "opcional", d: "Desactiva una trampa." },
      hemo: { n: "Hemorragia", en: "Hemorrhage", i: "spell_shadow_lifedrain", p: "clave", tal: "Hemorragia" },
      kidney: { n: "Golpe en los riñones", en: "Kidney Shot", i: "ability_rogue_kidneyshot", p: "clave", d: "Remate que aturde al objetivo según los puntos de combo." },
      prep: { n: "Preparación", en: "Preparation", i: "spell_shadow_antishadow", p: "util", tal: "Preparación" },
      wpoison: { n: "Veneno hiriente", en: "Wound Poison", i: "inv_misc_herb_16", p: "opcional", d: "Veneno que reduce la curación que recibe el objetivo." },
      blind: { n: "Ceguera", en: "Blind", i: "spell_shadow_mindsteal", p: "util", d: "Desorienta al objetivo unos segundos. Gasta Polvo cegador." },
      bpowder: { n: "Polvo cegador", en: "Blinding Powder", i: "inv_misc_ammo_gunpowder_02", p: "util", d: "Aprendes a preparar el polvo para Ceguera." },
      safefall: { n: "Caída segura", en: "Safe Fall", i: "inv_feather_01", p: "opcional", d: "Recibes menos daño al caer." },
      ar: { n: "Subidón de adrenalina", en: "Adrenaline Rush", i: "spell_shadow_shadowworddominate", p: "clave", tal: "Subidón de adrenalina" },
      deathmark: { n: "Marca de la muerte", en: "Death Mark", i: "ability_creature_cursed_02", p: "clave", tal: "Marca de la muerte" },
      mutilate: { n: "Mutilar", en: "Mutilate", i: "ability_rogue_deadlybrew", p: "clave", tal: "Mutilar" }
    },
    train: [
      [1, "stealth", 1, "10c"], [1, "evis", 1, ""], [1, "picklock", 1, "15s"], [1, "ss", 1, ""],
      [4, "bs", 1, "1s"], [4, "pickpocket", 1, "1s"],
      [6, "gouge", 1, "1s"], [6, "ss", 2, "1s"],
      [8, "evasion", 1, "2s"], [8, "evis", 2, "2s"],
      [10, "sap", 1, "3s"], [10, "snd", 1, "3s"], [10, "sprint", 1, "3s"],
      [12, "bs", 2, "9s"], [12, "kick", 1, "9s"],
      [14, "garrote", 1, "11s"], [14, "ss", 3, "11s"], [14, "expose", 1, "11s"],
      [16, "evis", 3, "15s"], [16, "feint", 1, "15s"],
      [18, "ambush", 1, "16s"], [18, "poised", 1, "22s"], [18, "gouge", 2, "16s"],
      [20, "bs", 3, "43s"], [20, "ipoison", 1, "", "m"], [20, "stealth", 2, "43s"], [20, "cpoison", 1, "43s"], [20, "poisons", 1, "", "m"],
      [20, "premed", 1, "", "t"], [20, "riposte", 1, "", "t"], [20, "rupture", 1, "43s"],
      [22, "distract", 1, "45s"], [22, "ss", 4, "45s"], [22, "vanish", 1, "45s"], [22, "garrote", 2, "45s"],
      [24, "evis", 4, "60s"], [24, "shank", 1, "60s"], [24, "dtraps", 1, "60s"], [24, "mnpoison", 1, "60s"],
      [25, "coldblood", 1, "", "t"], [25, "ghostly", 1, "", "t"],
      [26, "ambush", 2, "70s"], [26, "cheap", 1, "70s"], [26, "expose", 2, "70s"], [26, "kick", 2, "70s"],
      [28, "ipoison", 2, "80s"], [28, "bs", 4, "80s"], [28, "feint", 2, "80s"], [28, "rupture", 2, "80s"], [28, "sap", 2, "80s"],
      [30, "dpoison", 1, "90s"], [30, "flurry", 1, "", "t"], [30, "disarmtrap", 1, "90s"], [30, "hemo", 1, "", "t"], [30, "kidney", 1, "90s"],
      [30, "prep", 1, "", "t"], [30, "garrote", 3, "90s"], [30, "ss", 5, "90s"],
      [32, "wpoison", 1, "1g30s"], [32, "evis", 5, "1g30s"], [32, "gouge", 3, "1g30s"],
      [34, "ambush", 3, "1g40s"], [34, "blind", 1, "1g40s"], [34, "bpowder", 1, "1g40s"], [34, "sprint", 2, "1g40s"],
      [36, "ipoison", 3, "1g50s"], [36, "bs", 5, "1g50s"], [36, "expose", 3, "1g50s"], [36, "rupture", 3, "1g50s"],
      [38, "dpoison", 2, "1g60s"], [38, "ss", 6, "1g60s"], [38, "garrote", 4, "1g60s"], [38, "mnpoison", 2, "1g60s"],
      [40, "evis", 6, "1g90s"], [40, "stealth", 3, "1g90s"], [40, "ar", 1, "", "t"], [40, "deathmark", 1, "", "t"], [40, "mutilate", 1, "", "t"],
      [40, "safefall", 1, "1g90s"], [40, "feint", 3, "1g90s"], [40, "wpoison", 2, "1g90s"],
      [42, "ambush", 4, "2g20s"], [42, "snd", 2, "2g20s"], [42, "kick", 3, "2g20s"], [42, "vanish", 2, "2g20s"],
      [44, "shank", 2, "2g30s"], [44, "bs", 6, "2g30s"], [44, "ipoison", 4, "2g30s"], [44, "rupture", 4, "2g30s"],
      [46, "dpoison", 3, "2g50s"], [46, "ss", 7, "2g50s"], [46, "expose", 4, "2g50s"], [46, "garrote", 5, "2g50s"], [46, "gouge", 4, "2g50s"],
      [48, "evis", 7, "4g30s"], [48, "deathmark", 2, "4g30s", "t"], [48, "sap", 3, "4g30s"], [48, "wpoison", 3, "4g30s"],
      [50, "ambush", 5, "4g40s"], [50, "cpoison", 2, "4g40s"], [50, "kidney", 2, "4g40s"], [50, "mutilate", 2, "4g40s", "t"],
      [52, "bs", 7, "4g50s"], [52, "feint", 4, "4g50s"], [52, "ipoison", 5, "4g50s"], [52, "mnpoison", 3, "4g50s"], [52, "rupture", 5, "4g50s"],
      [54, "ss", 8, "4g60s"], [54, "dpoison", 4, "4g60s"], [54, "garrote", 6, "4g60s"],
      [56, "evis", 8, "4g80s"], [56, "deathmark", 3, "4g80s", "t"], [56, "expose", 5, "4g80s"], [56, "wpoison", 4, "4g80s"],
      [58, "ambush", 6, "5g"], [58, "kick", 4, "5g"], [58, "sprint", 3, "5g"],
      [60, "dpoison", 5, "", "l"], [60, "evis", 9, "", "l"], [60, "ipoison", 6, "5g10s"], [60, "stealth", 4, "5g10s"], [60, "bs", 8, "5g10s"],
      [60, "bs", 9, "", "l"], [60, "deathmark", 4, "5g10s", "t"], [60, "feint", 5, "", "l"], [60, "gouge", 5, "5g10s"],
      [60, "mutilate", 3, "5g10s", "t"], [60, "rupture", 6, "5g10s"]
    ]
  };
})();
