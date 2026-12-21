/*
 * Druida en WoW: Forever: datos de clase, árboles de talentos y habilidades del instructor.
 * Talentos: filas, columnas, rangos y requisitos de la calculadora de Wowhead (cliente 1.60.1, diciembre de 2026); las
 * descripciones, resumidas de metabot.gg y zockify.com.
 * Repartos (revisados el 19 de diciembre de 2026 con Icy Veins, Wowhead, Forever Hispano, ConquestCapped y WoW Forever Tools):
 *   - Equilibrio (33/0/18), Icy Veins, 4 de noviembre.
 *   - Combate feral, DPS (9/32/10), Icy Veins, 16 de diciembre.
 *   - Combate feral, tanque (0/34/17), guía de leveo de tanque de Wowhead (L0uki), 7 de diciembre. Contrastado el 21 de
 *     diciembre con Method (11 de diciembre), Timesaver (18 de diciembre) y Classic WoW Forever (19 de diciembre).
 *   Combate feral son dos entradas de specs con el mismo árbol (tree: 1): «feral» es el DPS y conserva su clave para no
 *   romper enlaces ni progreso guardado; «feraltanque» es el tanque.
 * Ajustes del oso (Reacción natural, Piel gruesa, Lacerar y amenaza): notas de Blizzard del 7 de diciembre.
 *   - Restauración (13/0/38), Wowhead, 13 de diciembre.
 * Instructor: lista de hechizos de Forever de method.gg. Los niveles 44–60 salen de un resumen de la página
 * y el 43 no se pudo leer: pendientes de verificar (`unverifiedFrom`).
 */
