/*
 * Guerrero en WoW: Forever: datos de clase, árboles de talentos y habilidades del instructor.
 * Talentos: filas, columnas, rangos y requisitos de la calculadora de Wowhead (cliente 1.60.1, diciembre de 2026); las
 * descripciones, resumidas de metabot.gg y zockify.com.
 * Repartos (revisados el 19 de diciembre de 2026 con Icy Veins, Wowhead, Forever Hispano, ConquestCapped y WoW Forever Tools):
 *   - Armas (33/16/2), Icy Veins, 17 de diciembre.
 *   - Furia (11/40/0), Wowhead, 14 de diciembre.
 *   - Protección (4/16/31), Icy Veins, 16 de noviembre.
 * Instructor: lista de hechizos de Forever de method.gg.
 */
(function () {
  "use strict";
  var WF = window.WF;
  WF.classes = WF.classes || {}; WF.talentTrees = WF.talentTrees || {}; WF.trainer = WF.trainer || {};

  WF.classes.guerrero = {
    name: "Guerrero",
    icon: "classicon_warrior",
    races: ["humano", "enano", "elfo", "gnomo", "sky_a", "orco", "nomuerto", "tauren", "trol", "sky_h"],
    defaultChar: { faction: "horda", race: "orco" },
    defaultSpec: "armas",
    talentSource: "Árboles de Forever (cliente 1.60.1, diciembre de 2026), contrastados con la calculadora de Wowhead: filas, columnas, rangos y requisitos coinciden.",
    changes: [
      { t: "Ira por velocidad de arma", d: "Tus golpes automáticos dan Ira según la velocidad del arma, no según el daño. Los críticos siguen dando más." },
      { t: "Ataque victorioso", d: "Nuevo a nivel 20: tras matar a un enemigo que da experiencia, golpea y te cura un 10 % de la salud máxima. 30 s de reutilización." },
      { t: "Maestría táctica de base", d: "Al cambiar de actitud conservas 10 de Ira sin talentos; Maestría táctica mejorada añade hasta 15 más." },
      { t: "Atronar en Actitud defensiva", d: "Ya no tienes que salir de Actitud defensiva para usar Atronar." },
      { t: "Muro de escudo y Represalias", d: "15 min de reutilización (antes 30) y ya no comparten reutilización entre sí ni con Temeridad." },
      { t: "La armadura no quita Ira", d: "La armadura y los escudos de absorción ya no reducen la Ira que ganas al recibir golpes." },
      { t: "Talentos nuevos", d: "Golpe de lanza, Emoción sangrienta, Precisión furiosa, Golpes temerarios, Bebedor de sangre, Vanguardia, Desafío y Bastión, entre otros. Maestro de armas sustituye a las especializaciones por tipo de arma." }
    ],
    faq: [
      { q: "¿Qué rama uso para subir de nivel con el Guerrero?", a: "Armas: un arma a dos manos lenta, Golpe de lanza a 25 y Golpe mortal a 40. Furia también va bien con dos armas desde 20 y Sed de sangre a 40." },
      { q: "¿Cuándo consigo las actitudes?", a: "Actitud defensiva con la misión de clase de nivel 10 y Actitud rabiosa con la de nivel 30." },
      { q: "¿Qué cambia en Forever para el Guerrero?", a: "La Ira llega según la velocidad del arma, tienes Ataque victorioso a 20, conservas 10 de Ira al cambiar de actitud y los árboles traen talentos nuevos como Golpe de lanza o Bastión." },
      { q: "¿Cuántos puntos de talento tengo a nivel 60?", a: "51: el primero a nivel 10 y luego uno por nivel. Cada fila pide 5 puntos más en ese árbol." }
    ],
    milestones: [
      { lvl: 10, t: "Actitud defensiva", d: "Misión de clase de nivel 10. Desde aquí puedes tanquear mazmorras pequeñas." },
      { lvl: 14, t: "Maestría táctica", d: "Conservas 10 de Ira al cambiar de actitud: Abrumar y Revancha dejan de costar tanto." },
      { lvl: 20, t: "Ataque victorioso", d: "Curación gratis tras cada muerte: encadena enemigos sin parar a comer." },
      { lvl: 30, t: "Actitud rabiosa", d: "Misión de clase de nivel 30: Interceptar, Ira rabiosa y más crítico." },
      { lvl: 40, t: "Placas", d: "Entrena Placas en tu instructor y cambia las piezas de malla en cuanto puedas." },
      { lvl: 60, t: "Equipo previo a banda", d: "Set de mazmorra Valor, Mano de la justicia y Amplitud de Puño Negro." }
    ],
    gear: [
      { from: 1, to: 10, items: [
        { n: "Arma a dos manos del vendedor", q: "c", s: "Dos manos", src: "Vendedor de armas de tu ciudad", note: "Cuanto más lenta, más daño por golpe." },
        { n: "Piezas verdes «del Oso» y «del Tigre»", s: "Cualquiera", src: "Subasta o botín", note: "Fuerza y Aguante para Armas y Furia." }
      ]},
      { from: 10, to: 20, items: [
        { n: "Martillo poderoso de acometida", q: "r", en: "Smite's Mighty Hammer", s: "Dos manos", specs: ["armas", "proteccion"], src: "Minas de la Muerte (Sr. Golpin)", note: "Maza a dos manos para todo el tramo." },
        { n: "Púa cruel", q: "r", en: "Cruel Barb", s: "Una mano", specs: ["furia"], src: "Minas de la Muerte (Edwin VanCleef)", note: "Espada de una mano para empezar con dos armas." },
        { n: "Malla «del Oso»", s: "Malla", src: "Subasta", note: "Desde 1 ya puedes llevar malla." }
      ]},
      { from: 20, to: 30, items: [
        { n: "Recompensas de Castillo de Colmillo Oscuro", q: "r", s: "Varias", src: "Castillo de Colmillo Oscuro", note: "Revisa las misiones de la mazmorra: dan equipo azul." },
        { n: "Escudo con Aguante", specs: ["proteccion"], s: "Escudo", src: "Subasta o mazmorras", note: "El valor de bloqueo sube el daño de Embate con escudo." },
        { specs: ["furia"], n: "Cuchilla de carnicero", q: "r", en: "Butcher's Cleaver", s: "Hacha de una mano", src: "Castillo de Colmillo Oscuro (Zarpador el Carnicero)", note: "Hacha rápida para la mano principal hasta el Monasterio." }
      ]},
      { from: 30, to: 40, items: [
        { n: "Devastador", q: "r", en: "Ravager", s: "Dos manos", specs: ["armas"], src: "Monasterio Escarlata: Armería (Herod)", note: "Hacha que gira y golpea a todo lo cercano." },
        { n: "Hombreras de Herod", q: "r", en: "Herod's Shoulder", s: "Malla", src: "Monasterio Escarlata: Armería (Herod)", note: "Aguante y poder de ataque." },
        { n: "Armas de una mano «del Tigre»", specs: ["furia"], s: "Una mano", src: "Subasta", note: "Para Furia, la velocidad del arma principal pesa más que la de la secundaria." },
        { specs: ["armas"], n: "Hacha espirálica", q: "r", en: "Whirlwind Axe", s: "Hacha a dos manos", src: "Misión de clase de nivel 30 (Bath'rah el Vigía del Viento, Montañas de Alterac)", note: "La mejor arma a dos manos del tramo y no depende de la suerte." }
      ]},
      { from: 40, to: 50, items: [
        { n: "Sul'thraze el Azotador", q: "e", en: "Sul'thraze the Lasher", s: "Dos manos", specs: ["armas"], src: "Zul'Farrak (une Jang'thraze y Sang'thraze)", note: "Una de las mejores armas a dos manos hasta 60." },
        { n: "Placas «del Oso»", s: "Placas", src: "Subasta y mazmorras", note: "Desde 40 llevas placas: cambia la malla por placas." },
        { specs: ["armas"], n: "El Rompepiedras", q: "r", en: "The Rockpounder", s: "Maza a dos manos", src: "Uldaman (Archaedas)", note: "Maza lenta a dos manos con Fuerza y crítico." }
      ]},
      { from: 50, to: 60, items: [
        { n: "Set Valor", q: "r", en: "Battlegear of Valor", s: "Set de mazmorra", src: "Roca Negra, Scholomance, Stratholme", note: "Tu set de mazmorra." },
        { n: "Mano de la justicia", q: "r", en: "Hand of Justice", s: "Abalorio", src: "Profundidades de Roca Negra", note: "Ataques adicionales: abalorio previo a banda." },
        { n: "Amplitud de Puño Negro", q: "r", en: "Blackhand's Breadth", s: "Abalorio", src: "Cumbre de Roca Negra superior (Drakkisath)", note: "Crítico." },
        { n: "Cota del gladiador salvaje", q: "e", en: "Savage Gladiator Chain", s: "Malla", src: "Profundidades de Roca Negra (Anillo de la Ley)", note: "Pechera de malla con Fuerza, Agilidad, Aguante y crítico; se sigue usando a 60." }
      ]}
    ],
    specs: {
      armas: {
        name: "Armas", tree: 0, icon: "ability_warrior_savageblow", summary: "Arma a dos manos y Golpe mortal",
        intro: "Armas hasta Golpe mortal a nivel 40 con un arma a dos manos: Desgarrar y Cargar mejorados primero, Maestría táctica mejorada, Golpe de lanza a 25, Golpes de barrido a 30 y Embate mejorado a 36. Después, Furia para crítico e Ira, y Empalar al final. Es la rama más estable para subir solo.",
        source: { n: "Icy Veins", d: "17 de diciembre de 2026" },
        keys: ["Desgarrar mejorado", "Golpe de lanza", "Golpes de barrido", "Golpe mortal"],
        talents: [
          [10, 12, "Desgarrar mejorado", "3/3", "Armas"],
          [13, 14, "Desvío", "2/5", "Armas"],
          [15, 16, "Abrumar mejorado", "2/2", "Armas"],
          [17, 18, "Cargar mejorada", "2/2", "Armas"],
          [19, 21, "Maestría táctica mejorada", "3/3", "Armas"],
          [22, 22, "Gestión de la ira", "1/1", "Armas"],
          [23, 24, "Heridas profundas", "2/3", "Armas"],
          [25, 25, "Golpe de lanza", "1/1", "Armas"],
          [26, 28, "Especialización en armas de dos manos", "3/3", "Armas"],
          [29, 29, "Heridas profundas", "3/3", "Armas"],
          [30, 30, "Golpes de barrido", "1/1", "Armas"],
          [31, 32, "Emoción sangrienta", "2/2", "Armas"],
          [33, 34, "Maestro de armas", "2/5", "Armas"],
          [35, 36, "Embate mejorado", "2/2", "Armas"],
          [37, 39, "Maestro de armas", "5/5", "Armas"],
          [40, 40, "Golpe mortal", "1/1", "Armas"],
          [41, 45, "Crueldad", "5/5", "Furia"],
          [46, 50, "Ira persistente", "5/5", "Furia"],
          [51, 55, "Enfurecer", "5/5", "Furia"],
          [56, 56, "Golpes temerarios", "1/1", "Furia"],
          [57, 58, "Ira sangrienta mejorada", "2/2", "Protección"],
          [59, 60, "Empalar", "2/2", "Armas"]
        ],
        keyTalents: [
          { tree: "Armas", t: "Desgarrar mejorado y Emoción sangrienta", d: "Desgarrar pega más y, desde 31, tus golpes sobre quien sangra pueden activar Abrumar." },
          { tree: "Armas", t: "Cargar mejorada y Maestría táctica mejorada", d: "Empiezas cada combate con Ira y la conservas al cambiar de actitud." },
          { tree: "Armas", t: "Golpe de lanza", d: "Golpe nuevo de Forever que genera Ira y pega más a gigantes, dragonantes y jinetes." },
          { tree: "Armas", t: "Golpes de barrido", d: "Para tirones de dos o tres enemigos: tus golpes alcanzan a uno más." },
          { tree: "Armas", t: "Maestro de armas y Golpe mortal", d: "Un beneficio según tu tipo de arma y, desde 40, tu golpe principal." },
          { tree: "Furia", t: "Crueldad, Enfurecer y Golpes temerarios", d: "Crítico, daño extra al atacar o recibir críticos e Ira a cambio de salud." }
        ],
        flexTalents: [
          { t: "Cólera desatada en vez de Ira persistente", when: "Si prefieres generar Ira en combate antes que conservarla entre enemigos." },
          { t: "Golpe heroico mejorado", when: "Si todavía no tienes un arma lenta y usas mucho Golpe heroico." },
          { t: "Seccionar mejorado", when: "Para que los enemigos que huyen no se lleven a sus amigos." }
        ],
        stats: [
          { stat: "Fuerza", note: "Poder de ataque: el daño de todos tus golpes." },
          { stat: "Daño del arma", note: "Golpe mortal, Embate y Abrumar escalan con el arma: la más lenta y fuerte que encuentres." },
          { stat: "Crítico", note: "Activa Heridas profundas, Enfurecer y más Ira." },
          { stat: "Golpe", note: "Fallar un Golpe mortal cuesta mucho: busca un 5–6 % a nivel 60." },
          { stat: "Aguante", note: "Para aguantar tirones grandes." }
        ],
        route: [
          { from: 1, to: 9, text: "Cargar, Desgarrar y Golpe heroico. Come entre combates: aún no tienes cómo curarte." },
          { from: 10, to: 19, text: "Haz la misión de Actitud defensiva y usa un arma a dos manos lenta." },
          { from: 20, to: 39, text: "Ataque victorioso tras cada muerte: tira de un enemigo detrás de otro sin parar a comer." },
          { from: 40, to: 60, text: "Golpe mortal en cada reutilización y Golpes de barrido para dos enemigos." }
        ],
        tips: [
          { from: 1, to: 9, list: ["Abre con Cargar: te da Ira para el primer golpe.", "Desgarrar en enemigos que duran; no en los que mueren rápido."] },
          { from: 10, to: 19, list: ["Guarda la Ira para Abrumar cuando el enemigo esquive.", "Vende lo que no uses: la misión de Actitud rabiosa pide dinero de viaje."] },
          { from: 20, to: 39, list: ["Ataque victorioso es gratis: úsalo en cuanto se encienda.", "Con Maestría táctica mejorada, cambia de actitud sin miedo."] },
          { from: 40, to: 60, list: ["Golpe mortal también reduce la curación del enemigo.", "Embate mejorado ya no retrasa tu golpe automático: úsalo como relleno."] }
        ]
      },
      furia: {
        name: "Furia", tree: 1, icon: "ability_warrior_innerrage", summary: "Dos armas, crítico y Sed de sangre",
        intro: "Furia con dos armas hasta Sed de sangre a nivel 40: Crueldad y Cólera desatada primero, Golpes temerarios a 25, Especialización en doble empuñadura desde 26, Deseo de muerte a 30 y Ráfaga a 35. Después, Precisión furiosa para acertar más con la mano secundaria, y Desvío y Maestría táctica mejorada en Armas. Pide buen equipo pero pega mucho.",
        source: { n: "Wowhead", d: "14 de diciembre de 2026" },
        keys: ["Crueldad", "Cólera desatada", "Deseo de muerte", "Sed de sangre"],
        talents: [
          [10, 14, "Crueldad", "5/5", "Furia"],
          [15, 19, "Cólera desatada", "5/5", "Furia"],
          [20, 21, "Enfurecer", "2/5", "Furia"],
          [22, 24, "Locura sangrienta", "3/3", "Furia"],
          [25, 25, "Golpes temerarios", "1/1", "Furia"],
          [26, 29, "Especialización en doble empuñadura", "4/5", "Furia"],
          [30, 30, "Deseo de muerte", "1/1", "Furia"],
          [31, 32, "Bebedor de sangre", "2/2", "Furia"],
          [33, 33, "Especialización en doble empuñadura", "5/5", "Furia"],
          [34, 34, "Enfurecer", "3/5", "Furia"],
          [35, 37, "Ráfaga", "3/3", "Furia"],
          [38, 39, "Torbellino mejorado", "2/2", "Furia"],
          [40, 40, "Sed de sangre", "1/1", "Furia"],
          [41, 42, "Enfurecer", "5/5", "Furia"],
          [43, 45, "Precisión furiosa", "3/3", "Furia"],
          [46, 50, "Desvío", "5/5", "Armas"],
          [51, 52, "Ejecutar mejorado", "2/2", "Furia"],
          [53, 54, "Ira rabiosa mejorada", "2/2", "Furia"],
          [55, 56, "Abrumar mejorado", "2/2", "Armas"],
          [57, 59, "Maestría táctica mejorada", "3/3", "Armas"],
          [60, 60, "Gestión de la ira", "1/1", "Armas"]
        ],
        keyTalents: [
          { tree: "Furia", t: "Crueldad y Cólera desatada", d: "Más crítico y más Ira por golpe: la base de la rama." },
          { tree: "Furia", t: "Locura sangrienta y Bebedor de sangre", d: "Recuperas salud tras golpes fuertes y al enfurecerte: menos paradas a comer." },
          { tree: "Furia", t: "Especialización en doble empuñadura", d: "Hasta un 25 % más de daño y un 50 % más de Ira con la mano secundaria." },
          { tree: "Furia", t: "Deseo de muerte y Ráfaga", d: "Tu enfriamiento grande desde 30 y golpes más rápidos tras cada crítico." },
          { tree: "Furia", t: "Sed de sangre y Precisión furiosa", d: "Tu golpe principal desde 40; después, menos fallos con la mano secundaria." },
          { tree: "Armas", t: "Desvío y Maestría táctica mejorada", d: "Paras más golpes y cambias de actitud sin perder la Ira." }
        ],
        flexTalents: [
          { t: "Precisión furiosa antes", when: "Si llevas dos armas desde 20 y notas muchos fallos con la secundaria." },
          { t: "Aullido perforador", when: "Si haces mucho JcJ o tiras de grupos que huyen." },
          { t: "Interceptar mejorado", when: "Si cambias mucho de objetivo o haces JcJ." }
        ],
        stats: [
          { stat: "Fuerza", note: "Poder de ataque para las dos armas." },
          { stat: "Golpe", note: "Con dos armas fallas mucho más: es tu estadística más valiosa hasta el tope." },
          { stat: "Crítico", note: "Activa Ráfaga, Enfurecer y Bebedor de sangre." },
          { stat: "Velocidad del arma principal", note: "Sed de sangre escala con el poder de ataque, pero Torbellino y Golpe heroico usan el arma." },
          { stat: "Aguante", note: "Recibes golpes sin escudo." }
        ],
        route: [
          { from: 1, to: 19, text: "Arma a dos manos lenta: las dos armas compensan a partir de 20." },
          { from: 20, to: 29, text: "Pasa a dos armas de una mano en cuanto tengas dos decentes. Golpe heroico como sumidero de Ira." },
          { from: 30, to: 39, text: "Deseo de muerte para élites y tirones malos. Ataque victorioso tras cada muerte." },
          { from: 40, to: 60, text: "Sed de sangre en cada reutilización, Torbellino para varios enemigos." }
        ],
        tips: [
          { from: 1, to: 29, list: ["Con dos armas la Ira llega más rápido: gástala en Golpe heroico.", "Busca equipo con golpe antes que con crítico."] },
          { from: 30, to: 60, list: ["Deseo de muerte también te hace inmune al miedo.", "Golpes temerarios da Ira extra durante 8 s a cambio de salud: úsalo al empezar el combate."] }
        ]
      },
      proteccion: {
        name: "Protección", tree: 2, icon: "ability_warrior_defensivestance", summary: "Escudo y amenaza: para tanquear",
        intro: "Escudo desde el primer punto: Especialización en escudos y Revancha mejorada, Maestro de la defensa a 20, Última resistencia a 23, Vanguardia a 25 para cargar en Actitud defensiva, Golpe conmocionador a 33 y Embate con escudo a 40. Después, Furia para crítico e Ira. Sube más despacio en misiones, pero encuentras grupo para mazmorras al momento.",
        source: { n: "Icy Veins", d: "16 de noviembre de 2026" },
        keys: ["Revancha mejorada", "Maestro de la defensa", "Vanguardia", "Embate con escudo"],
        talents: [
          [10, 14, "Especialización en escudos", "5/5", "Protección"],
          [15, 17, "Revancha mejorada", "3/3", "Protección"],
          [18, 19, "Atronar mejorado", "2/3", "Protección"],
          [20, 21, "Maestro de la defensa", "2/2", "Protección"],
          [22, 22, "Atronar mejorado", "3/3", "Protección"],
          [23, 23, "Última resistencia", "1/1", "Protección"],
          [24, 24, "Desafío", "1/3", "Protección"],
          [25, 25, "Vanguardia", "1/1", "Protección"],
          [26, 28, "Hender armadura mejorado", "3/3", "Protección"],
          [29, 29, "Desafío", "2/3", "Protección"],
          [30, 32, "Ira concentrada", "3/3", "Protección"],
          [33, 33, "Golpe conmocionador", "1/1", "Protección"],
          [34, 34, "Desafío", "3/3", "Protección"],
          [35, 39, "Bastión", "5/5", "Protección"],
          [40, 40, "Embate con escudo", "1/1", "Protección"],
          [41, 43, "Desgarrar mejorado", "3/3", "Armas"],
          [44, 48, "Crueldad", "5/5", "Furia"],
          [49, 53, "Cólera desatada", "5/5", "Furia"],
          [54, 58, "Enfurecer", "5/5", "Furia"],
          [59, 59, "Golpes temerarios", "1/1", "Furia"],
          [60, 60, "Desvío", "1/5", "Armas"]
        ],
        keyTalents: [
          { tree: "Protección", t: "Especialización en escudos y Maestro de la defensa", d: "Más bloqueo y 5 de Ira cada vez que bloqueas, esquivas o paras con escudo." },
          { tree: "Protección", t: "Revancha mejorada", d: "Hasta un 60 % más de daño con un golpe muy barato: desde 17 es tu mejor golpe." },
          { tree: "Protección", t: "Vanguardia", d: "Cargar en Actitud defensiva: abres los tirones sin cambiar de actitud." },
          { tree: "Protección", t: "Desafío e Ira concentrada", d: "Talentos nuevos: más amenaza con escudo y habilidades más baratas." },
          { tree: "Protección", t: "Bastión y Embate con escudo", d: "Hasta un 10 % más de daño con escudo y, desde 40, un golpe de mucha amenaza." },
          { tree: "Furia", t: "Crueldad, Cólera desatada y Enfurecer", d: "Más crítico, más Ira y más daño para matar más rápido mientras subes." }
        ],
        flexTalents: [
          { t: "Voluntad de hierro", when: "Si los aturdimientos y miedos te matan en mazmorras." },
          { t: "Azote de escudo mejorado", when: "Para silenciar lanzadores en grupo." },
          { t: "Anticipación", when: "Cuando tanquees élites o jefes de nivel más alto." }
        ],
        stats: [
          { stat: "Aguante", note: "Salud para aguantar a los jefes." },
          { stat: "Defensa", note: "Menos golpes críticos y aplastantes contra ti." },
          { stat: "Valor de bloqueo", note: "Embate con escudo escala con él." },
          { stat: "Fuerza", note: "Más valor de bloqueo y más daño." },
          { stat: "Golpe", note: "Que tus golpes de amenaza no fallen." }
        ],
        route: [
          { from: 1, to: 13, text: "Arma a dos manos para las misiones: hasta Revancha, a nivel 14, el escudo solo te frena." },
          { from: 14, to: 39, text: "Arma de una mano y escudo. Revancha y Ataque victorioso te mantienen vivo; Atronar para tirones de varios enemigos." },
          { from: 40, to: 60, text: "Embate con escudo en cada reutilización y Hender armadura para mantener la amenaza." }
        ],
        tips: [
          { from: 1, to: 29, list: ["Revancha cuesta poco y pega fuerte: úsala cada vez que se encienda.", "Con Maestro de la defensa no te faltará Ira aunque no golpees mucho."] },
          { from: 30, to: 60, list: ["Golpe conmocionador aturde 5 s: interrumpe a los lanzadores.", "Muro de escudo cada 15 min (11 con el talento): úsalo sin miedo en los jefes."] }
        ]
      }
    }
  };

  WF.talentTrees.guerrero = [
    { id: "arms", name: "Armas", talents: [
      { id: "a1", n: "Golpe heroico mejorado", en: "Improved Heroic Strike", r: 0, c: 0, max: 3, i: "ability_rogue_ambush", d: "Golpe heroico cuesta hasta 3 de Ira menos." },
      { id: "a2", n: "Desvío", en: "Deflection", r: 0, c: 1, max: 5, i: "ability_parry", d: "Hasta un 5 % más de probabilidad de parar." },
      { id: "a3", n: "Desgarrar mejorado", en: "Improved Rend", r: 0, c: 2, max: 3, i: "ability_gouge", d: "Desgarrar hace hasta un 36 % más de daño." },
      { id: "a4", n: "Cargar mejorada", en: "Improved Charge", r: 1, c: 0, max: 2, i: "ability_warrior_charge", d: "Cargar da hasta 6 de Ira más." },
      { id: "a5", n: "Maestría táctica mejorada", en: "Improved Tactical Mastery", r: 1, c: 1, max: 3, i: "spell_nature_enchantarmor", fv: "cambia", d: "Al cambiar de actitud conservas hasta 15 de Ira más (25 en total con la base)." },
      { id: "a6", n: "Abrumar mejorado", en: "Improved Overpower", r: 1, c: 3, max: 2, i: "inv_sword_05", fv: "cambia", d: "Abrumar tiene hasta un 50 % más de crítico." },
      { id: "a7", n: "Gestión de la ira", en: "Anger Management", r: 2, c: 1, max: 1, i: "spell_holy_blessingofstamina", req: "a5", d: "Generas 1 de Ira cada 3 s en combate y pierdes menos fuera de él." },
      { id: "a8", n: "Heridas profundas", en: "Deep Wounds", r: 2, c: 2, max: 3, i: "ability_backstab", req: "a3", d: "Tus críticos hacen sangrar al objetivo durante 12 s." },
      { id: "a9", n: "Golpe de lanza", en: "Spearing Strike", r: 3, c: 0, max: 1, i: "inv_spear_01", fv: "nuevo", d: "Golpe del 75 % del daño del arma que genera 15 de Ira; hace el doble a gigantes, dragonantes y jinetes, y los desmonta. 15 s de reutilización. Actitud de batalla." },
      { id: "a10", n: "Especialización en armas de dos manos", en: "Two-Handed Weapon Specialization", r: 3, c: 1, max: 3, i: "inv_axe_09", fv: "cambia", d: "Hasta un 6 % más de daño con armas a dos manos." },
      { id: "a11", n: "Empalar", en: "Impale", r: 3, c: 2, max: 2, i: "ability_searingarrow", req: "a8", d: "Los críticos de tus habilidades hacen hasta un 20 % más de daño." },
      { id: "a12", n: "Emoción sangrienta", en: "Bloodthrill", r: 4, c: 0, max: 2, i: "inv_sword_01", fv: "nuevo", d: "Tus golpes con el arma principal contra objetivos con Desgarrar pueden activar Abrumar." },
      { id: "a13", n: "Golpes de barrido", en: "Sweeping Strikes", r: 4, c: 1, max: 1, i: "ability_rogue_slicedice", d: "Tus 5 siguientes ataques golpean también a un enemigo cercano." },
      { id: "a14", n: "Maestro de armas", en: "Weaponmaster", r: 4, c: 2, max: 5, i: "garrison_weaponupgrade", fv: "cambia", d: "Bonificación según el arma: hachas y armas de asta, +5 % de crítico; mazas y bastones ignoran un 15 % de armadura; espadas, 5 % de ataque adicional." },
      { id: "a15", n: "Embate mejorado", en: "Improved Slam", r: 5, c: 0, max: 2, i: "ability_warrior_decisivestrike", fv: "cambia", d: "Embate se lanza más rápido, se reutiliza antes y ya no retrasa tu golpe automático." },
      { id: "a16", n: "Seccionar mejorado", en: "Improved Hamstring", r: 5, c: 2, max: 3, i: "ability_shockwave", d: "Seccionar puede inmovilizar al objetivo 5 s." },
      { id: "a17", n: "Golpe mortal", en: "Mortal Strike", r: 6, c: 1, max: 1, i: "ability_warrior_savageblow", req: "a13", fv: "cambia", d: "Golpe del 150 % del daño del arma que reduce un 50 % la curación que recibe el objetivo durante 10 s." }
    ]},
    { id: "fury", name: "Furia", talents: [
      { id: "f1", n: "Voz atronadora", en: "Booming Voice", r: 0, c: 1, max: 5, i: "spell_nature_purge", fv: "cambia", d: "Tus gritos llegan hasta un 50 % más lejos y cuestan hasta un 25 % menos de Ira." },
      { id: "f2", n: "Crueldad", en: "Cruelty", r: 0, c: 2, max: 5, i: "ability_rogue_eviscerate", d: "Hasta un 5 % más de crítico cuerpo a cuerpo." },
      { id: "f3", n: "Ira persistente", en: "Lingering Rage", r: 1, c: 1, max: 5, i: "ability_warrior_secondwind", fv: "nuevo", d: "Fuera de combate, tu Ira tarda hasta 10 s más en empezar a bajar." },
      { id: "f4", n: "Cólera desatada", en: "Unbridled Wrath", r: 1, c: 2, max: 5, i: "spell_nature_stoneclawtotem", d: "Tus golpes tienen hasta un 60 % de probabilidad de darte 1 de Ira extra." },
      { id: "f5", n: "Precisión furiosa", en: "Furious Precision", r: 2, c: 0, max: 3, i: "ability_warrior_incite", fv: "nuevo", d: "Hasta un 10 % más de probabilidad de golpe con la mano secundaria." },
      { id: "f6", n: "Aullido perforador", en: "Piercing Howl", r: 2, c: 1, max: 1, i: "spell_shadow_deathscream", d: "Aturde a los enemigos cercanos: un 50 % más lentos durante 6 s." },
      { id: "f7", n: "Locura sangrienta", en: "Blood Craze", r: 2, c: 2, max: 3, i: "spell_shadow_summonimp", d: "Tras recibir un crítico o un golpe muy fuerte, recuperas salud durante 6 s." },
      { id: "f8", n: "Enfurecer", en: "Enrage", r: 2, c: 3, max: 5, i: "spell_shadow_unholyfrenzy", fv: "cambia", d: "Tus ataques tienen un 30 % de probabilidad de darte hasta un 10 % más de daño Físico durante 12 s; si recibes un crítico, es seguro y sube hasta un 25 %." },
      { id: "f9", n: "Especialización en doble empuñadura", en: "Dual Wield Specialization", r: 3, c: 0, max: 5, i: "ability_dualwield", d: "Hasta un 25 % más de daño y un 50 % más de Ira con la mano secundaria." },
      { id: "f10", n: "Golpes temerarios", en: "Reckless Swings", r: 3, c: 1, max: 1, i: "ability_warrior_bloodfrenzy", fv: "nuevo", d: "Tus 4 siguientes golpes dan 5 de Ira extra durante 8 s. Cuesta salud; 15 s de reutilización." },
      { id: "f11", n: "Ejecutar mejorado", en: "Improved Execute", r: 3, c: 3, max: 2, i: "inv_sword_48", fv: "cambia", d: "Ejecutar cuesta menos Ira." },
      { id: "f12", n: "Ira rabiosa mejorada", en: "Improved Berserker Rage", r: 4, c: 0, max: 2, i: "spell_nature_ancestralguardian", fv: "cambia", d: "Ira rabiosa te da 5 de Ira y puede quitarte efectos de lentitud." },
      { id: "f13", n: "Deseo de muerte", en: "Death Wish", r: 4, c: 1, max: 1, i: "spell_shadow_deathpact", fv: "cambia", d: "Un 20 % más de daño Físico e inmunidad al miedo durante 30 s; recibes un 5 % más de daño." },
      { id: "f14", n: "Bebedor de sangre", en: "Gore Drinker", r: 4, c: 2, max: 2, i: "racial_troll_berserk", req: "f7", fv: "nuevo", d: "Tras enfurecerte (Enfurecer, Ira sangrienta, Deseo de muerte…), tus 3 siguientes golpes te curan." },
      { id: "f15", n: "Interceptar mejorado", en: "Improved Intercept", r: 4, c: 3, max: 2, i: "ability_rogue_sprint", d: "Interceptar se reutiliza hasta 10 s antes." },
      { id: "f16", n: "Torbellino mejorado", en: "Improved Whirlwind", r: 5, c: 0, max: 2, i: "ability_whirlwind", fv: "nuevo", d: "Torbellino se reutiliza antes y pega más al enemigo más cercano." },
      { id: "f17", n: "Ráfaga", en: "Flurry", r: 5, c: 2, max: 3, i: "ability_ghoulfrenzy", fv: "cambia", d: "Tras un crítico, tus 3 siguientes golpes son hasta un 30 % más rápidos." },
      { id: "f18", n: "Sed de sangre", en: "Bloodthirst", r: 6, c: 1, max: 1, i: "spell_nature_bloodlust", req: "f13", fv: "cambia", d: "Golpe instantáneo según tu poder de ataque; además corres un 10 % más rápido durante 10 s." }
    ]},
    { id: "prot", name: "Protección", talents: [
      { id: "p1", n: "Ira sangrienta mejorada", en: "Improved Bloodrage", r: 0, c: 0, max: 2, i: "ability_racial_bloodrage", fv: "cambia", d: "Ira sangrienta da hasta un 50 % más de Ira." },
      { id: "p2", n: "Especialización en escudos", en: "Shield Specialization", r: 0, c: 1, max: 5, i: "inv_shield_06", fv: "cambia", d: "Hasta un 5 % más de bloqueo; al bloquear puedes ganar 5 de Ira." },
      { id: "p3", n: "Voluntad de hierro", en: "Iron Will", r: 0, c: 2, max: 3, i: "spell_magic_magearmor", fv: "nuevo", d: "Los aturdimientos y los miedos sobre ti duran hasta un 15 % menos. Desde el 15 de diciembre tiene 3 rangos." },
      { id: "p4", n: "Revancha mejorada", en: "Improved Revenge", r: 1, c: 2, max: 3, i: "ability_warrior_revenge", fv: "cambia", d: "Revancha hace hasta un 60 % más de daño." },
      { id: "p5", n: "Anticipación", en: "Anticipation", r: 1, c: 0, max: 5, i: "spell_nature_mirrorimage", fv: "cambia", d: "Hasta 20 puntos más de defensa." },
      { id: "p6", n: "Atronar mejorado", en: "Improved Thunder Clap", r: 1, c: 3, max: 3, i: "ability_thunderclap", fv: "cambia", d: "Atronar cuesta menos Ira." },
      { id: "p7", n: "Última resistencia", en: "Last Stand", r: 2, c: 0, max: 1, i: "spell_holy_ashestoashes", fv: "cambia", d: "Ganas un 30 % de salud máxima durante 20 s." },
      { id: "p8", n: "Maestro de la defensa", en: "Master of Defense", r: 2, c: 1, max: 2, i: "ability_warrior_shieldguard", req: "p2", fv: "nuevo", d: "Al esquivar o parar con escudo puedes ganar 5 de Ira (siempre con 2 puntos)." },
      { id: "p9", n: "Desarmar mejorado", en: "Improved Disarm", r: 2, c: 2, max: 3, i: "ability_warrior_disarm", d: "Desarmar se reutiliza antes." },
      { id: "p10", n: "Desafío", en: "Defiance", r: 2, c: 3, max: 3, i: "ability_warrior_innerrage", fv: "nuevo", d: "Hasta un 20 % más de amenaza en Actitud defensiva con escudo." },
      { id: "p11", n: "Hender armadura mejorado", en: "Improved Sunder Armor", r: 3, c: 0, max: 3, i: "ability_warrior_sunder", d: "Hender armadura cuesta hasta 3 de Ira menos." },
      { id: "p12", n: "Vanguardia", en: "Vanguard", r: 3, c: 1, max: 1, i: "ability_warrior_shieldcharge", fv: "nuevo", d: "Puedes usar Cargar en Actitud defensiva." },
      { id: "p13", n: "Azote de escudo mejorado", en: "Improved Shield Bash", r: 3, c: 2, max: 2, i: "ability_warrior_shieldbash", d: "Azote de escudo puede silenciar al objetivo 3 s." },
      { id: "p14", n: "Muro de escudo mejorado", en: "Improved Shield Wall", r: 4, c: 0, max: 2, i: "ability_warrior_shieldwall", fv: "cambia", d: "Muro de escudo se reutiliza hasta 11 min antes." },
      { id: "p15", n: "Golpe conmocionador", en: "Concussion Blow", r: 4, c: 1, max: 1, i: "ability_thunderbolt", d: "Aturde al objetivo 5 s." },
      { id: "p16", n: "Ira concentrada", en: "Focused Rage", r: 4, c: 2, max: 3, i: "ability_warrior_focusedrage", fv: "nuevo", d: "Tus habilidades ofensivas cuestan hasta 3 de Ira menos." },
      { id: "p17", n: "Bastión", en: "Bastion", r: 5, c: 2, max: 5, i: "inv_shield_04", fv: "cambia", d: "Hasta un 10 % más de daño mientras llevas escudo. Sustituye a la especialización en armas de una mano." },
      { id: "p18", n: "Embate con escudo", en: "Shield Slam", r: 6, c: 1, max: 1, i: "inv_shield_05", req: "p15", d: "Golpe con el escudo que escala con el valor de bloqueo, genera mucha amenaza y puede quitar un efecto mágico." }
    ]}
  ];

  WF.trainer.guerrero = {
    info: {
      bshout: { n: "Grito de batalla", en: "Battle Shout", i: "ability_warrior_battleshout", p: "clave", d: "Más poder de ataque para ti y tu grupo durante 2 min." },
      bstance: { n: "Actitud de batalla", en: "Battle Stance", i: "ability_warrior_offensivestance", p: "clave", d: "Actitud de ataque: Cargar, Abrumar y Desgarrar." },
      hs: { n: "Golpe heroico", en: "Heroic Strike", i: "ability_rogue_ambush", p: "clave", d: "Tu próximo golpe hace daño extra. Para gastar la Ira que sobra." },
      charge: { n: "Cargar", en: "Charge", i: "ability_warrior_charge", p: "clave", d: "Cargas contra el enemigo, lo aturdes un momento y ganas Ira." },
      rend: { n: "Desgarrar", en: "Rend", i: "ability_gouge", p: "clave", sp: { furia: "clave:10", proteccion: "util" }, d: "El objetivo sangra durante unos segundos." },
      tclap: { n: "Atronar", en: "Thunder Clap", i: "spell_nature_thunderclap", p: "util", sp: { proteccion: "clave" }, d: "Daña y ralentiza a los enemigos cercanos. En Forever también en Actitud defensiva." },
      hamstring: { n: "Seccionar", en: "Hamstring", i: "ability_shockwave", p: "clave", d: "Ralentiza al enemigo para que no huya." },
      bloodrage: { n: "Ira sangrienta", en: "Bloodrage", i: "ability_racial_bloodrage", p: "clave", d: "Ganas Ira a cambio de salud. Para empezar un combate con Ira." },
      dstance: { n: "Actitud defensiva", en: "Defensive Stance", i: "ability_warrior_defensivestance", p: "clave", d: "Recibes menos daño y generas más amenaza. Misión de clase de nivel 10." },
      sunder: { n: "Hender armadura", en: "Sunder Armor", i: "ability_warrior_sunder", p: "util", sp: { proteccion: "clave" }, d: "Reduce la armadura del objetivo; se acumula. Mucha amenaza." },
      taunt: { n: "Provocar", en: "Taunt", i: "spell_nature_reincarnation", p: "util", sp: { proteccion: "clave" }, d: "Obliga al enemigo a atacarte." },
      overpower: { n: "Abrumar", en: "Overpower", i: "ability_meleedamage", p: "clave", sp: { proteccion: "util" }, d: "Tras una esquiva del enemigo, golpe que no se puede esquivar." },
      sbash: { n: "Azote de escudo", en: "Shield Bash", i: "ability_warrior_shieldbash", p: "util", sp: { proteccion: "clave" }, d: "Interrumpe un hechizo. Necesita escudo." },
      demo: { n: "Grito desmoralizador", en: "Demoralizing Shout", i: "ability_warrior_warcry", p: "util", sp: { proteccion: "clave" }, d: "Reduce el poder de ataque de los enemigos cercanos." },
      revenge: { n: "Revancha", en: "Revenge", i: "ability_warrior_revenge", p: "util", sp: { proteccion: "clave" }, d: "Tras bloquear, esquivar o parar, golpe barato con mucha amenaza." },
      tactical: { n: "Maestría táctica", en: "Tactical Mastery", i: "spell_nature_enchantarmor", p: "clave", fv: true, d: "Conservas 10 de Ira al cambiar de actitud. Antes era un talento." },
      sblock: { n: "Bloquear con escudo", en: "Shield Block", i: "ability_defend", p: "opcional", sp: { proteccion: "clave" }, d: "Bloqueas los siguientes golpes durante unos segundos." },
      mocking: { n: "Golpe burlón", en: "Mocking Blow", i: "ability_warrior_punishingblow", p: "opcional", d: "Golpe que obliga al enemigo a atacarte unos segundos." },
      disarm: { n: "Desarmar", en: "Disarm", i: "ability_warrior_disarm", p: "opcional", d: "Quita el arma al enemigo unos segundos." },
      cleave: { n: "Rajar", en: "Cleave", i: "ability_warrior_cleave", p: "util", d: "Tu próximo golpe alcanza también a un enemigo cercano." },
      laststand: { n: "Última resistencia", en: "Last Stand", i: "spell_holy_ashestoashes", p: "util", tal: "Última resistencia" },
      phowl: { n: "Aullido perforador", en: "Piercing Howl", i: "spell_shadow_deathscream", p: "opcional", tal: "Aullido perforador" },
      retal: { n: "Represalias", en: "Retaliation", i: "ability_warrior_challange", p: "util", d: "Devuelves un golpe a cada atacante durante 15 s. 15 min de reutilización." },
      vrush: { n: "Ataque victorioso", en: "Victory Rush", i: "ability_warrior_devastate", p: "clave", fv: true, d: "Tras matar a un enemigo que da experiencia, golpea y te cura un 10 % de la salud máxima." },
      slam: { n: "Embate", en: "Slam", i: "ability_warrior_decisivestrike", p: "util", sp: { armas: "clave" }, d: "Golpe fuerte con tiempo de lanzamiento." },
      ishout: { n: "Grito intimidador", en: "Intimidating Shout", i: "ability_golemthunderclap", p: "util", d: "El objetivo se queda paralizado y los cercanos huyen de miedo." },
      execute: { n: "Ejecutar", en: "Execute", i: "inv_sword_48", p: "clave", sp: { proteccion: "util" }, d: "Remata a un enemigo con poca salud; gasta toda tu Ira." },
      spearing: { n: "Golpe de lanza", en: "Spearing Strike", i: "inv_spear_01", p: "clave", tal: "Golpe de lanza" },
      reckswing: { n: "Golpes temerarios", en: "Reckless Swings", i: "ability_warrior_bloodfrenzy", p: "clave", tal: "Golpes temerarios" },
      cshout: { n: "Grito desafiante", en: "Challenging Shout", i: "ability_bullrush", p: "opcional", sp: { proteccion: "util" }, d: "Todos los enemigos cercanos te atacan durante 6 s." },
      swall: { n: "Muro de escudo", en: "Shield Wall", i: "ability_warrior_shieldwall", p: "util", sp: { proteccion: "clave" }, d: "Recibes mucho menos daño durante unos segundos. 15 min de reutilización en Forever." },
      brage: { n: "Ira rabiosa", en: "Berserker Rage", i: "spell_nature_ancestralguardian", p: "util", sp: { furia: "clave" }, d: "Inmune al miedo unos segundos y ganas más Ira." },
      bzstance: { n: "Actitud rabiosa", en: "Berserker Stance", i: "ability_racial_avatar", p: "clave", sp: { proteccion: "util" }, d: "Más crítico a cambio de recibir más daño. Misión de clase de nivel 30." },
      concblow: { n: "Golpe conmocionador", en: "Concussion Blow", i: "ability_thunderbolt", p: "clave", tal: "Golpe conmocionador" },
      deathwish: { n: "Deseo de muerte", en: "Death Wish", i: "spell_shadow_deathpact", p: "clave", tal: "Deseo de muerte" },
      intercept: { n: "Interceptar", en: "Intercept", i: "ability_rogue_sprint", p: "util", sp: { furia: "clave" }, d: "Cargas contra un enemigo en Actitud rabiosa y lo aturdes." },
      sweeping: { n: "Golpes de barrido", en: "Sweeping Strikes", i: "ability_rogue_slicedice", p: "clave", tal: "Golpes de barrido" },
      ww: { n: "Torbellino", en: "Whirlwind", i: "ability_whirlwind", p: "clave", sp: { proteccion: "util" }, d: "Golpeas a todos los enemigos cercanos." },
      pummel: { n: "Zurrar", en: "Pummel", i: "inv_gauntlets_04", p: "util", sp: { furia: "clave" }, d: "Interrumpe un hechizo en Actitud rabiosa." },
      bt: { n: "Sed de sangre", en: "Bloodthirst", i: "spell_nature_bloodlust", p: "clave", tal: "Sed de sangre" },
      ms: { n: "Golpe mortal", en: "Mortal Strike", i: "ability_warrior_savageblow", p: "clave", tal: "Golpe mortal" },
      sslam: { n: "Embate con escudo", en: "Shield Slam", i: "inv_shield_05", p: "clave", tal: "Embate con escudo" },
      reck: { n: "Temeridad", en: "Recklessness", i: "ability_criticalstrike", p: "util", sp: { furia: "clave" }, d: "Todos tus golpes son críticos durante 15 s, pero recibes más daño. 30 min de reutilización." }
    },
    train: [
      [1, "bshout", 1, "10c"], [1, "bstance", 1, ""], [1, "hs", 1, ""],
      [4, "charge", 1, "1s"], [4, "rend", 1, "1s"],
      [6, "tclap", 1, "1s"],
      [8, "hamstring", 1, "2s"], [8, "hs", 2, "2s"],
      [10, "bloodrage", 1, "7s"], [10, "dstance", 1, "", "m"], [10, "rend", 2, "7s"], [10, "sunder", 1, ""], [10, "taunt", 1, ""],
      [12, "bshout", 2, "9s"], [12, "overpower", 1, "9s"], [12, "sbash", 1, "9s"],
      [14, "demo", 1, "11s"], [14, "revenge", 1, "11s"], [14, "tactical", 1, "11s"],
      [16, "hs", 3, "15s"], [16, "sblock", 1, "15s"], [16, "mocking", 1, "15s"],
      [18, "disarm", 1, "32s"], [18, "tclap", 2, "32s"],
      [20, "cleave", 1, "34s"], [20, "laststand", 1, "", "t"], [20, "phowl", 1, "", "t"], [20, "rend", 3, "34s"], [20, "retal", 1, "34s"],
      [20, "vrush", 1, "34s"], [20, "slam", 1, "34s"],
      [22, "bshout", 3, "55s"], [22, "ishout", 1, "55s"], [22, "sunder", 2, "55s"],
      [24, "demo", 2, "64s"], [24, "execute", 1, "64s"], [24, "hs", 4, "64s"], [24, "revenge", 2, "64s"],
      [25, "reckswing", 1, "", "t"], [25, "spearing", 1, "", "t"],
      [26, "cshout", 1, "76s"], [26, "charge", 2, "76s"], [26, "mocking", 2, "76s"],
      [28, "overpower", 2, "1g10s"], [28, "swall", 1, "1g10s"], [28, "tclap", 3, "1g10s"],
      [30, "brage", 1, "1g20s"], [30, "bzstance", 1, "", "m"], [30, "concblow", 1, "", "t"], [30, "deathwish", 1, "", "t"], [30, "intercept", 1, ""],
      [30, "rend", 4, "1g20s"], [30, "sweeping", 1, "", "t"], [30, "cleave", 2, "1g20s"], [30, "slam", 2, "1g20s"],
      [32, "bshout", 4, "1g30s"], [32, "execute", 2, "1g30s"], [32, "hamstring", 2, "1g30s"], [32, "hs", 5, "1g30s"], [32, "sbash", 2, "1g30s"],
      [34, "demo", 3, "1g40s"], [34, "revenge", 3, "1g40s"], [34, "sunder", 3, "1g40s"],
      [36, "ww", 1, "1g80s"], [36, "mocking", 3, "1g80s"],
      [38, "pummel", 1, "1g90s"], [38, "tclap", 4, "1g90s"], [38, "slam", 3, "1g90s"],
      [40, "bt", 1, "", "t"], [40, "execute", 3, "2g30s"], [40, "ms", 1, "", "t"], [40, "rend", 5, "2g30s"], [40, "sslam", 1, "", "t"],
      [40, "cleave", 3, "2g30s"], [40, "hs", 6, "2g30s"],
      [42, "bshout", 5, "3g"], [42, "intercept", 2, "3g"],
      [44, "demo", 4, "3g10s"], [44, "overpower", 3, "3g10s"], [44, "revenge", 4, "3g10s"],
      [46, "sunder", 4, "3g20s"], [46, "charge", 3, "3g20s"], [46, "mocking", 4, "3g20s"], [46, "slam", 4, "3g20s"],
      [48, "bt", 2, "3g30s", "t"], [48, "execute", 4, "3g30s"], [48, "ms", 2, "3g30s", "t"], [48, "sslam", 2, "3g30s", "t"], [48, "tclap", 5, "3g30s"], [48, "hs", 7, "3g30s"],
      [50, "cleave", 4, "3g60s"], [50, "reck", 1, "3g60s"], [50, "rend", 6, "3g60s"],
      [52, "bshout", 6, "3g90s"], [52, "intercept", 3, "3g90s"], [52, "sbash", 3, "3g90s"],
      [54, "bt", 3, "4g", "t"], [54, "demo", 5, "4g"], [54, "ms", 3, "4g", "t"], [54, "revenge", 5, "4g"], [54, "sslam", 3, "4g", "t"], [54, "hamstring", 3, "4g"], [54, "slam", 5, "4g"],
      [56, "execute", 5, "4g20s"], [56, "hs", 8, "4g20s"], [56, "mocking", 5, "4g20s"],
      [58, "sunder", 5, "4g80s"], [58, "tclap", 6, "4g80s"], [58, "pummel", 2, "4g80s"],
      [60, "bt", 4, "4g90s", "t"], [60, "cleave", 5, "4g90s"], [60, "ms", 4, "4g90s", "t"], [60, "overpower", 4, "4g90s"], [60, "rend", 7, "4g90s"],
      [60, "sslam", 4, "4g90s", "t"], [60, "bshout", 7, "", "l"], [60, "hs", 9, "", "l"], [60, "revenge", 6, "", "l"]
    ]
  };
})();
