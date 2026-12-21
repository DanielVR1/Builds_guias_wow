/*
 * Chamán en WoW: Forever: datos de clase, árboles de talentos y habilidades del instructor.
 * Talentos: filas, columnas, rangos y requisitos de la calculadora de Wowhead (cliente 1.60.1, diciembre de 2026); las
 * descripciones, resumidas de metabot.gg y zockify.com.
 * Repartos (revisados el 19 de diciembre de 2026 con Icy Veins, Wowhead, Forever Hispano, ConquestCapped y WoW Forever Tools):
 *   - Elemental (33/7/11), Icy Veins, 20 de noviembre.
 *   - Mejora (17/26/8), Wowhead, 8 de diciembre.
 *   - Restauración (0/10/41), Icy Veins, 16 de noviembre.
 * Instructor: lista de hechizos de Forever de method.gg.
 */
(function () {
  "use strict";
  var WF = window.WF;
  WF.classes = WF.classes || {}; WF.talentTrees = WF.talentTrees || {}; WF.trainer = WF.trainer || {};

  WF.classes.chaman = {
    name: "Chamán",
    icon: "classicon_shaman",
    races: ["enano", "orco", "tauren", "trol", "sky_h"],
    defaultChar: { faction: "horda", race: "tauren" },
    defaultSpec: "mejora",
    talentSource: "Árboles de Forever (cliente 1.60.1, diciembre de 2026), contrastados con la calculadora de Wowhead: filas, columnas, rangos y requisitos coinciden.",
    changes: [
      { t: "Chamanes en la Alianza", d: "El Enano puede ser Chamán. En la Horda, también el Skyborne (Windshaper)." },
      { t: "Sin doble empuñadura", d: "El Chamán no lleva dos armas; las hachas y mazas a dos manos ya no piden talento." },
      { t: "Llamada de los elementos", d: "Nueva a nivel 20: guarda hasta 4 tótems y los coloca de una vez. Llamada totémica (22) los mueve." },
      { t: "Tótems más cómodos", d: "Tiempo global de 1 s y los tótems de mejora duran 5 min." },
      { t: "Mejoras de arma de 60 min", d: "Muerdepiedras, Lengua de Fuego y Viento Furioso duran una hora y conviven con piedras de afilar o aceites." },
      { t: "Nova de fuego", d: "Ahora es un hechizo de nivel 12 que estalla alrededor de tu tótem de Fuego, no un tótem." },
      { t: "Talentos nuevos", d: "Sobrecarga de relámpagos, Llamada del trueno, Arma vorágine, Ira del clarividente, Escudo de agua y Mareas vivas, entre otros." }
    ],
    faq: [
      { q: "¿Qué rama uso para subir de nivel con el Chamán?", a: "Mejora con un arma a dos manos: Golpes atronadores, Golpe de tormenta a 25 y Arma vorágine desde 35 para lanzar Descarga de relámpagos rápida y barata." },
      { q: "¿Puedo llevar dos armas?", a: "No: en Forever el Chamán no tiene doble empuñadura. Usa un arma a dos manos o arma y escudo." },
      { q: "¿Cómo consigo los tótems?", a: "Los primeros de Tierra, Fuego y Agua llegan con misiones de clase a 4, 10 y 20." },
      { q: "¿Cuántos puntos de talento tengo a nivel 60?", a: "51: el primero a nivel 10 y luego uno por nivel. Cada fila pide 5 puntos más en ese árbol." }
    ],
    milestones: [
      { lvl: 4, t: "Tótem de Tierra", d: "Misión de clase: aprendes Tótem Piel de piedra." },
      { lvl: 10, t: "Tótem de Fuego", d: "Misión de clase: aprendes Tótem abrasador." },
      { lvl: 20, t: "Lobo fantasmal y Llamada de los elementos", d: "Corres más hasta tener montura y colocas tus tótems de una vez. Misión del tótem de Agua." },
      { lvl: 30, t: "Arma Viento Furioso y Reencarnación", d: "La mejora de arma de Mejora y tu resurrección propia." },
      { lvl: 40, t: "Malla y Sanación en cadena", d: "Entrena Malla en tu instructor." },
      { lvl: 60, t: "Equipo previo a banda", d: "Set de mazmorra de los Elementos y piezas de Scholomance y Stratholme." }
    ],
    gear: [
      { from: 1, to: 10, items: [
        { n: "Maza o hacha a dos manos del vendedor", q: "c", s: "Dos manos", src: "Vendedor de armas de tu ciudad", note: "Con Muerdepiedras, cuanto más lenta mejor." },
        { n: "Piezas verdes «del Mono» o «del Águila»", s: "Cualquiera", src: "Subasta o botín", note: "Fuerza o Agilidad para Mejora, Intelecto para las otras ramas." }
      ]},
      { from: 10, to: 20, items: [
        { n: "Martillo poderoso de acometida", q: "r", en: "Smite's Mighty Hammer", s: "Dos manos", specs: ["mejora"], src: "Minas de la Muerte (Sr. Golpin)", note: "Maza a dos manos para todo el tramo (Alianza)." },
        { n: "Cuero con Intelecto", specs: ["elemental", "restauracion"], s: "Cuero", src: "Subasta", note: "Hasta 40 llevas cuero." },
        { specs: ["elemental", "restauracion"], faction: "horda", n: "Bastón creciente", q: "r", en: "Crescent Staff", s: "Bastón", src: "Misión «Líderes del Colmillo» de Cuevas de los Lamentos (Cima del Trueno)", note: "Daño y curación con hechizos, Intelecto y Aguante: el mejor bastón de lanzador del tramo." }
      ]},
      { from: 20, to: 30, items: [
        { n: "Recompensas de Castillo de Colmillo Oscuro", q: "r", s: "Varias", src: "Castillo de Colmillo Oscuro", note: "Revisa las misiones de la mazmorra." },
        { n: "Escudo con Intelecto", specs: ["elemental", "restauracion"], s: "Escudo", src: "Subasta", note: "Arma de una mano y escudo para lanzar." }
      ]},
      { from: 30, to: 40, items: [
        { n: "Devastador", q: "r", en: "Ravager", s: "Dos manos", specs: ["mejora"], src: "Monasterio Escarlata: Armería (Herod)", note: "Hacha que gira y golpea a todo lo cercano." },
        { n: "Vara ilusoria", q: "r", en: "Illusionary Rod", s: "Bastón", specs: ["elemental", "restauracion"], src: "Monasterio Escarlata: Biblioteca (Arcanista Doan)", note: "Mucho daño y curación con hechizos, crítico y Aguante." },
        { specs: ["restauracion"], n: "Mano de la Rectitud", q: "r", en: "Hand of Righteousness", s: "Maza de una mano", src: "Monasterio Escarlata: Catedral (Alta Inquisidora Melenablanca)", note: "Maza con curación: para sanar con escudo o con objeto de mano izquierda." },
        { specs: ["elemental", "restauracion"], n: "Amuleto Trino", q: "r", en: "Triune Amulet", s: "Cuello", src: "Monasterio Escarlata: Catedral (Alta Inquisidora Melenablanca)", note: "Espíritu, Aguante y algo de daño y curación con hechizos." },
        { specs: ["mejora"], n: "Poderío de Mograine", q: "r", en: "Mograine's Might", s: "Maza a dos manos", src: "Monasterio Escarlata: Catedral (Comandante Escarlata Mograine)", note: "Maza lenta a dos manos: Viento Furioso y Golpe de tormenta escalan con ella." }
      ]},
      { from: 40, to: 50, items: [
        { n: "Malla «del Águila» o «del Mono»", s: "Malla", src: "Subasta y mazmorras", note: "Desde 40 llevas malla." },
        { n: "Arma a dos manos lenta de nivel 40+", specs: ["mejora"], s: "Dos manos", src: "Zul'Farrak, Maraudon o subasta", note: "Viento Furioso escala con el daño del arma." },
        { specs: ["elemental", "restauracion"], n: "Bastón vejatorio de Zum'rah", q: "r", en: "Zum'rah's Vexing Cane", s: "Bastón", src: "Zul'Farrak (Médico brujo Zum'rah)", note: "Daño y curación con hechizos, Intelecto y Aguante; a veces invoca un trol zombi que te ayuda." },
        { specs: ["mejora"], n: "El Rompepiedras", q: "r", en: "The Rockpounder", s: "Maza a dos manos", src: "Uldaman (Archaedas)", note: "Maza lenta a dos manos con Fuerza y crítico." }
      ]},
      { from: 50, to: 60, items: [
        { n: "Set de los Elementos", q: "r", en: "The Elements", s: "Set de mazmorra", src: "Roca Negra, Scholomance, Stratholme", note: "Tu set de mazmorra." },
        { n: "Mano de la justicia", q: "r", en: "Hand of Justice", s: "Abalorio", specs: ["mejora"], src: "Profundidades de Roca Negra", note: "Ataques adicionales." },
        { specs: ["mejora"], n: "Cota del gladiador salvaje", q: "e", en: "Savage Gladiator Chain", s: "Malla", src: "Profundidades de Roca Negra (Anillo de la Ley)", note: "Pechera de malla con Fuerza, Agilidad, Aguante y crítico; se sigue usando a 60." }
      ]}
    ],
    specs: {
      elemental: {
        name: "Elemental", tree: 0, icon: "spell_nature_lightning", summary: "Descarga de relámpagos y Sobrecarga",
        intro: "Daño de hechizos a distancia: Conmoción y Presteza elemental primero, Enfoque elemental a 20, Atado a la tierra a 25, Llamada del trueno a 30 y Sobrecarga de relámpagos a 33, hasta Maestría con relámpagos a 40. Después, 11 puntos en Restauración para Escudo de agua y Atención plena, y los últimos en Mejora para crítico.",
        source: { n: "Icy Veins", d: "20 de noviembre de 2026" },
        keys: ["Conmoción", "Presteza elemental", "Sobrecarga de relámpagos", "Maestría con relámpagos"],
        talents: [
          [10, 14, "Conmoción", "5/5", "Elemental"],
          [15, 17, "Presteza elemental", "3/3", "Elemental"],
          [18, 19, "Llamada de llamas", "2/3", "Elemental"],
          [20, 20, "Enfoque elemental", "1/1", "Elemental"],
          [21, 21, "Llamada de llamas", "3/3", "Elemental"],
          [22, 24, "Convección", "3/5", "Elemental"],
          [25, 25, "Atado a la tierra", "1/1", "Elemental"],
          [26, 27, "Prueba de fuego", "2/2", "Elemental"],
          [28, 29, "Ojo de la tormenta", "2/3", "Elemental"],
          [30, 30, "Llamada del trueno", "1/1", "Elemental"],
          [31, 33, "Sobrecarga de relámpagos", "3/3", "Elemental"],
          [34, 34, "Ojo de la tormenta", "3/3", "Elemental"],
          [35, 39, "Furia elemental", "5/5", "Elemental"],
          [40, 40, "Maestría con relámpagos", "1/1", "Elemental"],
          [41, 45, "Enfoque de marea", "5/5", "Restauración"],
          [46, 48, "Atención plena", "3/3", "Restauración"],
          [49, 50, "Reencarnación mejorada", "2/2", "Restauración"],
          [51, 51, "Escudo de agua", "1/1", "Restauración"],
          [52, 56, "Golpes atronadores", "5/5", "Mejora"],
          [57, 58, "Convección", "5/5", "Elemental"],
          [59, 60, "Saber ancestral", "2/5", "Mejora"]
        ],
        keyTalents: [
          { tree: "Elemental", t: "Conmoción y Presteza elemental", d: "Descarga de relámpagos más fuerte y más rápida." },
          { tree: "Elemental", t: "Enfoque elemental y Llamada del trueno", d: "Hechizos gratis a menudo, y relámpagos con más crítico por la mitad de maná." },
          { tree: "Elemental", t: "Atado a la tierra", d: "Talento nuevo: Tótem Nexo Terrestre inmoviliza 5 s; colócalo y aléjate." },
          { tree: "Elemental", t: "Sobrecarga de relámpagos y Furia elemental", d: "Tus relámpagos pueden lanzar una copia gratis y tus críticos hacen mucho más daño." },
          { tree: "Elemental", t: "Maestría con relámpagos", d: "Descarga de relámpagos más rápida y Cadena de relámpagos sin reutilización durante 15 s. 2 min de reutilización." },
          { tree: "Restauración", t: "Escudo de agua y Atención plena", d: "Talentos nuevos de regeneración de maná: cruciales para no parar a beber." }
        ],
        flexTalents: [
          { t: "Escudo de agua antes", when: "Si te quedas sin maná en cada combate: adelanta los 11 puntos de Restauración." },
          { t: "Guarda elemental", when: "Si recibes muchos hechizos de Fuego, Escarcha o Naturaleza." },
          { t: "Alcance elemental", when: "Para lanzar desde más lejos y que los enemigos tarden en llegar." }
        ],
        stats: [
          { stat: "Daño de Naturaleza y Fuego", note: "Escalan tus relámpagos y choques." },
          { stat: "Intelecto", note: "Maná y crítico con hechizos." },
          { stat: "Crítico con hechizos", note: "Furia elemental hace los críticos enormes." },
          { stat: "Maná cada 5 s", note: "Regeneración mientras lanzas." },
          { stat: "Aguante", note: "Para aguantar mientras lanzas." }
        ],
        route: [
          { from: 1, to: 19, text: "Descarga de relámpagos para abrir y Choque de tierra para rematar; golpe cuerpo a cuerpo cuando falte maná." },
          { from: 20, to: 32, text: "Tótem abrasador y Choque de llamas. Desde 25, Tótem Nexo Terrestre para inmovilizar y ganar distancia." },
          { from: 33, to: 60, text: "Sobrecarga de relámpagos: tus descargas pegan doble a menudo. Maestría con relámpagos desde 40 para élites y Escudo de agua siempre activo desde 51." }
        ],
        tips: [
          { from: 1, to: 29, list: ["Abre con Descarga de relámpagos y termina con un choque.", "Pon Tótem Piel de piedra o Garra de piedra si el enemigo llega a ti."] },
          { from: 30, to: 60, list: ["Cuando Enfoque elemental deje gratis el siguiente hechizo, gástalo en el más caro.", "Cadena de relámpagos para dos o tres enemigos."] }
        ]
      },
      mejora: {
        name: "Mejora", tree: 1, icon: "spell_nature_lightningshield", summary: "Arma a dos manos y Golpe de tormenta: la más rápida",
        intro: "Cuerpo a cuerpo con un arma a dos manos: Golpes atronadores y Destreza mental primero, Enfoque chamánico a 20, Armas elementales, Golpe de tormenta a 25 y Arma vorágine a 35. Después, Restauración para Enfoque de marea y Atención plena, y Elemental para Conmoción, Devastación elemental y choques más frecuentes.",
        source: { n: "Wowhead", d: "8 de diciembre de 2026" },
        keys: ["Golpes atronadores", "Destreza mental", "Golpe de tormenta", "Arma vorágine"],
        talents: [
          [10, 14, "Golpes atronadores", "5/5", "Mejora"],
          [15, 17, "Destreza mental", "3/3", "Mejora"],
          [18, 19, "Saber ancestral", "2/5", "Mejora"],
          [20, 20, "Enfoque chamánico", "1/1", "Mejora"],
          [21, 23, "Armas elementales", "3/3", "Mejora"],
          [24, 24, "Saber ancestral", "3/5", "Mejora"],
          [25, 25, "Golpe de tormenta", "1/1", "Mejora"],
          [26, 27, "Lobo fantasmal mejorado", "2/2", "Mejora"],
          [28, 29, "Ráfaga", "2/5", "Mejora"],
          [30, 31, "Golpe de tormenta mejorado", "2/2", "Mejora"],
          [32, 33, "Rapidez mental", "2/2", "Mejora"],
          [34, 34, "Armas espirituales", "1/1", "Mejora"],
          [35, 35, "Arma vorágine", "1/5", "Mejora"],
          [36, 40, "Enfoque de marea", "5/5", "Restauración"],
          [41, 43, "Atención plena", "3/3", "Restauración"],
          [44, 48, "Conmoción", "5/5", "Elemental"],
          [49, 51, "Llamada de llamas", "3/3", "Elemental"],
          [52, 54, "Devastación elemental", "3/3", "Elemental"],
          [55, 55, "Enfoque elemental", "1/1", "Elemental"],
          [56, 58, "Reverberación", "3/5", "Elemental"],
          [59, 60, "Prueba de fuego", "2/2", "Elemental"]
        ],
        keyTalents: [
          { tree: "Mejora", t: "Golpes atronadores y Destreza mental", d: "Más crítico con todo, y tu Intelecto se suma a tu poder de ataque." },
          { tree: "Mejora", t: "Enfoque chamánico", d: "Talento nuevo: tus choques cuestan un 45 % menos de maná." },
          { tree: "Mejora", t: "Golpe de tormenta y Golpe de tormenta mejorado", d: "Golpe que refuerza tu siguiente choque o descarga y, mejorado, te devuelve maná." },
          { tree: "Mejora", t: "Arma vorágine", d: "Talento nuevo: tus golpes acumulan cargas que hacen Descarga de relámpagos más rápida y barata." },
          { tree: "Restauración", t: "Enfoque de marea y Atención plena", d: "Curarte entre combates cuesta poco y sigues regenerando maná." },
          { tree: "Elemental", t: "Devastación elemental y Reverberación", d: "Los críticos de tus choques suben tu crítico cuerpo a cuerpo, y los choques vuelven antes." }
        ],
        flexTalents: [
          { t: "Empezar por Restauración y cambiar a 25", when: "Si prefieres no parar a beber hasta Golpe de tormenta: Wowhead lo propone si no te importa pagar el cambio de talentos." },
          { t: "Escudo de agua", when: "Si vas justo de maná: pasa a Restauración los 2 puntos de Prueba de fuego y uno de Reverberación." },
          { t: "Anticipación", when: "Si recibes muchos golpes cuerpo a cuerpo." }
        ],
        stats: [
          { stat: "Fuerza", note: "Poder de ataque." },
          { stat: "Daño del arma", note: "Viento Furioso y Golpe de tormenta escalan con el arma: lenta y fuerte." },
          { stat: "Intelecto", note: "Con Destreza mental, también poder de ataque." },
          { stat: "Crítico", note: "Activa Ráfaga." },
          { stat: "Golpe", note: "Que tus golpes no fallen." }
        ],
        route: [
          { from: 1, to: 19, text: "Arma a dos manos con Muerdepiedras; Choque de tierra para rematar e interrumpir." },
          { from: 20, to: 34, text: "Lobo fantasmal para viajar. Golpe de tormenta desde 25 seguido de Choque de tierra; Arma Viento Furioso desde 30." },
          { from: 35, to: 60, text: "Tótem Fuerza de la tierra siempre puesto y Arma vorágine: con cargas, Descarga de relámpagos rápida y barata entre golpes." }
        ],
        tips: [
          { from: 1, to: 29, list: ["Cúrate con Ola de sanación entre combates, no durante.", "Tótem abrasador al empezar el combate: daño gratis."] },
          { from: 30, to: 60, list: ["Con las cargas de Arma vorágine, Descarga de relámpagos o curación de emergencia.", "Abre con un choque: si es crítico, Devastación elemental sube tu crítico cuerpo a cuerpo 10 s (desde 52)."] }
        ]
      },
      restauracion: {
        name: "Restauración", tree: 2, icon: "spell_nature_magicimmunity", summary: "Sanador de mazmorra con Mareas vivas",
        intro: "La rama de sanación: Enfoque de marea y Atención plena primero, Escudo de agua a 20, Tótem Marea de maná a 25, Presteza de la naturaleza a 30, Camino de sanación y Purificación, y Mareas vivas a 40. Después, Golpes atronadores y Saber ancestral en Mejora. Es la más lenta para misiones en solitario: úsala si haces muchas mazmorras.",
        source: { n: "Icy Veins", d: "16 de noviembre de 2026" },
        keys: ["Atención plena", "Escudo de agua", "Tótem Marea de maná", "Mareas vivas"],
        talents: [
          [10, 14, "Enfoque de marea", "5/5", "Restauración"],
          [15, 17, "Atención plena", "3/3", "Restauración"],
          [18, 19, "Ola de sanación mejorada", "2/5", "Restauración"],
          [20, 20, "Escudo de agua", "1/1", "Restauración"],
          [21, 23, "Ola de sanación mejorada", "5/5", "Restauración"],
          [24, 24, "Enfoque de sanación", "1/3", "Restauración"],
          [25, 25, "Tótem Marea de maná", "1/1", "Restauración"],
          [26, 29, "Maestría de marea", "4/5", "Restauración"],
          [30, 30, "Presteza de la naturaleza", "1/1", "Restauración"],
          [31, 33, "Camino de sanación", "3/3", "Restauración"],
          [34, 34, "Maestría de marea", "5/5", "Restauración"],
          [35, 39, "Purificación", "5/5", "Restauración"],
          [40, 40, "Mareas vivas", "1/1", "Restauración"],
          [41, 42, "Enfoque de sanación", "3/3", "Restauración"],
          [43, 45, "Sanación ancestral", "3/3", "Restauración"],
          [46, 50, "Golpes atronadores", "5/5", "Mejora"],
          [51, 55, "Tótems restauradores", "5/5", "Restauración"],
          [56, 60, "Saber ancestral", "5/5", "Mejora"]
        ],
        keyTalents: [
          { tree: "Restauración", t: "Enfoque de marea y Atención plena", d: "Curaciones más baratas y regeneración de maná mientras lanzas." },
          { tree: "Restauración", t: "Escudo de agua", d: "Talento nuevo: orbes que te devuelven maná al recibir golpes o curar con crítico." },
          { tree: "Restauración", t: "Tótem Marea de maná", d: "Maná para todo el grupo durante 12 s." },
          { tree: "Restauración", t: "Presteza de la naturaleza", d: "Una curación grande instantánea para emergencias, desde 30." },
          { tree: "Restauración", t: "Camino de sanación, Purificación y Mareas vivas", d: "Curas bastante más y, desde 40, curación en el tiempo que refuerza tu Sanación en cadena." },
          { tree: "Mejora", t: "Golpes atronadores y Saber ancestral", d: "Más crítico con curaciones y golpes, y más Intelecto." }
        ],
        flexTalents: [
          { t: "Destreza mental en vez de Tótems restauradores", when: "Si también haces misiones: tu Intelecto se suma a tu poder de ataque." },
          { t: "Reencarnación mejorada", when: "Si mueres mucho en mazmorras difíciles." },
          { t: "Gracia natural", when: "Si generas demasiada amenaza curando." }
        ],
        stats: [
          { stat: "Curación con hechizos", note: "Todo lo que curas escala con ella." },
          { stat: "Intelecto", note: "Maná para combates largos." },
          { stat: "Maná cada 5 s", note: "Regeneración mientras lanzas." },
          { stat: "Crítico con hechizos", note: "Activa Escudo de agua y Maestría de marea." }
        ],
        route: [
          { from: 1, to: 19, text: "Arma con Muerdepiedras y Descarga de relámpagos para abrir. Busca grupo para las mazmorras del tramo." },
          { from: 20, to: 39, text: "Escudo de agua siempre puesto. En mazmorras, Ola de sanación inferior para emergencias." },
          { from: 40, to: 60, text: "Mareas vivas y Sanación en cadena en grupo; choques y Tótem abrasador para las misiones." }
        ],
        tips: [
          { from: 1, to: 29, list: ["Restauración sube despacio sola: aprovecha cada grupo.", "Tótem Corriente de sanación y Fuente de maná en combates largos."] },
          { from: 30, to: 60, list: ["Presteza de la naturaleza + Ola de sanación: curación grande instantánea.", "Tótem Marea de maná cuando el grupo se quede sin maná."] }
        ]
      }
    }
  };

  WF.talentTrees.chaman = [
    { id: "ele", name: "Elemental", talents: [
      { id: "e1", n: "Convección", en: "Convection", r: 0, c: 1, max: 5, i: "spell_nature_wispsplode", d: "Choques, Descarga y Cadena de relámpagos cuestan hasta un 10 % menos de maná." },
      { id: "e2", n: "Conmoción", en: "Concussion", r: 0, c: 2, max: 5, i: "spell_nature_earthshock", d: "Descarga, Cadena de relámpagos y Choque de tierra hacen hasta un 5 % más de daño." },
      { id: "e3", n: "Devastación elemental", en: "Elemental Devastation", r: 1, c: 0, max: 3, i: "spell_fire_elementaldevastation", fv: "cambia", d: "Tras un crítico con hechizo de daño, más crítico cuerpo a cuerpo durante 10 s." },
      { id: "e4", n: "Reverberación", en: "Reverberation", r: 1, c: 1, max: 5, i: "spell_frost_frostward", fv: "cambia", d: "Tus choques se reutilizan hasta 1 s antes." },
      { id: "e5", n: "Presteza elemental", en: "Elemental Alacrity", r: 1, c: 2, max: 3, i: "spell_lightning_lightningbolt01", fv: "cambia", d: "Descarga y Cadena de relámpagos se lanzan hasta 0,5 s más rápido." },
      { id: "e6", n: "Llamada de llamas", en: "Call of Flame", r: 1, c: 3, max: 3, i: "spell_fire_immolation", fv: "cambia", d: "Tótems de Fuego, Choque de llamas y Nova de fuego hacen hasta un 15 % más de daño; Choque de llamas dura más." },
      { id: "e7", n: "Enfoque elemental", en: "Elemental Focus", r: 2, c: 0, max: 1, i: "spell_shadow_manaburn", d: "Tras un hechizo de daño, tu siguiente puede no costar maná." },
      { id: "e8", n: "Guarda elemental", en: "Elemental Warding", r: 2, c: 1, max: 3, i: "spell_nature_spiritarmor", fv: "cambia", d: "Recibes menos daño de Fuego, Escarcha y Naturaleza." },
      { id: "e9", n: "Prueba de fuego", en: "Trial by Fire", r: 3, c: 0, max: 2, i: "spell_fire_sealoffire", d: "Nova de fuego hace más daño y se reutiliza antes; Tótem de magma dura más." },
      { id: "e10", n: "Ojo de la tormenta", en: "Eye of the Storm", r: 3, c: 1, max: 3, i: "spell_nature_eyeofthestorm", d: "Descarga y Cadena de relámpagos pierden menos tiempo de lanzamiento al recibir golpes." },
      { id: "e11", n: "Atado a la tierra", en: "Earthbound", r: 3, c: 3, max: 1, i: "spell_nature_stranglevines", fv: "nuevo", d: "Tótem Nexo Terrestre inmoviliza 5 s a los enemigos cercanos al colocarlo." },
      { id: "e12", n: "Alcance elemental", en: "Elemental Reach", r: 4, c: 0, max: 2, i: "spell_nature_stormreach", d: "Más alcance para Descarga, Cadena de relámpagos y Nova de fuego." },
      { id: "e13", n: "Llamada del trueno", en: "Call of Thunder", r: 4, c: 1, max: 1, i: "spell_nature_callstorm", fv: "nuevo", d: "Descarga y Cadena de relámpagos: un 5 % más de crítico y la mitad de maná." },
      { id: "e14", n: "Sobrecarga de relámpagos", en: "Lightning Overload", r: 4, c: 2, max: 3, i: "spell_nature_lightningoverload", req: "e5", fv: "nuevo", d: "Tus relámpagos pueden lanzar gratis una copia con la mitad de daño." },
      { id: "e15", n: "Furia elemental", en: "Elemental Fury", r: 5, c: 2, max: 5, i: "spell_fire_volcano", req: "e14", fv: "cambia", d: "Los críticos de tus hechizos de Fuego, Escarcha y Naturaleza y de tus tótems de daño hacen mucho más daño." },
      { id: "e16", n: "Maestría con relámpagos", en: "Lightning Mastery", r: 6, c: 1, max: 1, i: "spell_nature_unrelentingstorm", req: "e13", fv: "cambia", d: "Descarga de relámpagos más rápida y Cadena de relámpagos sin reutilización durante 15 s. 2 min de reutilización." }
    ]},
    { id: "enh", name: "Mejora", talents: [
      { id: "m1", n: "Garra de la tierra", en: "Earth's Grasp", r: 0, c: 0, max: 2, i: "spell_nature_stoneclawtotem", fv: "cambia", d: "Tótem Garra de piedra con más salud y Tótem Nexo Terrestre con más radio. Antes estaba en Elemental." },
      { id: "m2", n: "Golpes atronadores", en: "Thundering Strikes", r: 0, c: 1, max: 5, i: "ability_thunderbolt", fv: "cambia", d: "Hasta un 5 % más de crítico con ataques y hechizos." },
      { id: "m3", n: "Saber ancestral", en: "Ancestral Knowledge", r: 0, c: 2, max: 5, i: "spell_shadow_grimward", fv: "cambia", d: "Hasta un 10 % más de Intelecto." },
      { id: "m4", n: "Tótems guardianes", en: "Guardian Totems", r: 1, c: 0, max: 2, i: "spell_nature_stoneskintotem", d: "Piel de piedra y Muro de viento protegen más; Tótem derribador se reutiliza antes." },
      { id: "m5", n: "Destreza mental", en: "Mental Dexterity", r: 1, c: 1, max: 3, i: "spell_nature_mentalquickness", fv: "nuevo", d: "Parte de tu Intelecto se suma a tu poder de ataque." },
      { id: "m6", n: "Escudo de relámpagos mejorado", en: "Improved Lightning Shield", r: 1, c: 2, max: 3, i: "spell_nature_lightningshield", fv: "cambia", d: "Los orbes de Escudo de relámpagos hacen hasta un 15 % más de daño." },
      { id: "m7", n: "Armas elementales", en: "Elemental Weapons", r: 2, c: 0, max: 3, i: "spell_fire_flametounge", fv: "cambia", d: "Muerdepiedras, Viento Furioso, Lengua de Fuego y Marca de Escarcha rinden más." },
      { id: "m8", n: "Enfoque chamánico", en: "Shamanistic Focus", r: 2, c: 2, max: 1, i: "spell_nature_elementalabsorption", fv: "nuevo", d: "Choques y Escudo de relámpagos cuestan un 45 % menos de maná." },
      { id: "m9", n: "Anticipación", en: "Anticipation", r: 2, c: 3, max: 3, i: "spell_nature_mirrorimage", fv: "cambia", d: "Hasta un 6 % más de esquiva." },
      { id: "m10", n: "Dureza", en: "Toughness", r: 3, c: 0, max: 5, i: "spell_holy_devotion", fv: "cambia", d: "Hasta un 10 % más de Aguante." },
      { id: "m11", n: "Ráfaga", en: "Flurry", r: 3, c: 1, max: 5, i: "ability_ghoulfrenzy", req: "m5", fv: "cambia", d: "Tras un crítico cuerpo a cuerpo, tus 3 siguientes golpes son más rápidos." },
      { id: "m12", n: "Golpe de tormenta", en: "Stormstrike", r: 3, c: 2, max: 1, i: "ability_shaman_stormstrike", fv: "cambia", d: "Golpe con el arma que hace que tu siguiente Descarga, Cadena de relámpagos o Choque de tierra pegue un 20 % más. 8 s de reutilización." },
      { id: "m13", n: "Lobo fantasmal mejorado", en: "Improved Ghost Wolf", r: 3, c: 3, max: 2, i: "spell_nature_spiritwolf", fv: "cambia", d: "Lobo fantasmal se lanza 1 s más rápido y se puede usar en interiores." },
      { id: "m14", n: "Armas espirituales", en: "Spirit Weapons", r: 4, c: 0, max: 1, i: "ability_parry", fv: "cambia", d: "Puedes parar; menos amenaza sin Muerdepiedras y más con él." },
      { id: "m15", n: "Rapidez mental", en: "Mental Quickness", r: 4, c: 1, max: 2, i: "spell_nature_sleep", fv: "nuevo", d: "Tu daño y curación con hechizos suben según tu Intelecto." },
      { id: "m16", n: "Golpe de tormenta mejorado", en: "Improved Stormstrike", r: 4, c: 2, max: 2, i: "spell_shaman_improvedstormstrike", req: "m12", fv: "nuevo", d: "Tras Golpe de tormenta, regeneras maná mientras lanzas; si te esquivan o paran, puede reiniciarse." },
      { id: "m17", n: "Arma vorágine", en: "Maelstrom Weapon", r: 5, c: 2, max: 5, i: "spell_shaman_maelstromweapon", fv: "nuevo", d: "Tus golpes acumulan hasta 5 cargas que hacen tu siguiente Descarga de relámpagos más rápida, barata y fuerte." },
      { id: "m18", n: "Ira del clarividente", en: "Rage of the Farseer", r: 6, c: 1, max: 1, i: "spell_nature_bloodlust", req: "m15", fv: "nuevo", d: "Un 30 % más de velocidad de ataque durante 25 s." }
    ]},
    { id: "resto", name: "Restauración", talents: [
      { id: "r1", n: "Ola de sanación mejorada", en: "Improved Healing Wave", r: 0, c: 1, max: 5, i: "spell_nature_magicimmunity", d: "Ola de sanación se lanza hasta 0,5 s más rápido." },
      { id: "r2", n: "Enfoque de marea", en: "Tidal Focus", r: 0, c: 2, max: 5, i: "spell_frost_manarecharge", d: "Tus curaciones cuestan hasta un 10 % menos de maná." },
      { id: "r3", n: "Atención plena", en: "Mindfulness", r: 1, c: 0, max: 3, i: "spell_nature_sleep", fv: "nuevo", d: "Parte de tu regeneración de maná sigue mientras lanzas." },
      { id: "r4", n: "Gracia natural", en: "Natural Grace", r: 1, c: 1, max: 3, i: "spell_nature_healingtouch", fv: "cambia", d: "Generas menos amenaza (la descripción completa no aparece en las fuentes)." },
      { id: "r5", n: "Enfoque totémico", en: "Totemic Focus", r: 1, c: 2, max: 5, i: "spell_nature_moonglow", d: "Tus tótems cuestan hasta un 25 % menos de maná." },
      { id: "r6", n: "Reencarnación mejorada", en: "Improved Reincarnation", r: 1, c: 3, max: 2, i: "spell_nature_reincarnation", fv: "cambia", d: "Reencarnación se reutiliza antes y vuelves con más salud y maná." },
      { id: "r7", n: "Sanación ancestral", en: "Ancestral Healing", r: 2, c: 0, max: 3, i: "spell_nature_undyingstrength", fv: "cambia", d: "Tus críticos de curación suben la armadura del objetivo 15 s." },
      { id: "r8", n: "Enfoque de sanación", en: "Healing Focus", r: 2, c: 1, max: 3, i: "spell_nature_healingwavelesser", fv: "cambia", d: "Tus curaciones pierden menos tiempo de lanzamiento al recibir golpes." },
      { id: "r9", n: "Escudo de agua", en: "Water Shield", r: 2, c: 2, max: 1, i: "ability_shaman_watershield", fv: "nuevo", d: "Tres orbes de agua: cada uno te devuelve un 2 % de maná al recibir golpes o curar con crítico." },
      { id: "r10", n: "Maestría de marea", en: "Tidal Mastery", r: 3, c: 0, max: 5, i: "spell_nature_tranquility", fv: "cambia", d: "Hasta un 5 % más de crítico con curaciones." },
      { id: "r11", n: "Tótem Marea de maná", en: "Mana Tide Totem", r: 3, c: 2, max: 1, i: "spell_frost_summonwaterelemental", fv: "cambia", d: "Tótem que devuelve maná a tu grupo cada 3 s durante 12 s." },
      { id: "r12", n: "Tótems restauradores", en: "Restorative Totems", r: 3, c: 1, max: 5, i: "spell_nature_manaregentotem", d: "Fuente de maná y Corriente de sanación rinden más." },
      { id: "r13", n: "Camino de sanación", en: "Healing Way", r: 4, c: 1, max: 3, i: "spell_nature_healingway", fv: "cambia", d: "Ola de sanación cura hasta un 24 % más." },
      { id: "r14", n: "Presteza de la naturaleza", en: "Nature's Swiftness", r: 4, c: 2, max: 1, i: "spell_nature_ravenform", d: "Tu siguiente hechizo de Naturaleza es instantáneo." },
      { id: "r15", n: "Purificación", en: "Purification", r: 5, c: 2, max: 5, i: "spell_frost_wizardmark", fv: "cambia", d: "Tus curaciones curan hasta un 10 % más; Ola de sanación y Sanación en cadena se lanzan hasta 0,5 s más rápido." },
      { id: "r16", n: "Mareas vivas", en: "Riptide", r: 6, c: 1, max: 1, i: "spell_nature_riptide", req: "r13", fv: "nuevo", d: "Cura al instante y durante 15 s; tu Sanación en cadena cura un 50 % más al objetivo. 8 s de reutilización." }
    ]}
  ];

  WF.trainer.chaman = {
    info: {
      hwave: { n: "Ola de sanación", en: "Healing Wave", i: "spell_nature_magicimmunity", p: "clave", d: "Curación con tiempo de lanzamiento." },
      lbolt: { n: "Descarga de relámpagos", en: "Lightning Bolt", i: "spell_nature_lightning", p: "clave", d: "Daño de Naturaleza a distancia. En Forever pega bastante más." },
      rockbiter: { n: "Arma Muerdepiedras", en: "Rockbiter Weapon", i: "spell_nature_rockbiter", p: "clave", sp: { elemental: "clave:19", mejora: "clave:29" }, d: "Mejora de arma con más poder de ataque. Dura 60 min." },
      eshock: { n: "Choque de tierra", en: "Earth Shock", i: "spell_nature_earthshock", p: "clave", d: "Daño instantáneo que interrumpe hechizos." },
      stoneskin: { n: "Tótem Piel de piedra", en: "Stoneskin Totem", i: "spell_nature_stoneskintotem", p: "util", d: "Menos daño cuerpo a cuerpo para tu grupo. Misión de Tierra de nivel 4." },
      earthbind: { n: "Tótem Nexo Terrestre", en: "Earthbind Totem", i: "spell_nature_strengthofearthtotem02", p: "util", sp: { elemental: "clave" }, d: "Ralentiza a los enemigos cercanos." },
      lshield: { n: "Escudo de relámpagos", en: "Lightning Shield", i: "spell_nature_lightningshield", p: "clave", sp: { elemental: "clave:50", restauracion: "clave:19" }, d: "Orbes que dañan a quien te golpea." },
      stoneclaw: { n: "Tótem Garra de piedra", en: "Stoneclaw Totem", i: "spell_nature_stoneclawtotem", p: "util", d: "Tótem que atrae a los enemigos cercanos." },
      fshock: { n: "Choque de llamas", en: "Flame Shock", i: "spell_fire_flameshock", p: "util", sp: { elemental: "clave" }, d: "Daño de Fuego más quemadura." },
      searing: { n: "Tótem abrasador", en: "Searing Totem", i: "spell_fire_searingtotem", p: "clave", d: "Tótem que dispara al enemigo. Misión de Fuego de nivel 10." },
      soe: { n: "Tótem Fuerza de la tierra", en: "Strength of Earth Totem", i: "spell_nature_earthbindtotem", p: "util", sp: { mejora: "clave" }, d: "Más Fuerza para tu grupo." },
      flametongue: { n: "Arma Lengua de Fuego", en: "Flametongue Weapon", i: "spell_fire_flametounge", p: "util", d: "Mejora de arma con daño de Fuego." },
      ancestral: { n: "Espíritu ancestral", en: "Ancestral Spirit", i: "spell_nature_regenerate", p: "util", sp: { restauracion: "clave" }, d: "Resucita a un aliado muerto." },
      firenova: { n: "Nova de fuego", en: "Fire Nova", i: "spell_fire_sealoffire", p: "util", fv: true, d: "Estalla alrededor de tu tótem de Fuego. En Forever es un hechizo, no un tótem." },
      purge: { n: "Purgar", en: "Purge", i: "spell_nature_purge", p: "util", d: "Quita efectos mágicos beneficiosos al enemigo." },
      cpoison: { n: "Curar veneno", en: "Cure Poison", i: "spell_nature_nullifypoison", p: "opcional", sp: { restauracion: "util" }, d: "Quita un veneno." },
      tremor: { n: "Tótem de temblor", en: "Tremor Totem", i: "spell_nature_tremortotem", p: "opcional", d: "Quita miedo, encantamiento y sueño a tu grupo." },
      cote: { n: "Llamada de los elementos", en: "Call of the Elements", i: "spell_shaman_dropall_01", p: "clave", fv: true, d: "Coloca hasta 4 tótems guardados de una vez." },
      frostshock: { n: "Choque de Escarcha", en: "Frost Shock", i: "spell_frost_frostshock", p: "util", d: "Daño de Escarcha que ralentiza." },
      ghostwolf: { n: "Lobo fantasmal", en: "Ghost Wolf", i: "spell_nature_spiritwolf", p: "clave", d: "Te transformas en lobo y corres más rápido." },
      hstream: { n: "Tótem Corriente de sanación", en: "Healing Stream Totem", i: "inv_spear_04", p: "util", sp: { restauracion: "clave" }, d: "Cura a tu grupo poco a poco. Misión de Agua de nivel 20." },
      lhw: { n: "Ola de sanación inferior", en: "Lesser Healing Wave", i: "spell_nature_healingwavelesser", p: "util", sp: { restauracion: "clave" }, d: "Curación rápida." },
      recall: { n: "Retirada totémica", en: "Totemic Recall", i: "spell_shaman_totemrecall", p: "opcional", d: "Retira tus tótems y te devuelve parte del maná." },
      frostbrand: { n: "Arma Marca de Escarcha", en: "Frostbrand Weapon", i: "spell_frost_frostbrand", p: "opcional", d: "Mejora de arma que ralentiza." },
      wshield: { n: "Escudo de agua", en: "Water Shield", i: "ability_shaman_watershield", p: "clave", tal: "Escudo de agua" },
      cdisease: { n: "Curar enfermedad", en: "Cure Disease", i: "spell_nature_removedisease", p: "opcional", sp: { restauracion: "util" }, d: "Quita una enfermedad." },
      pcleanse: { n: "Tótem Limpiador de venenos", en: "Poison Cleansing Totem", i: "spell_nature_poisoncleansingtotem", p: "opcional", d: "Quita venenos a tu grupo." },
      tcall: { n: "Llamada totémica", en: "Totemic Call", i: "ability_shaman_totemrelocation", p: "util", fv: true, d: "Mueve tus tótems activos." },
      wbreath: { n: "Respiración acuática", en: "Water Breathing", i: "spell_shadow_demonbreath", p: "opcional", d: "Respiras bajo el agua." },
      frtotem: { n: "Tótem de resistencia a la Escarcha", en: "Frost Resistance Totem", i: "spell_frostresistancetotem_01", p: "opcional", d: "Más resistencia a la Escarcha para tu grupo." },
      storm: { n: "Golpe de tormenta", en: "Stormstrike", i: "ability_shaman_stormstrike", p: "clave", tal: "Golpe de tormenta" },
      manatide: { n: "Tótem Marea de maná", en: "Mana Tide Totem", i: "spell_frost_summonwaterelemental", p: "clave", tal: "Tótem Marea de maná" },
      magma: { n: "Tótem de magma", en: "Magma Totem", i: "spell_fire_selfdestruct", p: "util", d: "Daño de Fuego a los enemigos cercanos." },
      manaspring: { n: "Tótem Fuente de maná", en: "Mana Spring Totem", i: "spell_nature_manaregentotem", p: "util", sp: { restauracion: "clave" }, d: "Maná para tu grupo." },
      farsight: { n: "Vista lejana", en: "Far Sight", i: "spell_nature_farsight", p: "opcional", d: "Ves un punto lejano." },
      firetotem: { n: "Tótem de resistencia al Fuego", en: "Fire Resistance Totem", i: "spell_fireresistancetotem_01", p: "opcional", d: "Más resistencia al Fuego para tu grupo." },
      fttotem: { n: "Tótem Lengua de Fuego", en: "Flametongue Totem", i: "spell_nature_guardianward", p: "opcional", d: "Lengua de Fuego para las armas de tu grupo." },
      wwalk: { n: "Caminar sobre el agua", en: "Water Walking", i: "spell_frost_windwalkon", p: "opcional", d: "Caminas sobre el agua." },
      astral: { n: "Regreso astral", en: "Astral Recall", i: "spell_nature_astralrecal", p: "util", d: "Vuelves a tu piedra de hogar." },
      cota: { n: "Llamada de los ancestros", en: "Call of the Ancestors", i: "spell_shaman_dropall_02", p: "util", fv: true, d: "Segundo juego de tótems guardados." },
      grounding: { n: "Tótem derribador", en: "Grounding Totem", i: "spell_nature_groundingtotem", p: "opcional", d: "Absorbe un hechizo dañino dirigido a tu grupo." },
      reinc: { n: "Reencarnación", en: "Reincarnation", i: "spell_nature_reincarnation", p: "clave", d: "Resucitas tú mismo tras morir. Gasta un Ankh." },
      windfury: { n: "Arma Viento Furioso", en: "Windfury Weapon", i: "spell_nature_cyclone", p: "util", sp: { mejora: "clave" }, d: "Mejora de arma que da ataques adicionales." },
      nrtotem: { n: "Tótem de resistencia a la Naturaleza", en: "Nature Resistance Totem", i: "spell_nature_natureresistancetotem", p: "opcional", d: "Más resistencia a la Naturaleza para tu grupo." },
      ns: { n: "Presteza de la naturaleza", en: "Nature's Swiftness", i: "spell_nature_ravenform", p: "util", tal: "Presteza de la naturaleza" },
      chain: { n: "Cadena de relámpagos", en: "Chain Lightning", i: "spell_nature_chainlightning", p: "util", sp: { elemental: "clave" }, d: "Relámpago que salta a varios enemigos." },
      wftotem: { n: "Tótem Viento Furioso", en: "Windfury Totem", i: "spell_nature_windfury", p: "opcional", d: "Viento Furioso para las armas de tu grupo." },
      sentry: { n: "Tótem centinela", en: "Sentry Totem", i: "spell_nature_removecurse", p: "opcional", d: "Tótem para vigilar una zona." },
      windwall: { n: "Tótem Muro de viento", en: "Windwall Totem", i: "spell_nature_earthbind", p: "opcional", d: "Menos daño a distancia para tu grupo." },
      dcleanse: { n: "Tótem Limpiador de enfermedades", en: "Disease Cleansing Totem", i: "spell_nature_diseasecleansingtotem", p: "opcional", d: "Quita enfermedades a tu grupo." },
      cots: { n: "Llamada de los espíritus", en: "Call of the Spirits", i: "spell_shaman_dropall_03", p: "util", fv: true, d: "Tercer juego de tótems guardados." },
      rotf: { n: "Ira del clarividente", en: "Rage of the Farseer", i: "spell_nature_bloodlust", p: "clave", tal: "Ira del clarividente" },
      chainheal: { n: "Sanación en cadena", en: "Chain Heal", i: "spell_nature_healingwavegreater", p: "util", sp: { restauracion: "clave" }, d: "Curación que salta a varios aliados." },
      lmastery: { n: "Maestría con relámpagos", en: "Lightning Mastery", i: "spell_nature_unrelentingstorm", p: "clave", tal: "Maestría con relámpagos" },
      riptide: { n: "Mareas vivas", en: "Riptide", i: "spell_nature_riptide", p: "clave", tal: "Mareas vivas" },
      goa: { n: "Tótem Gracia del aire", en: "Grace of Air Totem", i: "spell_nature_invisibilitytotem", p: "opcional", d: "Más Agilidad para tu grupo." }
    },
    train: [
      [1, "hwave", 1, ""], [1, "lbolt", 1, ""], [1, "rockbiter", 1, "10c"],
      [4, "eshock", 1, "1s"], [4, "stoneskin", 1, "", "m"],
      [6, "earthbind", 1, ""], [6, "hwave", 2, "1s"],
      [8, "eshock", 2, "1s"], [8, "lbolt", 2, "1s"], [8, "lshield", 1, "1s"], [8, "rockbiter", 2, "1s"], [8, "stoneclaw", 1, "1s"],
      [10, "fshock", 1, "4s"], [10, "searing", 1, "", "m"], [10, "soe", 1, "4s"], [10, "flametongue", 1, "4s"],
      [12, "ancestral", 1, "7s"], [12, "firenova", 1, "7s"], [12, "hwave", 3, "7s"], [12, "purge", 1, "7s"],
      [14, "eshock", 3, "9s"], [14, "lbolt", 3, "9s"], [14, "stoneskin", 2, "9s"],
      [16, "cpoison", 1, "11s"], [16, "lshield", 2, "11s"], [16, "rockbiter", 3, "11s"],
      [18, "fshock", 2, "12s"], [18, "flametongue", 2, "12s"], [18, "hwave", 4, "12s"], [18, "stoneclaw", 2, "12s"], [18, "tremor", 1, "12s"],
      [20, "cote", 1, "23s"], [20, "frostshock", 1, "23s"], [20, "ghostwolf", 1, "23s"], [20, "hstream", 1, "", "m"], [20, "lhw", 1, "23s"],
      [20, "lbolt", 4, "23s"], [20, "searing", 2, "23s"], [20, "recall", 1, "23s"], [20, "frostbrand", 1, "23s"], [20, "wshield", 1, "", "t"],
      [22, "cdisease", 1, "33s"], [22, "firenova", 2, "33s"], [22, "pcleanse", 1, "33s"], [22, "tcall", 1, "33s"], [22, "wbreath", 1, "33s"],
      [24, "ancestral", 2, "34s"], [24, "eshock", 4, "34s"], [24, "hwave", 5, "34s"], [24, "lshield", 3, "34s"], [24, "rockbiter", 4, "34s"],
      [24, "soe", 2, "34s"], [24, "frtotem", 1, "34s"], [24, "stoneskin", 3, "34s"],
      [25, "storm", 1, "", "t"], [25, "manatide", 1, "", "t"],
      [26, "flametongue", 3, "43s"], [26, "lbolt", 5, "43s"], [26, "magma", 1, "43s"], [26, "manaspring", 1, "43s"], [26, "farsight", 1, "43s"],
      [28, "fshock", 3, "50s"], [28, "lhw", 2, "50s"], [28, "stoneclaw", 3, "50s"], [28, "firetotem", 1, "50s"], [28, "fttotem", 1, "50s"],
      [28, "wwalk", 1, "50s"], [28, "frostbrand", 2, "50s"],
      [30, "astral", 1, "57s"], [30, "cota", 1, "57s"], [30, "grounding", 1, "57s"], [30, "hstream", 2, "57s"], [30, "reinc", 1, "57s"],
      [30, "searing", 3, "57s"], [30, "windfury", 1, "57s"], [30, "nrtotem", 1, "57s"], [30, "ns", 1, "", "t"],
      [32, "chain", 1, "70s"], [32, "firenova", 3, "70s"], [32, "hwave", 6, "70s"], [32, "lbolt", 6, "70s"], [32, "lshield", 4, "70s"],
      [32, "purge", 2, "70s"], [32, "wftotem", 1, "70s"],
      [34, "frostshock", 2, "80s"], [34, "sentry", 1, "80s"], [34, "rockbiter", 5, "80s"], [34, "stoneskin", 4, "80s"],
      [36, "eshock", 5, "90s"], [36, "lhw", 3, "90s"], [36, "magma", 2, "90s"], [36, "manaspring", 2, "90s"], [36, "windwall", 1, "90s"],
      [36, "ancestral", 3, "90s"], [36, "flametongue", 4, "90s"],
      [38, "dcleanse", 1, "1g"], [38, "lbolt", 7, "1g"], [38, "stoneclaw", 4, "1g"], [38, "soe", 3, "1g"], [38, "fttotem", 2, "1g"],
      [38, "frtotem", 2, "1g"], [38, "frostbrand", 3, "1g"], [38, "manatide", 2, "1g", "t"],
      [40, "cots", 1, "1g20s"], [40, "chain", 2, "1g20s"], [40, "fshock", 4, "1g20s"], [40, "hstream", 3, "1g20s"], [40, "hwave", 7, "1g20s"],
      [40, "lshield", 5, "1g20s"], [40, "rotf", 1, "", "t"], [40, "searing", 4, "1g20s"], [40, "windfury", 2, "1g20s"], [40, "chainheal", 1, "1g20s"],
      [40, "lmastery", 1, "", "t"], [40, "riptide", 1, "", "t"],
      [42, "firenova", 4, "1g80s"], [42, "wftotem", 2, "1g80s"], [42, "goa", 1, "1g80s"], [42, "firetotem", 2, "1g80s"],
      [44, "lhw", 4, "1g90s"], [44, "lbolt", 8, "1g90s"], [44, "nrtotem", 2, "1g90s"], [44, "rockbiter", 6, "1g90s"], [44, "stoneskin", 5, "1g90s"],
      [46, "frostshock", 3, "2g"], [46, "magma", 3, "2g"], [46, "manaspring", 3, "2g"], [46, "chainheal", 2, "2g"], [46, "flametongue", 5, "2g"], [46, "windwall", 2, "2g"],
      [48, "ancestral", 4, "2g10s"], [48, "chain", 3, "2g10s"], [48, "eshock", 6, "2g10s"], [48, "hwave", 8, "2g10s"], [48, "lshield", 6, "2g10s"],
      [48, "stoneclaw", 5, "2g10s"], [48, "fttotem", 3, "2g10s"], [48, "frostbrand", 4, "2g10s"], [48, "manatide", 3, "2g10s", "t"],
      [50, "hstream", 4, "2g50s"], [50, "lbolt", 9, "2g50s"], [50, "searing", 5, "2g50s"], [50, "windfury", 3, "2g50s"], [50, "riptide", 2, "2g50s", "t"],
      [52, "firenova", 5, "2g60s"], [52, "fshock", 5, "2g60s"], [52, "lhw", 5, "2g60s"], [52, "soe", 4, "2g60s"], [52, "wftotem", 3, "2g60s"],
      [54, "chainheal", 3, "2g70s"], [54, "frtotem", 3, "2g70s"], [54, "rockbiter", 7, "2g70s"], [54, "stoneskin", 6, "2g70s"],
      [56, "chain", 4, "2g80s"], [56, "hwave", 9, "2g80s"], [56, "lbolt", 10, "2g80s"], [56, "lshield", 7, "2g80s"], [56, "magma", 4, "2g80s"],
      [56, "manaspring", 4, "2g80s"], [56, "flametongue", 6, "2g80s"], [56, "goa", 2, "2g80s"], [56, "windwall", 3, "2g80s"],
      [58, "frostshock", 4, "3g20s"], [58, "stoneclaw", 6, "3g20s"], [58, "firetotem", 3, "3g20s"], [58, "fttotem", 4, "3g20s"], [58, "frostbrand", 5, "3g20s"],
      [58, "manatide", 4, "3g20s", "t"],
      [60, "eshock", 7, "3g30s"], [60, "fshock", 6, "", "l"], [60, "hstream", 5, "3g30s"], [60, "hwave", 10, "", "l"], [60, "lhw", 6, "3g30s"],
      [60, "searing", 6, "3g30s"], [60, "soe", 5, "", "l"], [60, "windfury", 4, "3g30s"], [60, "ancestral", 5, "3g30s"], [60, "goa", 3, "", "l"],
      [60, "nrtotem", 3, "3g30s"], [60, "riptide", 3, "3g30s", "t"]
    ]
  };
})();