(function () {
  "use strict";
  var WF = window.WF;
  WF.classes = WF.classes || {}; WF.talentTrees = WF.talentTrees || {}; WF.trainer = WF.trainer || {};

  WF.classes.druida = {
    name: "Druida",
    icon: "classicon_druid",
    races: ["elfo", "sky_a", "tauren", "sky_h"],
    defaultChar: { faction: "horda", race: "tauren" },
    defaultSpec: "feral",
    talentSource: "Árboles de Forever (cliente 1.60.1, diciembre de 2026), contrastados con la calculadora de Wowhead: filas, columnas, rangos y requisitos coinciden.",
    changes: [
      { t: "Pociones y objetos en forma", d: "Puedes usar pociones (también de ira en oso y Té de cardo en gato), encantamientos de arma, raciales y la mayoría de puertas sin salir de la forma. Las bombas de ingeniería siguen casi todas bloqueadas." },
      { t: "Tu arma cuenta en forma", d: "Los ataques automáticos de gato y oso usan el daño de tu arma equipada. Puedes llevar armas de asta, dagas, puños, mazas y bastones." },
      { t: "Presagio de claridad y Agarre de la naturaleza de base", d: "Ya no son talentos: Agarre de la naturaleza a nivel 10 y Presagio de claridad a 20." },
      { t: "Revivir", d: "Resurrección nueva fuera de combate a nivel 12. Renacer sigue siendo la de combate." },
      { t: "Al acecho", d: "Habilidad nueva de nivel 32: con la energía al máximo fuera de combate, tu siguiente habilidad cuesta 10 menos." },
      { t: "Marca de lo Salvaje de 1 h", d: "Dura el doble. Piel de corteza ya no cuesta maná y Gruñido se reutiliza cada 8 s." },
      { t: "Oso: más aguante, menos amenaza", d: "Desde el 7 de diciembre, Reacción natural da hasta un 10 % de esquiva, Piel gruesa da más armadura y Lacerar pega el doble por carga. A cambio, Magullar, Lacerar y Mordedura primigenia generan menos amenaza." },
      { t: "Nerfs", d: "Cólera, Fuego lunar y Enjambre de insectos hacen bastante menos daño; Regeneración frenética cura mucho menos según metabot." },
      { t: "Talentos nuevos", d: "Génesis, Eclipse, Estado onírico, Carga feral, Lacerar, Desgarrar y rasgar, Mordedura primigenia, Poder cambiante, Floración y Crecimiento salvaje, entre otros." }
    ],
    faq: [
      { q: "¿Qué rama uso para subir de nivel con el Druida?", a: "Combate feral (DPS) en forma felina: Ferocidad, Presteza feral, Carga feral a 20, Líder de la manada a 30 y Poder cambiante a 41." },
      { q: "¿Feral de DPS o de tanque?", a: "DPS si subes casi siempre solo: gato y combates cortos. Tanque si haces muchas mazmorras: encuentras grupo antes y sigues usando el gato para las misiones. Los dos repartos comparten casi todo el árbol feral, así que cambiar de papel no te obliga a aprender otra clase." },
      { q: "¿Equilibrio sirve para subir?", a: "Sí, pero gasta mucho maná y Cólera ha bajado de daño en Forever. Con Eclipse a 41 y Forma de lechúcico a 48 va bien." },
      { q: "¿Cómo consigo las formas?", a: "Oso a nivel 10, acuática a 16 y felina a 20, con misiones de clase. La de viaje se compra a 30 y el oso temible a 40." },
      { q: "¿Cuántos puntos de talento tengo a nivel 60?", a: "51: el primero a nivel 10 y luego uno por nivel. Cada fila pide 5 puntos más en ese árbol." }
    ],
    milestones: [
      { lvl: 10, t: "Forma de oso", d: "Misión de clase. También Agarre de la naturaleza y Teletransporte: Claro de la Luna." },
      { lvl: 16, t: "Forma acuática", d: "Misión de clase: nadas mucho más rápido." },
      { lvl: 20, t: "Forma felina y Presagio de claridad", d: "Misión de clase. A partir de aquí, el gato es tu forma para subir." },
      { lvl: 30, t: "Forma de viaje", d: "Corres más hasta tener montura." },
      { lvl: 40, t: "Forma de oso temible y Estimular", d: "Tu forma de tanque definitiva y maná para ti o tu sanador." },
      { lvl: 60, t: "Equipo previo a banda", d: "Set de mazmorra Corazón salvaje y piezas de Scholomance y Stratholme." }
    ],
    gear: [
      { from: 1, to: 10, items: [
        { n: "Bastón del vendedor", q: "c", s: "Bastón", src: "Vendedor de armas de tu ciudad", note: "En Forever el daño del arma cuenta también en forma." },
        { n: "Cuero con Agilidad o Intelecto", s: "Cuero", src: "Vendedor, subasta o misiones", note: "Agilidad para feral, Intelecto para las otras ramas." }
      ]},
      { from: 10, to: 20, items: [
        { n: "Piezas «del Mono»", specs: ["feral", "feraltanque"], s: "Cuero", src: "Subasta", note: "Agilidad y Aguante." },
        { n: "Piezas «del Oso»", specs: ["feraltanque"], s: "Cuero", src: "Subasta", note: "Fuerza y Aguante para tanquear las primeras mazmorras." },
        { specs: ["feral", "feraltanque"], faction: "alianza", n: "Martillo poderoso de acometida", q: "r", en: "Smite's Mighty Hammer", s: "Maza a dos manos", src: "Minas de la Muerte (Sr. Golpin)", note: "Fuerza y Agilidad, y su daño cuenta en las dos formas." },
        { n: "Piezas «del Búho»", specs: ["equilibrio", "restauracion"], s: "Cuero", src: "Subasta", note: "Intelecto y Espíritu." },
        { specs: ["feral", "feraltanque"], n: "Set Defias Ennegrecido", q: "u", en: "Blackened Defias", s: "Cuero", src: "Minas de la Muerte", note: "Cuero con Agilidad; varias piezas caen en la misma mazmorra." },
        { specs: ["equilibrio", "restauracion"], faction: "alianza", n: "Bastón «del Búho»", s: "Bastón", src: "Subasta", note: "La Alianza no tiene la misión del Bastón creciente." },
        { specs: ["equilibrio", "restauracion"], faction: "horda", n: "Bastón creciente", q: "r", en: "Crescent Staff", s: "Bastón", src: "Misión «Líderes del Colmillo» de Cuevas de los Lamentos (Cima del Trueno)", note: "Daño y curación con hechizos, Intelecto y Aguante: el mejor bastón de lanzador del tramo." }
      ]},
      { from: 20, to: 30, items: [
        { n: "Recompensas de Castillo de Colmillo Oscuro", q: "r", s: "Varias", src: "Castillo de Colmillo Oscuro", note: "Revisa las misiones de la mazmorra." },
        { n: "Arma de asta, maza o bastón lento", specs: ["feral", "feraltanque"], s: "Dos manos", src: "Subasta o mazmorras", note: "Tu arma cuenta en forma de gato y de oso: busca daño por segundo alto." },
        { n: "Cuero «del Oso»", specs: ["feraltanque"], s: "Cuero", src: "Subasta y mazmorras", note: "Fuerza y Aguante: tu salud es lo primero al tanquear." },
        { specs: ["equilibrio", "restauracion"], n: "Togas de Arugal", q: "r", en: "Robes of Arugal", s: "Tela", src: "Castillo de Colmillo Oscuro (Arugal)", note: "Aunque sea de tela, suele mejorar tu pechera de cuero en este tramo." }
      ]},
      { from: 30, to: 40, items: [
        { n: "Poderío de Mograine", q: "r", en: "Mograine's Might", s: "Maza a dos manos", specs: ["feral", "feraltanque"], src: "Monasterio Escarlata: Catedral (Comandante Escarlata Mograine)", note: "Fuerza y Aguante, y su daño cuenta en forma. El Devastador de Herod es un hacha: no puedes llevarlo." },
        { n: "Cuero «del Tigre» o «del Mono»", s: "Cuero", specs: ["feral"], src: "Subasta y mazmorras", note: "Agilidad con Fuerza o con Aguante." },
        { n: "Cuero «del Oso» o «del Mono»", s: "Cuero", specs: ["feraltanque"], src: "Subasta y mazmorras", note: "Aguante con Fuerza o con Agilidad." },
        { n: "Vara ilusoria", q: "r", en: "Illusionary Rod", s: "Bastón", specs: ["equilibrio", "restauracion"], src: "Monasterio Escarlata: Biblioteca (Arcanista Doan)", note: "Mucho daño y curación con hechizos, crítico y Aguante." },
        { specs: ["restauracion"], n: "Mano de la Rectitud", q: "r", en: "Hand of Righteousness", s: "Maza de una mano", src: "Monasterio Escarlata: Catedral (Alta Inquisidora Melenablanca)", note: "Maza con curación: para sanar con escudo o con objeto de mano izquierda." },
        { specs: ["equilibrio"], n: "Sombrero de Melenablanca", q: "r", en: "Whitemane's Chapeau", s: "Cabeza de tela", src: "Monasterio Escarlata: Catedral (Alta Inquisidora Melenablanca)", note: "Espíritu, Intelecto y algo de curación con hechizos." },
        { specs: ["equilibrio", "restauracion"], n: "Amuleto Trino", q: "r", en: "Triune Amulet", s: "Cuello", src: "Monasterio Escarlata: Catedral (Alta Inquisidora Melenablanca)", note: "Espíritu, Aguante y algo de daño y curación con hechizos." }
      ]},
      { from: 40, to: 50, items: [
        { n: "Cuero «del Mono»", specs: ["feral", "feraltanque"], s: "Cuero", src: "Subasta y mazmorras", note: "Agilidad para el gato, Aguante para el oso." },
        { n: "Cuero «del Búho» o con curación", specs: ["equilibrio", "restauracion"], s: "Cuero", src: "Subasta y mazmorras", note: "Según tu rama." },
        { specs: ["equilibrio", "restauracion"], n: "Bastón vejatorio de Zum'rah", q: "r", en: "Zum'rah's Vexing Cane", s: "Bastón", src: "Zul'Farrak (Médico brujo Zum'rah)", note: "Daño y curación con hechizos, Intelecto y Aguante; a veces invoca un trol zombi que te ayuda." },
        { specs: ["feral", "feraltanque"], n: "El Rompepiedras", q: "r", en: "The Rockpounder", s: "Maza a dos manos", src: "Uldaman (Archaedas)", note: "Mucho daño por segundo, Fuerza y crítico: en Forever el arma cuenta en forma." },
        { specs: ["feral", "feraltanque"], n: "Anillo Piedra Negra", q: "r", en: "Blackstone Ring", s: "Anillo", src: "Maraudon (Princesa Theradras)", note: "Poder de ataque, golpe y Aguante." }
      ]},
      { from: 50, to: 60, items: [
        { n: "Set Corazón salvaje", q: "r", en: "Wildheart Raiment", s: "Set de mazmorra", src: "Roca Negra, Scholomance, Stratholme", note: "Tu set de mazmorra." },
        { n: "Mano de la justicia", q: "r", en: "Hand of Justice", s: "Abalorio", specs: ["feral", "feraltanque"], src: "Profundidades de Roca Negra", note: "Ataques adicionales en forma." },
        { n: "Polainas y guanteletes de demosaurio", q: "u", en: "Devilsaur set", s: "Cuero", specs: ["feral"], src: "Peletería con cuero de Un'Goro", note: "Se siguen usando a nivel 60 por el golpe." },
        { n: "Cuero con Aguante, armadura o defensa", s: "Cuero", specs: ["feraltanque"], src: "Mazmorras de 55 a 60 y Peletería", note: "La defensa vale más en Forever: Piel gruesa la convierte en armadura." },
        { n: "Cuero o tela con curación", s: "Cuero y tela", specs: ["restauracion"], src: "Subasta y mazmorras de 55 a 60", note: "Curación con hechizos, Espíritu e Intelecto." },
        { n: "Cuero o tela con daño Arcano o de Naturaleza", s: "Cuero y tela", specs: ["equilibrio"], src: "Subasta y mazmorras de 55 a 60", note: "Daño con hechizos, crítico e Intelecto." }
      ]}
    ],
    specs: {
      equilibrio: {
        name: "Equilibrio", tree: 0, icon: "spell_nature_starfall", summary: "Fuego estelar, Eclipse y Forma de lechúcico",
        intro: "Hechizos a distancia: Cólera de luz estelar y Alcance de la naturaleza primero, Esplendor de la naturaleza a 20, Enjambre de insectos a 25, y una parada en Restauración para Enfoque de la naturaleza y Reflexión. Después, Eclipse a 41 y Forma de lechúcico a 48. Gasta mucho maná: por eso Reflexión llega antes que la forma.",
        source: { n: "Icy Veins", d: "4 de noviembre de 2026" },
        keys: ["Cólera de luz estelar", "Reflexión", "Eclipse", "Forma de lechúcico"],
        talents: [
          [10, 14, "Cólera de luz estelar", "5/5", "Equilibrio"],
          [15, 16, "Alcance de la naturaleza", "2/2", "Equilibrio"],
          [17, 17, "Brillo lunar", "1/3", "Equilibrio"],
          [18, 19, "Majestad de la naturaleza", "2/2", "Equilibrio"],
          [20, 20, "Esplendor de la naturaleza", "1/1", "Equilibrio"],
          [21, 22, "Brillo lunar", "3/3", "Equilibrio"],
          [23, 24, "Génesis", "2/5", "Equilibrio"],
          [25, 25, "Enjambre de insectos", "1/1", "Equilibrio"],
          [26, 30, "Enfoque de la naturaleza", "5/5", "Restauración"],
          [31, 33, "Reflexión", "3/3", "Restauración"],
          [34, 36, "Génesis", "5/5", "Equilibrio"],
          [37, 37, "Luna y estrellas", "1/2", "Equilibrio"],
          [38, 38, "Gracia de la naturaleza", "1/1", "Equilibrio"],
          [39, 41, "Eclipse", "3/3", "Equilibrio"],
          [42, 42, "Luna y estrellas", "2/2", "Equilibrio"],
          [43, 44, "Fuego estelar mejorado", "2/2", "Equilibrio"],
          [45, 47, "Venganza", "3/5", "Equilibrio"],
          [48, 48, "Forma de lechúcico", "1/1", "Equilibrio"],
          [49, 50, "Venganza", "5/5", "Equilibrio"],
          [51, 52, "Naturalista", "2/5", "Restauración"],
          [53, 53, "Floración", "1/1", "Restauración"],
          [54, 56, "Naturalista", "5/5", "Restauración"],
          [57, 60, "Corazón de lo salvaje", "4/5", "Restauración"]
        ],
        keyTalents: [
          { tree: "Equilibrio", t: "Cólera de luz estelar", d: "Cólera y Fuego estelar se lanzan más rápido; Cólera cuesta menos." },
          { tree: "Equilibrio", t: "Majestad, Esplendor de la naturaleza y Génesis", d: "Talentos nuevos: más crítico y efectos en el tiempo más largos y más fuertes." },
          { tree: "Restauración", t: "Enfoque de la naturaleza y Reflexión", d: "Pierdes menos lanzamientos al recibir golpes y regeneras maná mientras lanzas." },
          { tree: "Equilibrio", t: "Eclipse", d: "Talento nuevo: más crítico con Cólera y cargas que acortan tus dos siguientes Fuegos estelares." },
          { tree: "Equilibrio", t: "Forma de lechúcico y Venganza", d: "Más daño, más armadura, crítico para el grupo y críticos mucho más fuertes." },
          { tree: "Restauración", t: "Naturalista", d: "Hasta un 10 % más de daño para los últimos niveles." }
        ],
        flexTalents: [
          { t: "Forma de lechúcico a 40", when: "Si no te falta maná: deja los 8 puntos de Restauración para después." },
          { t: "Crecimiento excesivo", when: "Si controlas a varios enemigos con Raíces enredadoras." },
          { t: "Estado onírico", when: "En grupo, si usas Estimular en el sanador." }
        ],
        stats: [
          { stat: "Daño Arcano y de Naturaleza", note: "Escalan Fuego estelar, Cólera, Fuego lunar y Enjambre." },
          { stat: "Intelecto", note: "Maná y crítico con hechizos." },
          { stat: "Crítico con hechizos", note: "Venganza, Gracia de la naturaleza y Eclipse dependen de él." },
          { stat: "Espíritu", note: "Regeneración entre combates." }
        ],
        route: [
          { from: 1, to: 24, text: "Cólera para abrir, Fuego lunar y Raíces enredadoras para mantener lejos al enemigo." },
          { from: 25, to: 47, text: "Fuego estelar desde lejos, Fuego lunar y Enjambre de insectos; desde 39, Cólera para activar Eclipse." },
          { from: 48, to: 60, text: "Forma de lechúcico siempre activa; Estimular en ti cuando te quedes sin maná." }
        ],
        tips: [
          { from: 1, to: 29, list: ["Raíces enredadoras y paso atrás: casi nunca te tocan.", "En forma de oso o gato no gastas maná: úsalas para rematar."] },
          { from: 30, to: 60, list: ["Abre con Fuego estelar: es tu golpe más fuerte.", "Huracán para grupos grandes: en Forever no tiene reutilización."] }
        ]
      },
      feral: {
        name: "Combate feral (DPS)", short: "Feral DPS", role: "DPS en forma felina", tree: 1, icon: "ability_druid_catform", summary: "Forma felina y Poder cambiante: la más rápida",
        intro: "Gato para hacer daño y subir rápido, con el oso de reserva: Ferocidad, Instinto feral y Presteza feral primero, Carga feral a 20, Garras afiladas a 24, Lacerar a 25, Líder de la manada a 30, Desgarrar y rasgar a 39, Mordedura primigenia a 40 y Poder cambiante a 41. Después, Corazón de lo salvaje y Naturalista en Restauración, y Génesis en Equilibrio.",
        source: { n: "Icy Veins", d: "16 de diciembre de 2026" },
        keys: ["Ferocidad", "Carga feral", "Líder de la manada", "Poder cambiante"],
        talents: [
          [10, 14, "Ferocidad", "5/5", "Combate feral"],
          [15, 17, "Instinto feral", "3/3", "Combate feral"],
          [18, 19, "Presteza feral", "2/2", "Combate feral"],
          [20, 20, "Carga feral", "1/1", "Combate feral"],
          [21, 22, "Furia salvaje", "2/2", "Combate feral"],
          [23, 24, "Garras afiladas", "2/2", "Combate feral"],
          [25, 25, "Lacerar", "1/1", "Combate feral"],
          [26, 27, "Frenesí sangriento", "2/2", "Combate feral"],
          [28, 28, "Disciplina depredadora", "1/1", "Combate feral"],
          [29, 29, "Golpes depredadores", "1/3", "Combate feral"],
          [30, 30, "Líder de la manada", "1/1", "Combate feral"],
          [31, 32, "Instinto natural", "2/2", "Combate feral"],
          [33, 34, "Golpes depredadores", "3/3", "Combate feral"],
          [35, 39, "Desgarrar y rasgar", "5/5", "Combate feral"],
          [40, 40, "Mordedura primigenia", "1/1", "Combate feral"],
          [41, 41, "Poder cambiante", "1/1", "Combate feral"],
          [42, 46, "Corazón de lo salvaje", "5/5", "Restauración"],
          [47, 51, "Naturalista", "5/5", "Restauración"],
          [52, 56, "Génesis", "5/5", "Equilibrio"],
          [57, 58, "Alcance de la naturaleza", "2/2", "Equilibrio"],
          [59, 60, "Majestad de la naturaleza", "2/2", "Equilibrio"]
        ],
        keyTalents: [
          { tree: "Combate feral", t: "Ferocidad y Presteza feral", d: "Tus golpes cuestan menos y corres más en gato: combates más cortos y menos paseos." },
          { tree: "Combate feral", t: "Carga feral", d: "Talento nuevo: carga en forma de oso que inmoviliza e interrumpe 4 s." },
          { tree: "Combate feral", t: "Garras afiladas y Frenesí sangriento", d: "Más crítico, y los críticos te dan ira en oso o puntos de combo en gato." },
          { tree: "Combate feral", t: "Lacerar y Mordedura primigenia", d: "Talentos nuevos para el oso: te permiten tanquear una mazmorra si falta tanque." },
          { tree: "Combate feral", t: "Desgarrar y rasgar", d: "Talento nuevo: hasta un 15 % más de daño contra enemigos que sangran." },
          { tree: "Combate feral", t: "Poder cambiante", d: "Talento nuevo: convierte maná en energía al instante. Sustituye a Furia del tigre." }
        ],
        flexTalents: [
          { t: "Furor en vez de Lacerar e Instinto feral", when: "Si solo usas el gato y cambias mucho de forma." },
          { t: "Ataques triturantes", when: "Si puedes pegar por la espalda a menudo, en grupo: Triturar cuesta menos." }
        ],
        stats: [
          { stat: "Agilidad", note: "Crítico y poder de ataque en gato." },
          { stat: "Fuerza", note: "Poder de ataque en forma." },
          { stat: "Daño del arma", note: "En Forever tu arma cuenta en forma." },
          { stat: "Aguante", note: "Desde diciembre da más salud: menos paradas." },
          { stat: "Golpe", note: "Que tus ataques no fallen." }
        ],
        route: [
          { from: 1, to: 9, text: "Cólera para abrir y Fuego lunar; remata cuerpo a cuerpo." },
          { from: 10, to: 19, text: "Forma de oso: Magullar y Rugido desmoralizador. Rejuvenecimiento entre combates." },
          { from: 20, to: 39, text: "Forma felina: Acechar, Arañazo o Devastar para abrir, Zarpa y Destripar o Mordedura feroz con 5 puntos." },
          { from: 40, to: 60, text: "Poder cambiante cuando te falte energía; oso temible si un tirón sale mal." }
        ],
        tips: [
          { from: 1, to: 29, list: ["Cúrate en forma humana entre combates y vuelve al gato.", "Puedes tomar pociones sin salir de la forma."] },
          { from: 30, to: 60, list: ["Forma de viaje entre combates hasta tener montura.", "Al acecho: con la energía llena, tu apertura cuesta menos."] }
        ]
      },
      feraltanque: {
        name: "Combate feral (tanque)", short: "Feral tanque", role: "Tanque en forma de oso", tree: 1, icon: "ability_racial_bearform", summary: "Forma de oso para mazmorras y gato para las misiones",
        intro: "Oso para tanquear mazmorras y gato para las misiones: Ferocidad y Furor primero, Presteza feral a 19, Carga feral a 20, Garras afiladas a 24, Lacerar a 25, Líder de la manada a 30, Mordedura primigenia a 40 y Poder cambiante a 41. Después, todo a Restauración: Corazón de lo salvaje para el Aguante del oso, Naturalista, Cambiaformas natural y Reflexión para curarte entre combates sin parar a beber.",
        source: { n: "Wowhead", d: "7 de diciembre de 2026" },
        keys: ["Ferocidad", "Carga feral", "Mordedura primigenia", "Corazón de lo salvaje"],
        talents: [
          [10, 14, "Ferocidad", "5/5", "Combate feral"],
          [15, 17, "Furor", "3/5", "Combate feral"],
          [18, 19, "Presteza feral", "2/2", "Combate feral"],
          [20, 20, "Carga feral", "1/1", "Combate feral"],
          [21, 22, "Furia salvaje", "2/2", "Combate feral"],
          [23, 24, "Garras afiladas", "2/2", "Combate feral"],
          [25, 25, "Lacerar", "1/1", "Combate feral"],
          [26, 26, "Disciplina depredadora", "1/1", "Combate feral"],
          [27, 29, "Golpes depredadores", "3/3", "Combate feral"],
          [30, 30, "Líder de la manada", "1/1", "Combate feral"],
          [31, 32, "Instinto natural", "2/2", "Combate feral"],
          [33, 33, "Frenesí sangriento", "1/2", "Combate feral"],
          [34, 34, "Furor", "4/5", "Combate feral"],
          [35, 38, "Desgarrar y rasgar", "4/5", "Combate feral"],
          [39, 39, "Furor", "5/5", "Combate feral"],
          [40, 40, "Mordedura primigenia", "1/1", "Combate feral"],
          [41, 41, "Poder cambiante", "1/1", "Combate feral"],
          [42, 46, "Corazón de lo salvaje", "5/5", "Restauración"],
          [47, 51, "Naturalista", "5/5", "Restauración"],
          [52, 54, "Cambiaformas natural", "3/3", "Restauración"],
          [55, 57, "Reflexión", "3/3", "Restauración"],
          [58, 58, "Alivio presto", "1/1", "Restauración"],
          [59, 59, "Desgarrar y rasgar", "5/5", "Combate feral"],
          [60, 60, "Frenesí sangriento", "2/2", "Combate feral"]
        ],
        keyTalents: [
          { tree: "Combate feral", t: "Ferocidad y Furor", d: "Magullar y Flagelo cuestan menos ira, y puedes empezar con ira al pasar a oso." },
          { tree: "Combate feral", t: "Carga feral", d: "Talento nuevo: llegas al enemigo al instante, lo inmovilizas y cortas su hechizo." },
          { tree: "Combate feral", t: "Garras afiladas y Frenesí sangriento", d: "Más crítico, y cada crítico del oso te devuelve ira." },
          { tree: "Combate feral", t: "Mordedura primigenia", d: "Talento nuevo: tu mejor golpe de amenaza contra un solo objetivo. Úsala en cada reutilización." },
          { tree: "Combate feral", t: "Lacerar y Desgarrar y rasgar", d: "Sangrado para jefes y élites, y hasta un 15 % más de daño contra enemigos que sangran." },
          { tree: "Restauración", t: "Corazón de lo salvaje", d: "Más Aguante en oso, más Fuerza en gato y más Intelecto para curarte." },
          { tree: "Restauración", t: "Cambiaformas natural y Reflexión", d: "Cambias de forma y te curas entre combates casi sin parar a beber." }
        ],
        flexTalents: [
          { t: "Instinto feral", when: "Si haces muchas mazmorras: Flagelo pega más. El autor de la guía saca los puntos de Furor o de Frenesí sangriento." },
          { t: "Piel gruesa", when: "Si tanqueas a nivel 60 y llevas defensa: es bastante mejor que en Classic. Timesaver la pone en su variante de tanque en lugar de Furor." },
          { t: "Reacción natural", when: "A nivel 60, para bandas: desde el 7 de diciembre da hasta un 10 % de esquiva y Method ya la ve recomendable." }
        ],
        stats: [
          { stat: "Aguante", note: "Tu estadística principal: desde diciembre cada punto da 15 de salud." },
          { stat: "Armadura", note: "La forma de oso la multiplica: busca cuero de tu nivel en todos los huecos." },
          { stat: "Daño del arma", note: "En Forever tu arma cuenta en forma: más daño es más amenaza." },
          { stat: "Golpe y crítico", note: "Fallar es perder amenaza; los críticos te dan ira." },
          { stat: "Fuerza y Agilidad", note: "Poder de ataque, crítico y algo de esquiva." },
          { stat: "Defensa", note: "Con Piel gruesa, a nivel 60: también te da armadura." }
        ],
        route: [
          { from: 1, to: 9, text: "Cólera para abrir y Fuego lunar; remata cuerpo a cuerpo." },
          { from: 10, to: 19, text: "Forma de oso: Rugido desmoralizador, Magullar a un objetivo y, desde 16, Flagelo a varios." },
          { from: 20, to: 39, text: "Gato para las misiones. En mazmorras, abre con Fuego feérico o Carga feral, Rugido desmoralizador y Flagelo al grupo; Magullar si es un solo enemigo." },
          { from: 40, to: 60, text: "Oso temible: Mordedura primigenia en cada reutilización, Flagelo con varios enemigos y Magullar cuando te sobre ira." }
        ],
        tips: [
          { from: 1, to: 19, list: ["Ponte Espinas antes de cada tirón: daña a todo el que te pega.", "Enfurecer justo antes del combate te da la ira del primer golpe."] },
          { from: 20, to: 39, list: ["Cambia de objetivo entre golpes de Flagelo para no perder a ninguno.", "Muchos enemigos no sangran (elementales, esqueletos, fantasmas): no gastes Lacerar en ellos.", "Cúrate en forma humana entre tirones: el maná vuelve mientras peleas en forma."] },
          { from: 40, to: 60, list: ["Piel de corteza, desde 44, es tu defensa para los tirones peligrosos y se puede usar en oso.", "Lacerar es para jefes y élites: mantén 5 cargas.", "Magullar genera menos amenaza desde el 7 de diciembre: no dependas solo de él."] }
        ]
      },
      restauracion: {
        name: "Restauración", tree: 2, icon: "spell_nature_healingtouch", summary: "Sanador de mazmorra con Crecimiento salvaje",
        intro: "La rama de sanación: Cólera de luz estelar primero para poder subir, Enfoque de la naturaleza y Reflexión a 22, Floración a 26, Alivio presto a 30, Presteza de la naturaleza a 35 y Crecimiento salvaje a 45. Después, Génesis en Equilibrio para que tus efectos en el tiempo curen más, y Corazón de lo salvaje. Es la variante de Wowhead centrada solo en sanar.",
        source: { n: "Wowhead", d: "13 de diciembre de 2026" },
        keys: ["Reflexión", "Alivio presto", "Presteza de la naturaleza", "Crecimiento salvaje"],
        talents: [
          [10, 14, "Cólera de luz estelar", "5/5", "Equilibrio"],
          [15, 19, "Enfoque de la naturaleza", "5/5", "Restauración"],
          [20, 22, "Reflexión", "3/3", "Restauración"],
          [23, 25, "Naturalista", "3/5", "Restauración"],
          [26, 26, "Floración", "1/1", "Restauración"],
          [27, 28, "Naturalista", "5/5", "Restauración"],
          [29, 29, "Don de la naturaleza", "1/5", "Restauración"],
          [30, 30, "Alivio presto", "1/1", "Restauración"],
          [31, 33, "Rejuvenecimiento mejorado", "3/3", "Restauración"],
          [34, 34, "Don de la naturaleza", "2/5", "Restauración"],
          [35, 35, "Presteza de la naturaleza", "1/1", "Restauración"],
          [36, 38, "Espíritu vivo", "3/3", "Restauración"],
          [39, 39, "Don de la naturaleza", "3/5", "Restauración"],
          [40, 44, "Recrecimiento mejorado", "5/5", "Restauración"],
          [45, 45, "Crecimiento salvaje", "1/1", "Restauración"],
          [46, 47, "Majestad de la naturaleza", "2/2", "Equilibrio"],
          [48, 50, "Génesis", "3/5", "Equilibrio"],
          [51, 51, "Esplendor de la naturaleza", "1/1", "Equilibrio"],
          [52, 53, "Génesis", "5/5", "Equilibrio"],
          [54, 55, "Don de la naturaleza", "5/5", "Restauración"],
          [56, 60, "Corazón de lo salvaje", "5/5", "Restauración"]
        ],
        keyTalents: [
          { tree: "Equilibrio", t: "Cólera de luz estelar y Génesis", d: "Cólera rápida para las misiones y, al final, efectos en el tiempo hasta un 10 % más fuertes." },
          { tree: "Restauración", t: "Reflexión", d: "Regeneras maná mientras lanzas: la base de toda sanación." },
          { tree: "Restauración", t: "Floración y Alivio presto", d: "Rejuvenecimiento y Recrecimiento curan al acabar, o los gastas para una curación instantánea." },
          { tree: "Restauración", t: "Presteza de la naturaleza", d: "Toque de sanación instantáneo para emergencias." },
          { tree: "Restauración", t: "Espíritu vivo y Recrecimiento mejorado", d: "Más Espíritu y Recrecimiento con mucho crítico." },
          { tree: "Restauración", t: "Crecimiento salvaje", d: "Talento nuevo: cura al objetivo y a su grupo durante 7 s, más al principio." }
        ],
        flexTalents: [
          { t: "Corazón de lo salvaje antes", when: "Si subes mucho en solitario: más Fuerza en gato para las misiones entre mazmorras." },
          { t: "Sutileza", when: "Si generas demasiada amenaza curando." },
          { t: "Cambiaformas natural", when: "Si cambias mucho de forma para quitarte ralentizaciones." }
        ],
        stats: [
          { stat: "Curación con hechizos", note: "Todo lo que curas escala con ella." },
          { stat: "Espíritu", note: "Floración y Reflexión dependen de él." },
          { stat: "Intelecto", note: "Maná para combates largos." },
          { stat: "Maná cada 5 s", note: "Regeneración mientras lanzas." }
        ],
        route: [
          { from: 1, to: 19, text: "Cólera y Fuego lunar; oso desde 10 para rematar sin gastar maná. Busca grupo para las mazmorras." },
          { from: 20, to: 44, text: "Gato para las misiones; en mazmorras, Rejuvenecimiento y Recrecimiento en el tanque y Alivio presto desde 30." },
          { from: 45, to: 60, text: "Crecimiento salvaje en grupo; Presteza de la naturaleza + Toque de sanación para emergencias." }
        ],
        tips: [
          { from: 1, to: 29, list: ["Restauración sube despacio sola: aprovecha cada grupo.", "Estimular desde 40 cuando te quedes sin maná."] },
          { from: 30, to: 60, list: ["Alivio presto consume tu efecto: úsalo solo cuando haga falta.", "Renacer resucita en combate a un aliado."] }
        ]
      }
    }
  };

  WF.talentTrees.druida = [
    { id: "bal", name: "Equilibrio", talents: [
      { id: "b1", n: "Cólera de luz estelar", en: "Starlight Wrath", r: 0, c: 1, max: 5, i: "spell_nature_abolishmagic", fv: "cambia", d: "Cólera y Fuego estelar se lanzan hasta 0,5 s más rápido; Cólera cuesta menos maná." },
      { id: "b2", n: "Génesis", en: "Genesis", r: 0, c: 2, max: 5, i: "spell_arcane_arcane03", fv: "nuevo", d: "Tus daños y curaciones en el tiempo hasta un 10 % más fuertes." },
      { id: "b3", n: "Brillo lunar", en: "Moonglow", r: 1, c: 0, max: 3, i: "spell_nature_sentinal", fv: "cambia", d: "Tus hechizos de daño cuestan menos maná." },
      { id: "b4", n: "Luna y estrellas", en: "Moon and Stars", r: 1, c: 1, max: 2, i: "spell_nature_starfall", fv: "cambia", d: "Fuego lunar con más daño y crítico; Fuego estelar pierde menos tiempo al recibir golpes." },
      { id: "b5", n: "Majestad de la naturaleza", en: "Nature's Majesty", r: 1, c: 2, max: 2, i: "inv_staff_01", fv: "nuevo", d: "Hasta un 4 % más de crítico con hechizos y cuerpo a cuerpo." },
      { id: "b6", n: "Alcance de la naturaleza", en: "Nature's Reach", r: 1, c: 3, max: 2, i: "spell_nature_naturetouchgrow", fv: "cambia", d: "Más alcance y más golpe con hechizos de Equilibrio." },
      { id: "b7", n: "Raíces enredadoras mejoradas", en: "Improved Entangling Roots", r: 2, c: 0, max: 3, i: "spell_nature_stranglevines", fv: "cambia", d: "Raíces enredadoras hacen más daño y aguantan más golpes antes de romperse." },
      { id: "b8", n: "Esplendor de la naturaleza", en: "Nature's Splendor", r: 2, c: 2, max: 1, i: "spell_nature_natureresistancetotem", req: "b5", fv: "nuevo", d: "Fuego lunar, Rejuvenecimiento, Recrecimiento y Enjambre de insectos duran más." },
      { id: "b9", n: "Enjambre de insectos", en: "Insect Swarm", r: 3, c: 0, max: 1, i: "spell_nature_insectswarm", fv: "cambia", d: "Daño de Naturaleza en el tiempo y menos probabilidad de golpe para el objetivo. Antes estaba en Restauración." },
      { id: "b10", n: "Venganza", en: "Vengeance", r: 3, c: 1, max: 5, i: "spell_nature_purge", req: "b4", d: "Los críticos Arcanos y de Naturaleza hacen mucho más daño." },
      { id: "b11", n: "Fuego estelar mejorado", en: "Improved Starfire", r: 3, c: 2, max: 2, i: "spell_arcane_starfire", fv: "cambia", d: "Fuego estelar puede aturdir al objetivo." },
      { id: "b12", n: "Crecimiento excesivo", en: "Overgrowth", r: 4, c: 0, max: 2, i: "inv_misc_herb_15", fv: "cambia", d: "Raíces enredadoras alcanzan hasta dos objetivos más." },
      { id: "b13", n: "Gracia de la naturaleza", en: "Nature's Grace", r: 4, c: 1, max: 1, i: "spell_nature_naturesblessing", d: "Tras un crítico, tu siguiente hechizo se lanza más rápido." },
      { id: "b14", n: "Eclipse", en: "Eclipse", r: 4, c: 2, max: 3, i: "ability_druid_eclipse", fv: "nuevo", d: "Más crítico con Cólera y cargas que acortan tus dos siguientes Fuegos estelares." },
      { id: "b15", n: "Estado onírico", en: "Dreamstate", r: 5, c: 1, max: 5, i: "ability_druid_dreamstate", fv: "nuevo", d: "Estimular sobre otro también te da maná a ti. Sustituye a Furia lunar." },
      { id: "b16", n: "Forma de lechúcico", en: "Moonkin Form", r: 6, c: 1, max: 1, i: "spell_nature_forceofnature", d: "Más daño Arcano y de Naturaleza, más armadura y crítico con hechizos para tu grupo." }
    ]},
    { id: "feral", name: "Combate feral", talents: [
      { id: "f1", n: "Ferocidad", en: "Ferocity", r: 0, c: 1, max: 5, i: "ability_hunter_pet_hyena", d: "Magullar, Mordedura primigenia, Flagelo, Zarpa y Arañazo cuestan menos." },
      { id: "f2", n: "Furor", en: "Furor", r: 0, c: 2, max: 5, i: "spell_holy_blessingofstamina", fv: "cambia", d: "Al cambiar a oso puedes ganar ira; al volver a gato recuperas la energía guardada. Antes estaba en Restauración." },
      { id: "f3", n: "Presteza feral", en: "Feral Swiftness", r: 1, c: 0, max: 2, i: "spell_nature_spiritwolf", fv: "cambia", d: "Un 15 % más de velocidad en gato y más esquiva." },
      { id: "f4", n: "Instinto feral", en: "Feral Instinct", r: 1, c: 1, max: 3, i: "ability_ambush", fv: "cambia", d: "Flagelo hace más daño y Acechar es más difícil de detectar." },
      { id: "f5", n: "Impacto brutal", en: "Brutal Impact", r: 1, c: 2, max: 2, i: "ability_druid_bash", fv: "cambia", d: "Golpe fuerte y Abalanzarse aturden más; Golpe fuerte se reutiliza antes." },
      { id: "f6", n: "Piel gruesa", en: "Thick Hide", r: 1, c: 3, max: 3, i: "inv_misc_pelt_bear_03", fv: "cambia", d: "Más armadura en forma según tu nivel y tu defensa. Mejorado el 7 de diciembre." },
      { id: "f7", n: "Ataques triturantes", en: "Shredding Attacks", r: 2, c: 0, max: 3, i: "spell_shadow_vampiricaura", fv: "cambia", d: "Triturar cuesta menos energía y Lacerar menos ira." },
      { id: "f8", n: "Furia salvaje", en: "Savage Fury", r: 2, c: 1, max: 2, i: "ability_druid_ravage", fv: "cambia", d: "Zarpa, Arañazo, Triturar, Magullar y Flagelo hacen un 10 % más de daño." },
      { id: "f9", n: "Carga feral", en: "Feral Charge", r: 2, c: 2, max: 1, i: "ability_hunter_pet_bear", fv: "nuevo", d: "Carga en forma de oso que inmoviliza e interrumpe 4 s." },
      { id: "f10", n: "Garras afiladas", en: "Sharpened Claws", r: 2, c: 3, max: 2, i: "inv_misc_monsterclaw_04", fv: "cambia", d: "Un 6 % más de crítico en forma de oso y felina." },
      { id: "f11", n: "Golpes depredadores", en: "Predatory Strikes", r: 3, c: 0, max: 3, i: "ability_hunter_pet_cat", fv: "cambia", d: "Más poder de ataque en forma según tu nivel." },
      { id: "f12", n: "Lacerar", en: "Lacerate", r: 3, c: 1, max: 1, i: "ability_druid_lacerate", req: "f8", fv: "nuevo", d: "Sangrado para el oso que se acumula hasta 5 veces; cada golpe hace un 20 % del daño del arma por carga." },
      { id: "f13", n: "Disciplina depredadora", en: "Predatory Discipline", r: 3, c: 2, max: 1, i: "spell_druid_savagery", fv: "nuevo", d: "Mordedura feroz mantiene el daño extra pero ya no gasta toda tu energía." },
      { id: "f14", n: "Frenesí sangriento", en: "Blood Frenzy", r: 3, c: 3, max: 2, i: "ability_ghoulfrenzy", req: "f10", d: "Los críticos del oso dan ira; los del gato con puntos de combo pueden dar uno extra." },
      { id: "f15", n: "Líder de la manada", en: "Leader of the Pack", r: 4, c: 1, max: 1, i: "spell_nature_unyeildingstamina", fv: "cambia", d: "Un 3 % más de crítico para tu grupo en forma de gato y oso." },
      { id: "f16", n: "Instinto natural", en: "Natural Instinct", r: 4, c: 3, max: 2, i: "ability_druid_predatoryinstincts", fv: "nuevo", d: "Críticos cuerpo a cuerpo más fuertes y más curación según tu Intelecto." },
      { id: "f17", n: "Desgarrar y rasgar", en: "Rend and Tear", r: 5, c: 0, max: 5, i: "ability_druid_primalagression", req: "f11", fv: "nuevo", d: "Hasta un 15 % más de daño cuerpo a cuerpo contra enemigos que sangran." },
      { id: "f18", n: "Reacción natural", en: "Natural Reaction", r: 5, c: 3, max: 5, i: "ability_bullrush", fv: "nuevo", d: "Hasta un 10 % más de esquiva y ganas ira al esquivar." },
      { id: "f19", n: "Mordedura primigenia", en: "Primal Bite", r: 6, c: 1, max: 1, i: "ability_racial_cannibalize", req: "f15", fv: "nuevo", d: "Mordisco de oso con mucha amenaza: daño del arma más un extra." },
      { id: "f20", n: "Poder cambiante", en: "Shifting Power", r: 6, c: 2, max: 1, i: "spell_druid_displacement", req: "f13", fv: "nuevo", d: "Convierte maná en energía al instante. Sustituye a Furia del tigre." }
    ]},
    { id: "resto", name: "Restauración", talents: [
      { id: "r1", n: "Enfoque de la naturaleza", en: "Nature's Focus", r: 0, c: 1, max: 5, i: "spell_nature_healingwavegreater", fv: "cambia", d: "Tus hechizos Arcanos y de Naturaleza pierden menos tiempo de lanzamiento al recibir golpes (hasta 70 %)." },
      { id: "r2", n: "Corazón de lo salvaje", en: "Heart of the Wild", r: 0, c: 2, max: 5, i: "spell_holy_blessingofagility", fv: "cambia", d: "Más Intelecto; más Fuerza en gato y más Aguante en oso." },
      { id: "r3", n: "Naturalista", en: "Naturalist", r: 1, c: 0, max: 5, i: "spell_nature_healingtouch", d: "Toque de sanación y Crecimiento salvaje se lanzan más rápido; hasta un 10 % más de daño." },
      { id: "r4", n: "Reflexión", en: "Reflection", r: 1, c: 1, max: 3, i: "spell_frost_windwalkon", fv: "cambia", d: "Parte de tu regeneración de maná sigue mientras lanzas." },
      { id: "r5", n: "Cambiaformas natural", en: "Natural Shapeshifter", r: 1, c: 2, max: 3, i: "spell_nature_wispsplode", fv: "cambia", d: "Cambiar de forma cuesta menos maná. Antes estaba en Equilibrio." },
      { id: "r6", n: "Sutileza", en: "Subtlety", r: 2, c: 1, max: 3, i: "ability_eyeoftheowl", fv: "cambia", d: "Menos amenaza con hechizos Arcanos y de Naturaleza." },
      { id: "r7", n: "Don de la naturaleza", en: "Gift of Nature", r: 2, c: 2, max: 5, i: "spell_nature_protectionformnature", fv: "cambia", d: "Tus curaciones curan más." },
      { id: "r8", n: "Floración", en: "Bloom", r: 2, c: 3, max: 1, i: "inv_misc_herb_felblossom", fv: "nuevo", d: "Cuando acaban Rejuvenecimiento o Recrecimiento, curan un 100 % de tu Espíritu (la mitad si se disipan)." },
      { id: "r9", n: "Espíritu tranquilo", en: "Tranquil Spirit", r: 3, c: 1, max: 5, i: "spell_holy_elunesgrace", d: "Toque de sanación y Tranquilidad cuestan menos maná." },
      { id: "r10", n: "Rejuvenecimiento mejorado", en: "Improved Rejuvenation", r: 3, c: 2, max: 3, i: "spell_nature_rejuvenation", fv: "cambia", d: "Rejuvenecimiento cura más." },
      { id: "r11", n: "Alivio presto", en: "Swiftmend", r: 3, c: 3, max: 1, i: "inv_relics_idolofrejuvenation", fv: "cambia", d: "Curación instantánea que consume tu Rejuvenecimiento o Recrecimiento del objetivo." },
      { id: "r12", n: "Presteza de la naturaleza", en: "Nature's Swiftness", r: 4, c: 0, max: 1, i: "spell_nature_ravenform", req: "r3", d: "Tu siguiente hechizo de Naturaleza es instantáneo." },
      { id: "r13", n: "Espíritu vivo", en: "Living Spirit", r: 4, c: 1, max: 3, i: "spell_nature_giftofthewaterspirit", fv: "nuevo", d: "Hasta un 15 % más de Espíritu." },
      { id: "r14", n: "Tranquilidad mejorada", en: "Improved Tranquility", r: 4, c: 3, max: 2, i: "spell_nature_tranquility", d: "Tranquilidad genera menos amenaza y se reutiliza antes." },
      { id: "r15", n: "Recrecimiento mejorado", en: "Improved Regrowth", r: 5, c: 2, max: 5, i: "spell_nature_resistnature", req: "r10", fv: "cambia", d: "Más crítico con Recrecimiento." },
      { id: "r16", n: "Crecimiento salvaje", en: "Wild Growth", r: 6, c: 1, max: 1, i: "ability_druid_flourish", req: "r13", fv: "nuevo", d: "Cura al objetivo y a su grupo durante 7 s, más al principio. 3 s de lanzamiento." }
    ]}
  ];

  WF.trainer.druida = {
    unverifiedFrom: 43,
    info: {
      ht: { n: "Toque de sanación", en: "Healing Touch", i: "spell_nature_healingtouch", p: "clave", sp: { equilibrio: "clave:8", feral: "clave:8", feraltanque: "clave:8" }, d: "Curación grande con tiempo de lanzamiento." },
      motw: { n: "Marca de lo Salvaje", en: "Mark of the Wild", i: "spell_nature_regeneration", p: "clave", fv: true, d: "Más armadura, atributos y resistencias. En Forever dura 1 h." },
      wrath: { n: "Cólera", en: "Wrath", i: "spell_nature_abolishmagic", p: "clave", sp: { feral: "clave:9", restauracion: "clave:19", feraltanque: "clave:9" }, d: "Daño de Naturaleza. En Forever pega bastante menos." },
      moonfire: { n: "Fuego lunar", en: "Moonfire", i: "spell_nature_starfall", p: "clave", sp: { feral: "clave:10", restauracion: "clave:19", feraltanque: "clave:10" }, d: "Daño Arcano instantáneo más daño en el tiempo." },
      rejuv: { n: "Rejuvenecimiento", en: "Rejuvenation", i: "spell_nature_rejuvenation", p: "clave", d: "Curación en el tiempo." },
      thorns: { n: "Espinas", en: "Thorns", i: "spell_nature_thorns", p: "util", sp: { feral: "clave", feraltanque: "clave" }, d: "Daña a quien golpea al objetivo." },
      roots: { n: "Raíces enredadoras", en: "Entangling Roots", i: "spell_nature_stranglevines", p: "util", sp: { equilibrio: "clave" }, d: "Inmoviliza al objetivo y le hace daño." },
      bear: { n: "Forma de oso", en: "Bear Form", i: "ability_racial_bearform", p: "clave", d: "Forma de tanque con ira. Misión de clase." },
      demoroar: { n: "Rugido desmoralizador", en: "Demoralizing Roar", i: "ability_druid_demoralizingroar", p: "util", sp: { feral: "clave", feraltanque: "clave" }, d: "Los enemigos cercanos pegan menos." },
      growl: { n: "Gruñido", en: "Growl", i: "ability_physical_taunt", p: "util", sp: { feral: "clave", feraltanque: "clave" }, fv: true, d: "Provocas al objetivo. Se reutiliza cada 8 s." },
      maul: { n: "Magullar", en: "Maul", i: "ability_druid_maul", p: "util", sp: { feral: "clave", restauracion: "clave:19", feraltanque: "clave" }, d: "Tu siguiente golpe de oso pega más." },
      grasp: { n: "Agarre de la naturaleza", en: "Nature's Grasp", i: "spell_nature_natureswrath", p: "util", fv: true, d: "El siguiente que te golpee queda enraizado. En Forever ya no es talento." },
      moonglade: { n: "Teletransporte: Claro de la Luna", en: "Teleport: Moonglade", i: "spell_arcane_teleportmoonglade", p: "opcional", d: "Te lleva a Claro de la Luna." },
      enrage: { n: "Enfurecer", en: "Enrage", i: "ability_druid_enrage", p: "util", sp: { feraltanque: "clave" }, d: "Ganas ira a cambio de armadura." },
      regrowth: { n: "Recrecimiento", en: "Regrowth", i: "spell_nature_resistnature", p: "clave", sp: { equilibrio: "util" }, d: "Curación directa más curación en el tiempo." },
      revive: { n: "Revivir", en: "Revive", i: "ability_druid_lunarguidance", p: "util", sp: { restauracion: "clave" }, fv: true, d: "Resurrección nueva fuera de combate." },
      bash: { n: "Golpe fuerte", en: "Bash", i: "ability_druid_bash", p: "util", sp: { feraltanque: "clave" }, d: "Aturde al objetivo en forma de oso." },
      cpoison: { n: "Curar envenenamiento", en: "Cure Poison", i: "spell_nature_nullifypoison", p: "opcional", sp: { restauracion: "util" }, d: "Quita un veneno." },
      aquatic: { n: "Forma acuática", en: "Aquatic Form", i: "ability_druid_aquaticform", p: "util", d: "Nadas más rápido y respiras bajo el agua. Misión de clase." },
      swipe: { n: "Flagelo", en: "Swipe", i: "inv_misc_monsterclaw_03", p: "util", sp: { feral: "clave", feraltanque: "clave" }, d: "Golpe de oso a varios enemigos." },
      ff: { n: "Fuego feérico", en: "Faerie Fire", i: "spell_nature_faeriefire", p: "util", sp: { feraltanque: "clave" }, d: "Baja la armadura del objetivo y le impide ocultarse." },
      hibernate: { n: "Hibernar", en: "Hibernate", i: "spell_nature_sleep", p: "opcional", d: "Duerme a una bestia o dragonante." },
      cat: { n: "Forma felina", en: "Cat Form", i: "ability_druid_catform", p: "clave", sp: { equilibrio: "util" }, d: "Forma de daño con energía y puntos de combo. Misión de clase." },
      claw: { n: "Zarpa", en: "Claw", i: "ability_druid_rake", p: "clave", sp: { equilibrio: "util" }, d: "Golpe de gato que da un punto de combo." },
      fcharge: { n: "Carga feral", en: "Feral Charge", i: "ability_hunter_pet_bear", p: "util", tal: "Carga feral" },
      omen: { n: "Presagio de claridad", en: "Omen of Clarity", i: "spell_nature_crystalball", p: "clave", fv: true, d: "Tus ataques y hechizos pueden dejar gratis el siguiente. En Forever ya no es talento." },
      prowl: { n: "Acechar", en: "Prowl", i: "ability_ambush", p: "util", sp: { feral: "clave", feraltanque: "util" }, d: "Sigilo en forma felina." },
      rebirth: { n: "Renacer", en: "Rebirth", i: "spell_nature_reincarnation", p: "util", sp: { restauracion: "clave" }, d: "Resucita a un aliado en combate." },
      rip: { n: "Destripar", en: "Rip", i: "ability_ghoulfrenzy", p: "util", sp: { feral: "clave", feraltanque: "clave" }, d: "Remate con sangrado según los puntos de combo." },
      shred: { n: "Triturar", en: "Shred", i: "spell_shadow_vampiricaura", p: "util", sp: { feral: "clave", feraltanque: "util" }, d: "Golpe fuerte desde la espalda del objetivo." },
      starfire: { n: "Fuego estelar", en: "Starfire", i: "spell_arcane_starfire", p: "util", sp: { equilibrio: "clave" }, d: "Daño Arcano fuerte con lanzamiento largo." },
      soothe: { n: "Calmar animal", en: "Soothe Animal", i: "ability_hunter_beastsoothe", p: "opcional", d: "Reduce la distancia a la que te detecta una bestia." },
      bite: { n: "Mordedura feroz", en: "Ferocious Bite", i: "ability_druid_ferociousbite", p: "clave", sp: { equilibrio: "util", feraltanque: "util" }, d: "Remate de gato según los puntos de combo." },
      rake: { n: "Arañazo", en: "Rake", i: "ability_druid_disembowel", p: "util", sp: { feral: "clave", feraltanque: "clave" }, d: "Golpe con sangrado que da un punto de combo." },
      decurse: { n: "Eliminar maldición", en: "Remove Curse", i: "spell_holy_removecurse", p: "util", d: "Quita una maldición." },
      swarm: { n: "Enjambre de insectos", en: "Insect Swarm", i: "spell_nature_insectswarm", p: "clave", tal: "Enjambre de insectos" },
      lacerate: { n: "Lacerar", en: "Lacerate", i: "ability_druid_lacerate", p: "util", tal: "Lacerar" },
      swiftmend: { n: "Alivio presto", en: "Swiftmend", i: "inv_relics_idolofrejuvenation", p: "clave", tal: "Alivio presto" },
      dash: { n: "Carrerilla", en: "Dash", i: "ability_druid_dash", p: "util", d: "Corres mucho más rápido en forma felina." },
      apoison: { n: "Suprimir veneno", en: "Abolish Poison", i: "spell_nature_nullifypoison_02", p: "opcional", sp: { restauracion: "util" }, d: "Quita venenos durante unos segundos." },
      croar: { n: "Rugido desafiante", en: "Challenging Roar", i: "ability_druid_challangingroar", p: "opcional", sp: { feraltanque: "util" }, d: "Provoca a todos los enemigos cercanos." },
      cower: { n: "Agazapar", en: "Cower", i: "ability_druid_cower", p: "opcional", d: "Reduces tu amenaza en forma felina." },
      travel: { n: "Forma de viaje", en: "Travel Form", i: "ability_druid_travelform", p: "clave", d: "Corres un 40 % más rápido al aire libre." },
      ns: { n: "Presteza de la naturaleza", en: "Nature's Swiftness", i: "spell_nature_ravenform", p: "util", tal: "Presteza de la naturaleza" },
      tranq: { n: "Tranquilidad", en: "Tranquility", i: "spell_nature_tranquility", p: "opcional", d: "Canalización que cura a todo el grupo." },
      poised: { n: "Al acecho", en: "Poised", i: "ability_racial_darkflight", p: "util", sp: { feral: "clave" }, fv: true, d: "Nueva: con la energía al máximo fuera de combate, tu siguiente habilidad cuesta 10 menos." },
      ravage: { n: "Devastar", en: "Ravage", i: "ability_druid_ravage", p: "util", sp: { feral: "clave" }, d: "Apertura fuerte desde sigilo y por la espalda." },
      track: { n: "Rastrear humanoides", en: "Track Humanoids", i: "ability_tracking", p: "opcional", d: "Muestra los humanoides en el minimapa en forma felina." },
      frenzied: { n: "Regeneración frenética", en: "Frenzied Regeneration", i: "ability_bullrush", p: "util", sp: { feral: "clave", feraltanque: "clave" }, d: "Convierte ira en salud en forma de oso." },
      pounce: { n: "Abalanzarse", en: "Pounce", i: "ability_druid_supriseattack", p: "util", d: "Apertura desde sigilo que aturde." },
      direbear: { n: "Forma de oso temible", en: "Dire Bear Form", i: "ability_racial_bearform", p: "util", sp: { feral: "clave", feraltanque: "clave" }, d: "Sustituye a la forma de oso con más armadura y salud." },
      feline: { n: "Gracia felina", en: "Feline Grace", i: "inv_feather_01", p: "opcional", d: "Menos daño por caída." },
      innervate: { n: "Estimular", en: "Innervate", i: "spell_nature_lightning", p: "clave", sp: { feral: "util", feraltanque: "util" }, d: "Regeneras maná mucho más rápido durante 20 s." },
      shifting: { n: "Poder cambiante", en: "Shifting Power", i: "spell_druid_displacement", p: "clave", tal: "Poder cambiante" },
      hurricane: { n: "Huracán", en: "Hurricane", i: "spell_nature_cyclone", p: "util", sp: { equilibrio: "clave" }, fv: true, d: "Daño de Naturaleza en un área. En Forever sin reutilización." },
      moonkin: { n: "Forma de lechúcico", en: "Moonkin Form", i: "spell_nature_forceofnature", p: "clave", tal: "Forma de lechúcico" },
      pbite: { n: "Mordedura primigenia", en: "Primal Bite", i: "ability_racial_cannibalize", p: "util", tal: "Mordedura primigenia" },
      wg: { n: "Crecimiento salvaje", en: "Wild Growth", i: "ability_druid_flourish", p: "clave", tal: "Crecimiento salvaje" },
      barkskin: { n: "Piel de corteza", en: "Barkskin", i: "spell_nature_stoneclawtotem", p: "util", sp: { equilibrio: "clave", feraltanque: "clave" }, fv: true, d: "Recibes menos daño. En Forever no cuesta maná." },
      gotw: { n: "Don de lo Salvaje", en: "Gift of the Wild", i: "spell_nature_regeneration", p: "opcional", d: "Marca de lo Salvaje para todo el grupo. Libro." }
    },
    train: [
      [1, "ht", 1, ""], [1, "motw", 1, "10c"], [1, "wrath", 1, ""],
      [4, "moonfire", 1, "1s"], [4, "rejuv", 1, "1s"],
      [6, "thorns", 1, "1s"], [6, "wrath", 2, "1s"],
      [8, "roots", 1, "2s"], [8, "ht", 2, "2s"],
      [10, "bear", 1, "", "m"], [10, "demoroar", 1, "3s"], [10, "growl", 1, ""], [10, "motw", 2, "3s"], [10, "maul", 1, ""], [10, "moonfire", 2, "3s"],
      [10, "grasp", 1, "3s"], [10, "rejuv", 2, "3s"], [10, "moonglade", 1, ""],
      [12, "enrage", 1, "8s"], [12, "regrowth", 1, "8s"], [12, "revive", 1, "8s"],
      [14, "bash", 1, "9s"], [14, "cpoison", 1, "", "m"], [14, "ht", 3, "9s"], [14, "thorns", 2, "9s"], [14, "wrath", 3, "9s"],
      [16, "aquatic", 1, "", "m"], [16, "moonfire", 3, "14s"], [16, "rejuv", 3, "14s"], [16, "swipe", 1, "14s"],
      [18, "roots", 2, "15s"], [18, "ff", 1, "15s"], [18, "maul", 2, "15s"], [18, "grasp", 2, "15s"], [18, "regrowth", 2, "15s"], [18, "hibernate", 1, "15s"],
      [20, "cat", 1, "", "m"], [20, "claw", 1, ""], [20, "demoroar", 2, "24s"], [20, "fcharge", 1, "", "t"], [20, "ht", 4, "24s"], [20, "motw", 3, "24s"],
      [20, "omen", 1, "24s"], [20, "prowl", 1, ""], [20, "rebirth", 1, "24s"], [20, "rip", 1, ""], [20, "shred", 1, "24s"], [20, "starfire", 1, "24s"],
      [22, "rejuv", 4, "33s"], [22, "soothe", 1, "33s"], [22, "moonfire", 4, "33s"], [22, "wrath", 4, "33s"],
      [24, "bite", 1, "43s"], [24, "rake", 1, "43s"], [24, "regrowth", 3, "43s"], [24, "decurse", 1, "43s"], [24, "swipe", 2, "43s"], [24, "thorns", 3, "43s"],
      [24, "revive", 2, "43s"],
      [25, "swarm", 1, "", "t"], [25, "lacerate", 1, "", "t"], [25, "swiftmend", 1, "", "t"],
      [26, "dash", 1, "44s"], [26, "ht", 5, "44s"], [26, "maul", 3, "44s"], [26, "apoison", 1, "44s"], [26, "starfire", 2, "44s"],
      [28, "croar", 1, "45s"], [28, "claw", 2, "45s"], [28, "roots", 3, "45s"], [28, "grasp", 3, "45s"], [28, "rejuv", 5, "45s"], [28, "rip", 2, "45s"],
      [28, "cower", 1, "45s"], [28, "moonfire", 5, "45s"],
      [30, "bash", 2, "46s"], [30, "ff", 2, "46s"], [30, "motw", 4, "46s"], [30, "travel", 1, "46s"], [30, "ns", 1, "", "t"], [30, "tranq", 1, "46s"],
      [30, "swarm", 2, "46s", "t"], [30, "rebirth", 2, "46s"], [30, "regrowth", 4, "46s"], [30, "shred", 2, "46s"], [30, "wrath", 5, "46s"],
      [32, "demoroar", 3, "60s"], [32, "bite", 2, "60s"], [32, "ht", 6, "60s"], [32, "poised", 1, "60s"], [32, "ravage", 1, "60s"], [32, "track", 1, "60s"],
      [34, "maul", 4, "70s"], [34, "rake", 2, "70s"], [34, "rejuv", 6, "70s"], [34, "swipe", 3, "70s"], [34, "thorns", 4, "70s"], [34, "lacerate", 2, "70s", "t"],
      [34, "moonfire", 6, "70s"], [34, "starfire", 3, "70s"],
      [36, "frenzied", 1, "80s"], [36, "regrowth", 5, "80s"], [36, "rip", 3, "80s"], [36, "pounce", 1, "80s"], [36, "revive", 3, "80s"],
      [38, "claw", 3, "90s"], [38, "roots", 4, "90s"], [38, "ht", 7, "90s"], [38, "grasp", 4, "90s"], [38, "hibernate", 2, "90s"], [38, "shred", 3, "90s"],
      [38, "soothe", 2, "90s"], [38, "wrath", 6, "90s"],
      [40, "direbear", 1, "1g"], [40, "feline", 1, "1g"], [40, "bite", 3, "1g"], [40, "innervate", 1, "1g"], [40, "motw", 5, "1g"], [40, "prowl", 2, "1g"],
      [40, "rejuv", 7, "1g"], [40, "shifting", 1, "", "t"], [40, "hurricane", 1, ""], [40, "moonkin", 1, "", "t"], [40, "pbite", 1, "", "t"], [40, "wg", 1, "", "t"],
      [40, "cower", 2, "1g"], [40, "swarm", 3, "1g", "t"], [40, "moonfire", 7, "1g"], [40, "rebirth", 3, "1g"], [40, "tranq", 2, "1g"],
      [42, "demoroar", 4, "1g10s"], [42, "ff", 3, "1g10s"], [42, "maul", 5, "1g10s"], [42, "ravage", 2, "1g10s"], [42, "regrowth", 6, "1g10s"],
      [42, "lacerate", 3, "1g10s", "t"], [42, "starfire", 4, "1g10s"],
      [44, "barkskin", 1, "1g40s"], [44, "ht", 8, "1g40s"], [44, "rake", 3, "1g40s"], [44, "rip", 4, "1g40s"], [44, "swipe", 4, "1g40s"], [44, "thorns", 5, "1g40s"],
      [46, "bash", 3, "1g60s"], [46, "dash", 2, "1g60s"], [46, "rejuv", 8, "1g60s"], [46, "moonfire", 8, "1g60s"], [46, "pounce", 2, "1g60s"], [46, "shred", 4, "1g60s"],
      [46, "wrath", 7, "1g60s"],
      [48, "claw", 4, "1g70s"], [48, "bite", 4, "1g70s"], [48, "grasp", 5, "1g70s"], [48, "roots", 5, "1g70s"], [48, "regrowth", 7, "1g70s"], [48, "revive", 4, "1g70s"],
      [50, "gotw", 1, "", "l"], [50, "motw", 6, "1g80s"], [50, "maul", 6, "1g80s"], [50, "ravage", 3, "1g80s"], [50, "ht", 9, "1g80s"], [50, "hurricane", 2, "1g80s"],
      [50, "swarm", 4, "1g80s", "t"], [50, "lacerate", 4, "1g80s", "t"], [50, "pbite", 2, "1g80s", "t"], [50, "rebirth", 4, "1g80s"], [50, "starfire", 5, "1g80s"],
      [50, "tranq", 3, "1g80s"], [50, "wg", 2, "1g80s", "t"],
      [52, "demoroar", 5, "2g30s"], [52, "rip", 5, "2g30s"], [52, "cower", 3, "2g30s"], [52, "moonfire", 9, "2g30s"], [52, "rejuv", 9, "2g30s"],
      [54, "ff", 4, "2g40s"], [54, "rake", 4, "2g40s"], [54, "thorns", 6, "2g40s"], [54, "regrowth", 8, "2g40s"], [54, "shred", 5, "2g40s"], [54, "soothe", 3, "2g40s"],
      [54, "swipe", 5, "2g40s"], [54, "wrath", 8, "2g40s"],
      [56, "bite", 5, "2g50s"], [56, "ht", 10, "2g50s"], [56, "pounce", 3, "2g50s"],
      [58, "claw", 5, "2g60s"], [58, "maul", 7, "2g60s"], [58, "ravage", 4, "2g60s"], [58, "roots", 6, "2g60s"], [58, "hibernate", 3, "2g60s"], [58, "lacerate", 5, "2g60s", "t"],
      [58, "moonfire", 10, "2g60s"], [58, "grasp", 6, "2g60s"], [58, "rejuv", 10, "2g60s"], [58, "starfire", 6, "2g60s"],
      [60, "bite", 6, "", "l"], [60, "gotw", 2, "", "l"], [60, "ht", 11, "", "l"], [60, "motw", 7, "2g80s"], [60, "regrowth", 9, "2g80s"], [60, "rejuv", 11, "", "l"],
      [60, "rip", 6, "2g80s"], [60, "hurricane", 3, "2g80s"], [60, "swarm", 5, "2g80s", "t"], [60, "pbite", 3, "2g80s", "t"], [60, "prowl", 3, "2g80s"],
      [60, "rebirth", 5, "2g80s"], [60, "revive", 5, "2g80s"], [60, "starfire", 7, "", "l"], [60, "tranq", 4, "2g80s"], [60, "wg", 3, "2g80s", "t"]
    ]
  };
})();
