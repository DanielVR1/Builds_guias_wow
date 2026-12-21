/*
 * Brujo en WoW: Forever: datos de clase, árboles de talentos y habilidades del instructor.
 * Talentos: filas, columnas, rangos y requisitos de la calculadora de Wowhead (cliente 1.60.1, diciembre de 2026); las
 * descripciones, resumidas de metabot.gg y zockify.com.
 * Repartos (revisados el 19 de diciembre de 2026 con Icy Veins, Wowhead, Forever Hispano, ConquestCapped y WoW Forever Tools):
 *   - Aflicción (41/7/3), Wowhead, 5 de diciembre.
 *   - Demonología (20/31/0), Icy Veins, 17 de diciembre.
 *   - Destrucción (6/11/34), Icy Veins, 17 de diciembre.
 * Instructor: lista de hechizos de Forever de method.gg. Los costes de esa página pueden estar desplazados una posición.
 */
(function () {
  "use strict";
  var WF = window.WF;
  WF.classes = WF.classes || {}; WF.talentTrees = WF.talentTrees || {}; WF.trainer = WF.trainer || {};

  WF.classes.brujo = {
    name: "Brujo",
    icon: "classicon_warlock",
    races: ["humano", "gnomo", "orco", "nomuerto", "trol"],
    defaultChar: { faction: "horda", race: "orco" },
    defaultSpec: "afliccion",
    talentSource: "Árboles de Forever (cliente 1.60.1, diciembre de 2026), contrastados con la calculadora de Wowhead: filas, columnas, rangos y requisitos coinciden.",
    changes: [
      { t: "Perdiciones", d: "Maldición de agonía y Maldición fatal pasan a ser Perdición de agonía y Perdición fatal: puedes tener una perdición y una maldición tuyas en el mismo enemigo." },
      { t: "Daño en el tiempo con críticos", d: "Tus hechizos de daño en el tiempo y tus drenajes pueden hacer críticos." },
      { t: "Transfusión de vida escala con Espíritu", d: "Ya no escala con el daño con hechizos." },
      { t: "Piedras de fuego y de hechizo como mejora de arma", d: "Se aplican al arma y conviven con aceites y piedras de afilar." },
      { t: "Drenar alma da fragmentos", d: "Los ticks pueden darte fragmentos de alma, y matar con ella a un enemigo válido te da uno seguro." },
      { t: "Demonios que escalan contigo", d: "Tus demonios mejoran con tus atributos. Nuevo demonio: el Íncubo (misión de nivel 20). No hay Metamorfosis ni Guardia vil." },
      { t: "Brujos troles", d: "El Trol ya puede ser Brujo." },
      { t: "Talentos nuevos", d: "Suplicio, Pandemia, Malevolencia, Pacto demoníaco, Marca demoníaca, Perdición de estragos, Sombra y llama e Incinerar, entre otros." }
    ],
    faq: [
      { q: "¿Qué rama uso para subir de nivel con el Brujo?", a: "Aflicción: Corrupción mejorada, Poder profano, Succionar vida a 37 y Suplicio a 47, con el abisario delante. Demonología también es rápida y muy segura." },
      { q: "¿Qué demonio uso?", a: "El abisario para subir de nivel: aguanta los golpes mientras tus hechizos hacen el trabajo. El manáfago contra lanzadores y en mazmorras, el diablillo en grupo." },
      { q: "¿Cómo consigo los demonios?", a: "Diablillo a nivel 1, abisario a 10, súcubo o íncubo a 20 y manáfago a 30, todos con misiones de clase. Corcel vil a 40 y corcel nefasto a 60, también con misión." },
      { q: "¿Cuántos puntos de talento tengo a nivel 60?", a: "51: el primero a nivel 10 y luego uno por nivel. Cada fila pide 5 puntos más en ese árbol." }
    ],
    milestones: [
      { lvl: 10, t: "Abisario", d: "Misión de clase: tu demonio para subir de nivel." },
      { lvl: 20, t: "Súcubo o íncubo y Ritual de invocación", d: "Misiones de clase. El íncubo es nuevo en Forever." },
      { lvl: 30, t: "Manáfago y Esclavizar demonio", d: "Misión de clase: el manáfago devora magia y silencia lanzadores." },
      { lvl: 40, t: "Corcel vil", d: "Montura de clase con misión: no tienes que comprarla." },
      { lvl: 50, t: "Infernal", d: "Misión y libro para invocar un Infernal." },
      { lvl: 60, t: "Corcel nefasto y Perdición fatal", d: "Montura épica con una cadena de misiones larga." }
    ],
    gear: [
      { from: 1, to: 10, items: [
        { n: "Varita mágica inferior", q: "u", en: "Lesser Magic Wand", s: "Varita", src: "Encantamiento o subasta", note: "Remata con la varita para ahorrar maná." },
        { n: "Tela con Aguante y Espíritu", s: "Tela", src: "Vendedor, subasta o misiones", note: "Transfusión de vida escala con Espíritu en Forever." }
      ]},
      { from: 10, to: 20, items: [
        { n: "Varita mágica superior", q: "u", en: "Greater Magic Wand", s: "Varita", src: "Encantamiento o subasta", note: "Para rematar sin gastar maná." },
        { n: "Tela «del Búho» o «del Oso»", s: "Tela", src: "Subasta", note: "Aguante para Transfusión de vida y Espíritu." }
      ]},
      { from: 20, to: 30, items: [
        { n: "Togas de Arugal", q: "r", en: "Robes of Arugal", s: "Tela", src: "Castillo de Colmillo Oscuro (Arugal)", note: "Curación y daño con hechizos, Espíritu y Aguante." },
        { n: "Cinturón de Arugal", q: "r", en: "Belt of Arugal", s: "Cinturón de tela", src: "Castillo de Colmillo Oscuro (Arugal)", note: "Daño y curación con hechizos, Espíritu e Intelecto; cae del mismo jefe que las togas." }
      ]},
      { from: 30, to: 40, items: [
        { n: "Vara ilusoria", q: "r", en: "Illusionary Rod", s: "Bastón", src: "Monasterio Escarlata: Biblioteca (Arcanista Doan)", note: "Mucho daño y curación con hechizos, crítico y Aguante." },
        { n: "Túnica y manto de Doan", q: "r", en: "Robe of Doan / Mantle of Doan", s: "Tela", src: "Monasterio Escarlata: Biblioteca (Arcanista Doan)", note: "Del mismo jefe." },
        { n: "Sombrero de Melenablanca", q: "r", en: "Whitemane's Chapeau", s: "Cabeza de tela", src: "Monasterio Escarlata: Catedral (Alta Inquisidora Melenablanca)", note: "Espíritu, Intelecto y algo de curación con hechizos." },
        { n: "Amuleto Trino", q: "r", en: "Triune Amulet", s: "Cuello", src: "Monasterio Escarlata: Catedral (Alta Inquisidora Melenablanca)", note: "Espíritu, Aguante y algo de daño y curación con hechizos." }
      ]},
      { from: 40, to: 50, items: [
        { n: "La varita con más daño por segundo", s: "Varita", src: "Subasta o mazmorras", note: "La Varita mística superior de Classic no aparece en la base de datos de Forever: compara el daño por segundo." },
        { n: "Tela con daño de Sombras", s: "Tela", src: "Subasta y mazmorras", note: "Escala tus Corrupción, Perdición y drenajes." },
        { n: "Bastón vejatorio de Zum'rah", q: "r", en: "Zum'rah's Vexing Cane", s: "Bastón", src: "Zul'Farrak (Médico brujo Zum'rah)", note: "Daño y curación con hechizos, Intelecto y Aguante; a veces invoca un trol zombi que te ayuda." }
      ]},
      { from: 50, to: 60, items: [
        { n: "Set Pavor", q: "r", en: "Dreadmist Raiment", s: "Set de mazmorra", src: "Roca Negra, Scholomance, Stratholme", note: "Tu set de mazmorra." },
        { n: "Piezas con daño de Sombras", s: "Varias", src: "Scholomance y Stratholme", note: "El daño de Sombras por delante del Intelecto a nivel 60." },
        { n: "Toga de Noche invernal", q: "r", en: "Robe of Winter Night", s: "Tela", src: "Sastrería (receta de nivel 57) o subasta", note: "Daño de Escarcha y Sombras: de lo mejor antes de banda." }
      ]}
    ],
    specs: {
      afliccion: {
        name: "Aflicción", tree: 0, icon: "spell_shadow_deathcoil", summary: "Corrupción, drenajes y Suplicio: la más rápida",
        intro: "Daño en el tiempo y drenajes con el abisario delante: Corrupción mejorada y Supresión primero, una parada en Demonología para Poder profano y Energías demoníacas, y vuelta a Aflicción para Pandemia a 35, Succionar vida a 37 y Suplicio a 47. Los últimos puntos refuerzan los críticos y Descarga de las Sombras. Casi nunca tendrás que parar a comer ni a beber.",
        source: { n: "Wowhead", d: "5 de diciembre de 2026" },
        keys: ["Corrupción mejorada", "Poder profano", "Succionar vida", "Suplicio"],
        talents: [
          [10, 14, "Corrupción mejorada", "5/5", "Aflicción"],
          [15, 17, "Supresión", "3/5", "Aflicción"],
          [18, 22, "Poder profano", "5/5", "Demonología"],
          [23, 24, "Energías demoníacas", "2/2", "Demonología"],
          [25, 27, "Drenajes mejorados", "3/3", "Aflicción"],
          [28, 28, "Amplificar maldición", "1/1", "Aflicción"],
          [29, 30, "Perdición de agonía mejorada", "2/2", "Aflicción"],
          [31, 32, "Supresión", "5/5", "Aflicción"],
          [33, 35, "Pandemia", "3/3", "Aflicción"],
          [36, 36, "Transfusión de vida mejorada", "1/2", "Aflicción"],
          [37, 37, "Succionar vida", "1/1", "Aflicción"],
          [38, 40, "Succión de alma", "3/3", "Aflicción"],
          [41, 41, "Transfusión de vida mejorada", "2/2", "Aflicción"],
          [42, 46, "Maestría en Sombras", "5/5", "Aflicción"],
          [47, 47, "Suplicio", "1/1", "Aflicción"],
          [48, 52, "Malevolencia", "5/5", "Aflicción"],
          [53, 55, "Concentración vil", "3/3", "Aflicción"],
          [56, 57, "Ocaso", "2/2", "Aflicción"],
          [58, 60, "Descarga de las Sombras mejorada", "3/5", "Destrucción"]
        ],
        keyTalents: [
          { tree: "Aflicción", t: "Corrupción mejorada", d: "Corrupción instantánea y con más daño." },
          { tree: "Demonología", t: "Poder profano y Energías demoníacas", d: "Un abisario que pega más y se cura con tu daño: aguanta tirones de varios enemigos." },
          { tree: "Aflicción", t: "Drenajes mejorados y Pandemia", d: "Talentos nuevos: tus drenajes rinden más y los críticos de tus efectos en el tiempo pegan más." },
          { tree: "Aflicción", t: "Succionar vida y Succión de alma", d: "Más curación por drenaje y más daño por cada efecto tuyo en el objetivo." },
          { tree: "Aflicción", t: "Maestría en Sombras y Malevolencia", d: "Hasta un 10 % más de daño de Sombras y un 5 % más de crítico." },
          { tree: "Aflicción", t: "Suplicio", d: "Talento nuevo: canalización que hace que tus efectos en el tiempo avancen al doble de velocidad." }
        ],
        flexTalents: [
          { t: "Cambiar talentos a 40", when: "Si quieres Suplicio cuanto antes: con un cambio de talentos a nivel 40 lo tienes siete niveles antes." },
          { t: "Cosecha de almas", when: "Si rematas mucho con Drenar alma y quieres más maná." },
          { t: "Alcance siniestro", when: "Para lanzar desde más lejos." }
        ],
        stats: [
          { stat: "Daño de Sombras", note: "Escala Corrupción, Perdición, drenajes y Suplicio." },
          { stat: "Aguante", note: "Transfusión de vida convierte salud en maná: más salud, más maná." },
          { stat: "Espíritu", note: "En Forever, Transfusión de vida escala con él." },
          { stat: "Intelecto", note: "Maná y crítico con hechizos." }
        ],
        route: [
          { from: 1, to: 9, text: "Inmolar, Corrupción y Descarga de las Sombras con el diablillo. Varita para rematar." },
          { from: 10, to: 36, text: "Abisario delante. Corrupción, Perdición de agonía y Drenar vida; Drenar alma para rematar y sacar fragmentos." },
          { from: 37, to: 46, text: "Succionar vida y varios enemigos a la vez con efectos en el tiempo; el abisario aguanta." },
          { from: 47, to: 60, text: "Suplicio con todos tus efectos en el objetivo: avanzan al doble de velocidad." }
        ],
        tips: [
          { from: 1, to: 29, list: ["Transfusión de vida y Drenar vida: casi nunca tendrás que parar a comer y beber.", "Guarda fragmentos de alma para la piedra de salud y los demonios."] },
          { from: 30, to: 60, list: ["Con varios enemigos, pon efectos en cada uno y aguanta con el abisario.", "Miedo al segundo enemigo si el tirón sale mal."] }
        ]
      },
      demonologia: {
        name: "Demonología", tree: 1, icon: "spell_shadow_metamorphosis", summary: "Demonios más fuertes y Pacto demoníaco",
        intro: "Tus demonios hacen el trabajo: Poder profano, Energías demoníacas y Vitalidad vil primero, Maestro invocador y Sayaad mejorado, Marca demoníaca, Sacrificio demoníaco a 29 y Vínculo de alma a 30, Maestro demonólogo a 39 y Pacto demoníaco a 40. Después, Aflicción para Supresión, Corrupción mejorada, Pandemia y Malevolencia.",
        source: { n: "Icy Veins", d: "17 de diciembre de 2026" },
        keys: ["Poder profano", "Vínculo de alma", "Maestro demonólogo", "Pacto demoníaco"],
        talents: [
          [10, 14, "Poder profano", "5/5", "Demonología"],
          [15, 16, "Energías demoníacas", "2/2", "Demonología"],
          [17, 19, "Vitalidad vil", "3/3", "Demonología"],
          [20, 21, "Maestro invocador", "2/2", "Demonología"],
          [22, 24, "Sayaad mejorado", "3/3", "Demonología"],
          [25, 27, "Marca demoníaca", "3/3", "Demonología"],
          [28, 28, "Dominación vil", "1/1", "Demonología"],
          [29, 29, "Sacrificio demoníaco", "1/1", "Demonología"],
          [30, 30, "Vínculo de alma", "1/1", "Demonología"],
          [31, 33, "Conocimiento demoníaco", "3/3", "Demonología"],
          [34, 34, "Abrazo demoníaco", "1/5", "Demonología"],
          [35, 39, "Maestro demonólogo", "5/5", "Demonología"],
          [40, 40, "Pacto demoníaco", "1/1", "Demonología"],
          [41, 44, "Supresión", "4/5", "Aflicción"],
          [45, 46, "Transfusión de vida mejorada", "2/2", "Aflicción"],
          [47, 51, "Corrupción mejorada", "5/5", "Aflicción"],
          [52, 54, "Pandemia", "3/3", "Aflicción"],
          [55, 55, "Perdición de agonía mejorada", "1/2", "Aflicción"],
          [56, 60, "Malevolencia", "5/5", "Aflicción"]
        ],
        keyTalents: [
          { tree: "Demonología", t: "Poder profano y Energías demoníacas", d: "Tus demonios pegan más y se curan con tu daño; Transfusión de vida también les da maná." },
          { tree: "Demonología", t: "Sayaad mejorado", d: "Súcubo e íncubo hacen más daño: desde 24 son una buena alternativa al abisario." },
          { tree: "Demonología", t: "Marca demoníaca", d: "Talento nuevo: Dolor abrasador marca al objetivo y refuerza los dos siguientes ataques de tu demonio." },
          { tree: "Demonología", t: "Vínculo de alma", d: "Compartes el 30 % del daño recibido con tu demonio y los dos pegáis un 3 % más." },
          { tree: "Demonología", t: "Conocimiento demoníaco y Maestro demonólogo", d: "Más daño con hechizos mientras tengas un demonio, y un beneficio distinto según cuál lleves." },
          { tree: "Demonología", t: "Pacto demoníaco", d: "Talento nuevo: invocar otro demonio ya no cancela Sacrificio demoníaco." }
        ],
        flexTalents: [
          { t: "Abisario mejorado en vez de Sayaad mejorado", when: "Si subes siempre con el abisario delante." },
          { t: "Diablillo mejorado", when: "Si juegas en grupo con el diablillo." },
          { t: "Manáfago mejorado", when: "En mazmorras con muchos lanzadores." }
        ],
        stats: [
          { stat: "Daño con hechizos", note: "Tus demonios escalan con tus atributos en Forever." },
          { stat: "Aguante", note: "Vínculo de alma reparte el daño: más salud, más margen." },
          { stat: "Espíritu", note: "Transfusión de vida escala con él." },
          { stat: "Intelecto", note: "Maná y crítico." }
        ],
        route: [
          { from: 1, to: 19, text: "Diablillo hasta 10 y luego abisario. Corrupción, Perdición de agonía y Descarga de las Sombras." },
          { from: 20, to: 29, text: "Dolor abrasador con Marca demoníaca y deja pegar a tu demonio." },
          { from: 30, to: 60, text: "Vínculo de alma con el abisario o el manáfago; desde 40, Pacto demoníaco para sacrificar uno y llevar otro." }
        ],
        tips: [
          { from: 1, to: 29, list: ["Cauce de salud cura a tu demonio entre combates.", "Dominación vil invoca un demonio casi al instante si muere en combate."] },
          { from: 30, to: 60, list: ["Sacrificio demoníaco del abisario y luego invoca otro: con Pacto demoníaco, conservas el beneficio.", "Con Maestro demonólogo, cada demonio da un beneficio distinto: elige según el enemigo."] }
        ]
      },
      destruccion: {
        name: "Destrucción", tree: 2, icon: "spell_shadow_rainoffire", summary: "Fuego, Conflagrar e Incinerar",
        intro: "Daño directo de Fuego y Sombras: Perdición y Secuelas primero, Quemadura de las Sombras a 20, Conflagrar a 25, Fuego y azufre, Sombra y llama e Incinerar a 40. Después, Demonología para Abrazo demoníaco y Vitalidad vil. Pega fuerte pero gasta más maná que Aflicción.",
        source: { n: "Icy Veins", d: "17 de diciembre de 2026" },
        keys: ["Perdición", "Conflagrar", "Sombra y llama", "Incinerar"],
        talents: [
          [10, 14, "Perdición", "5/5", "Destrucción"],
          [15, 19, "Secuelas", "5/5", "Destrucción"],
          [20, 20, "Quemadura de las Sombras", "1/1", "Destrucción"],
          [21, 22, "Alcance destructivo", "2/2", "Destrucción"],
          [23, 24, "Ruina", "2/5", "Destrucción"],
          [25, 25, "Conflagrar", "1/1", "Destrucción"],
          [26, 28, "Intensidad", "3/3", "Destrucción"],
          [29, 29, "Llamas agónicas", "1/3", "Destrucción"],
          [30, 32, "Fuego y azufre", "3/3", "Destrucción"],
          [33, 33, "Perdición de estragos", "1/1", "Destrucción"],
          [34, 34, "Llamas agónicas", "2/3", "Destrucción"],
          [35, 39, "Sombra y llama", "5/5", "Destrucción"],
          [40, 40, "Incinerar", "1/1", "Destrucción"],
          [41, 41, "Llamas agónicas", "3/3", "Destrucción"],
          [42, 45, "Supresión", "4/5", "Aflicción"],
          [46, 50, "Abrazo demoníaco", "5/5", "Demonología"],
          [51, 52, "Égida demoníaca", "2/2", "Demonología"],
          [53, 55, "Vitalidad vil", "3/3", "Demonología"],
          [56, 56, "Sacrificio demoníaco", "1/1", "Demonología"],
          [57, 58, "Transfusión de vida mejorada", "2/2", "Aflicción"],
          [59, 60, "Ruina", "4/5", "Destrucción"]
        ],
        keyTalents: [
          { tree: "Destrucción", t: "Perdición", d: "Descarga de las Sombras, Inmolar e Incinerar se lanzan más rápido." },
          { tree: "Destrucción", t: "Secuelas", d: "Inmolar pega más al impactar y Conflagrar puede ralentizar." },
          { tree: "Destrucción", t: "Conflagrar", d: "Consume Inmolar para un golpe de Fuego. En Forever está mucho más arriba en el árbol." },
          { tree: "Destrucción", t: "Ruina", d: "Tus críticos de Destrucción hacen mucho más daño." },
          { tree: "Destrucción", t: "Sombra y llama", d: "Talento nuevo: Conflagrar refuerza tu daño de Sombras y Quemadura de las Sombras tu daño de Fuego." },
          { tree: "Destrucción", t: "Incinerar", d: "Talento nuevo: daño de Fuego, un 25 % más si el objetivo tiene tu Inmolar." }
        ],
        flexTalents: [
          { t: "Piel fundida", when: "Si recibes muchos golpes mientras subes." },
          { t: "Descarga de las Sombras mejorada", when: "Si usas sobre todo Descarga de las Sombras." },
          { t: "Piroclasmo", when: "Si haces tirones grandes con Fuego infernal o Lluvia de fuego." }
        ],
        stats: [
          { stat: "Daño de Fuego y Sombras", note: "Destrucción usa las dos escuelas." },
          { stat: "Crítico con hechizos", note: "Ruina hace los críticos enormes." },
          { stat: "Intelecto", note: "Maná para tus hechizos caros." },
          { stat: "Aguante y Espíritu", note: "Transfusión de vida escala con el Espíritu en Forever." }
        ],
        route: [
          { from: 1, to: 19, text: "Inmolar y Descarga de las Sombras con el diablillo; abisario desde 10." },
          { from: 20, to: 39, text: "Inmolar, Conflagrar y Quemadura de las Sombras para rematar y sacar fragmentos." },
          { from: 40, to: 60, text: "Inmolar e Incinerar; Conflagrar cuando esté listo." }
        ],
        tips: [
          { from: 1, to: 29, list: ["Destrucción gasta mucho maná: Transfusión de vida entre combates.", "El abisario delante para que no te interrumpan."] },
          { from: 30, to: 60, list: ["Perdición de estragos en un segundo objetivo para repartir daño.", "Quemadura de las Sombras para rematar: te da un fragmento de alma."] }
        ]
      }
    }
  };

  WF.talentTrees.brujo = [
    { id: "aff", name: "Aflicción", talents: [
      { id: "a1", n: "Transfusión de vida mejorada", en: "Improved Life Tap", r: 0, c: 0, max: 2, i: "spell_shadow_burningspirit", fv: "cambia", d: "Transfusión de vida da hasta un 20 % más de maná." },
      { id: "a2", n: "Supresión", en: "Suppression", r: 0, c: 1, max: 5, i: "spell_shadow_unsummonbuilding", fv: "cambia", d: "Hasta un 5 % más de golpe y un 20 % menos de amenaza con hechizos de Aflicción." },
      { id: "a3", n: "Corrupción mejorada", en: "Improved Corruption", r: 0, c: 2, max: 5, i: "spell_shadow_abominationexplosion", fv: "cambia", d: "Corrupción se lanza hasta 2 s más rápido (instantánea) y hace un 10 % más de daño." },
      { id: "a4", n: "Alcance siniestro", en: "Grim Reach", r: 1, c: 0, max: 2, i: "spell_shadow_callofbone", fv: "cambia", d: "Hasta un 20 % más de alcance para tus hechizos de Aflicción." },
      { id: "a5", n: "Cosecha de almas", en: "Soul Harvest", r: 1, c: 1, max: 2, i: "inv_elemental_primal_shadow", fv: "nuevo", d: "Si un enemigo muere con tu Drenar alma, tu regeneración de maná sube hasta un 100 % durante 10 s." },
      { id: "a6", n: "Drenajes mejorados", en: "Improved Drains", r: 1, c: 2, max: 3, i: "spell_shadow_haunting", fv: "nuevo", d: "Drenar vida, Drenar alma y Drenar maná drenan más (7 % por rango según metabot; 20 % en total según zockify)." },
      { id: "a7", n: "Perdición de agonía mejorada", en: "Improved Bane of Agony", r: 2, c: 0, max: 2, i: "spell_shadow_curseofsargeras", fv: "cambia", d: "Perdición de agonía hace hasta un 10 % más de daño." },
      { id: "a8", n: "Concentración vil", en: "Fel Concentration", r: 2, c: 1, max: 3, i: "spell_shadow_fingerofdeath", fv: "cambia", d: "Tus drenajes y Suplicio pierden menos tiempo de lanzamiento al recibir golpes (hasta 70 % según zockify)." },
      { id: "a9", n: "Amplificar maldición", en: "Amplify Curse", r: 2, c: 2, max: 1, i: "spell_shadow_contagion", d: "Tu siguiente Maldición de debilidad o Perdición de agonía es un 50 % más fuerte; Maldición de agotamiento, un 20 %." },
      { id: "a10", n: "Pandemia", en: "Pandemic", r: 2, c: 3, max: 3, i: "spell_shadow_unstableaffliction_2", fv: "nuevo", d: "Los críticos de tus efectos en el tiempo y drenajes hacen más daño." },
      { id: "a11", n: "Malevolencia", en: "Malevolence", r: 3, c: 0, max: 5, i: "spell_shadow_focusedpower", fv: "nuevo", d: "Hasta un 5 % más de crítico con hechizos de Sombras." },
      { id: "a12", n: "Ocaso", en: "Nightfall", r: 3, c: 1, max: 2, i: "spell_shadow_twilight", d: "Corrupción y Drenar vida pueden hacer instantánea tu siguiente Descarga de las Sombras." },
      { id: "a13", n: "Maldición de agotamiento", en: "Curse of Exhaustion", r: 3, c: 2, max: 1, i: "spell_shadow_grimward", req: "a9", fv: "cambia", d: "El objetivo se mueve un 30 % más lento durante 12 s." },
      { id: "a14", n: "Succionar vida", en: "Siphon Life", r: 4, c: 1, max: 1, i: "spell_shadow_requiem", d: "Te transfiere salud del objetivo cada 3 s durante 30 s." },
      { id: "a15", n: "Succión de alma", en: "Soul Siphon", r: 4, c: 2, max: 3, i: "spell_shadow_lifedrain02", fv: "cambia", d: "Drenar vida, Drenar alma y Suplicio hacen más por cada efecto de Aflicción tuyo en el objetivo, hasta un 12 %." },
      { id: "a16", n: "Maestría en Sombras", en: "Shadow Mastery", r: 5, c: 2, max: 5, i: "spell_shadow_shadetruesight", fv: "cambia", d: "Hasta un 10 % más de daño de Sombras y drenaje." },
      { id: "a17", n: "Suplicio", en: "Wrack", r: 6, c: 1, max: 1, i: "ability_deathknight_hemorrhagicfever", req: "a14", fv: "nuevo", d: "Canalización de 6 s con daño de Sombras; mientras dura, tu Succionar vida, Corrupción y Perdición de agonía avanzan al doble de velocidad." }
    ]},
    { id: "demo", name: "Demonología", talents: [
      { id: "d1", n: "Cauce de salud mejorado", en: "Improved Health Funnel", r: 0, c: 0, max: 2, i: "spell_shadow_lifedrain", fv: "cambia", d: "Cauce de salud transfiere más salud, cuesta menos y genera menos amenaza." },
      { id: "d2", n: "Diablillo mejorado", en: "Improved Imp", r: 0, c: 1, max: 3, i: "spell_shadow_summonimp", d: "Descarga de fuego y Escudo de fuego del diablillo un 30 % más fuertes." },
      { id: "d3", n: "Abrazo demoníaco", en: "Demonic Embrace", r: 0, c: 2, max: 5, i: "spell_shadow_metamorphosis", d: "Hasta un 15 % más de Aguante." },
      { id: "d4", n: "Poder profano", en: "Unholy Power", r: 0, c: 3, max: 5, i: "spell_shadow_shadowworddominate", fv: "cambia", d: "Tus demonios hacen hasta un 10 % más de daño." },
      { id: "d5", n: "Égida demoníaca", en: "Demonic Aegis", r: 1, c: 0, max: 2, i: "spell_shadow_ragingscream", fv: "nuevo", d: "Piel de demonio y Armadura demoníaca hasta un 30 % más fuertes." },
      { id: "d6", n: "Abisario mejorado", en: "Improved Voidwalker", r: 1, c: 1, max: 3, i: "spell_shadow_summonvoidwalker", d: "Tormento, Consumir Sombras, Sacrificio y Sufrimiento del abisario un 30 % más fuertes." },
      { id: "d7", n: "Vitalidad vil", en: "Fel Vitality", r: 1, c: 2, max: 3, i: "spell_shadow_demonictactics", fv: "cambia", d: "Más salud y maná para tus demonios y más maná para ti." },
      { id: "d8", n: "Energías demoníacas", en: "Demonic Energies", r: 1, c: 3, max: 2, i: "spell_shadow_felmending", fv: "nuevo", d: "Tu daño con hechizos cura a tu demonio y Transfusión de vida también le da maná." },
      { id: "d9", n: "Sayaad mejorado", en: "Improved Sayaad", r: 2, c: 0, max: 3, i: "ability_warlock_randomizesuccubusincubus", d: "Súcubo e íncubo: más daño y Seducción más larga." },
      { id: "d10", n: "Sacrificio demoníaco", en: "Demonic Sacrifice", r: 2, c: 1, max: 1, i: "spell_shadow_psychicscream", fv: "cambia", d: "Sacrificas tu demonio y ganas un beneficio de 2 h que depende de cuál era." },
      { id: "d11", n: "Maestro invocador", en: "Master Summoner", r: 2, c: 2, max: 2, i: "spell_shadow_impphaseshift", fv: "cambia", d: "Invocar demonios es 4 s más rápido y un 40 % más barato." },
      { id: "d12", n: "Diezmar", en: "Decimation", r: 3, c: 0, max: 2, i: "spell_fire_fireball02", fv: "nuevo", d: "Fuego de alma se reutiliza antes; contra objetivos con poca salud, tu siguiente Fuego de alma sale más barato." },
      { id: "d13", n: "Dominación vil", en: "Fel Domination", r: 3, c: 2, max: 1, i: "spell_nature_removecurse", req: "d11", fv: "cambia", d: "Tu siguiente invocación de demonio es casi instantánea y cuesta la mitad." },
      { id: "d14", n: "Marca demoníaca", en: "Demonic Brand", r: 3, c: 3, max: 3, i: "ability_demonhunter_chaoticimprint_fire", fv: "nuevo", d: "Dolor abrasador marca al objetivo y genera menos amenaza; los dos siguientes ataques de tu demonio hacen daño extra." },
      { id: "d15", n: "Manáfago mejorado", en: "Improved Felhunter", r: 4, c: 0, max: 3, i: "spell_shadow_summonfelhunter", fv: "nuevo", d: "Manáfago más fuerte; Bloqueo de hechizo se reutiliza antes." },
      { id: "d16", n: "Vínculo de alma", en: "Soul Link", r: 4, c: 1, max: 1, i: "spell_shadow_gathershadows", req: "d10", fv: "cambia", d: "Compartes el 30 % del daño recibido con tu demonio y los dos hacéis un 3 % más de daño." },
      { id: "d17", n: "Conocimiento demoníaco", en: "Demonic Knowledge", r: 4, c: 2, max: 3, i: "spell_shadow_improvedvampiricembrace", fv: "nuevo", d: "Más daño con hechizos según tu nivel mientras tienes un demonio activo." },
      { id: "d18", n: "Maestro demonólogo", en: "Master Demonologist", r: 5, c: 2, max: 5, i: "spell_shadow_shadowpact", d: "Más daño o menos daño recibido según tu demonio: diablillo, Fuego; súcubo o íncubo, Sombras; abisario, menos daño físico; manáfago, menos daño mágico." },
      { id: "d19", n: "Pacto demoníaco", en: "Demonic Pact", r: 6, c: 1, max: 1, i: "inv_ability_soulharvesterwarlock_demonicsoul", req: "d16", fv: "nuevo", d: "Invocar un demonio distinto ya no cancela Sacrificio demoníaco (volver a invocar el sacrificado sí)." }
    ]},
    { id: "destro", name: "Destrucción", talents: [
      { id: "x1", n: "Alcance destructivo", en: "Destructive Reach", r: 0, c: 0, max: 2, i: "spell_shadow_corpseexplode", fv: "cambia", d: "Más alcance para tus hechizos de Destrucción." },
      { id: "x2", n: "Descarga de las Sombras mejorada", en: "Improved Shadow Bolt", r: 0, c: 1, max: 5, i: "spell_shadow_shadowbolt", d: "Los críticos de Descarga de las Sombras hacen que el objetivo reciba más daño de Sombras 12 s." },
      { id: "x3", n: "Perdición", en: "Bane", r: 0, c: 2, max: 5, i: "spell_shadow_deathpact", d: "Descarga de las Sombras, Inmolar e Incinerar se lanzan hasta 0,5 s más rápido; Fuego de alma, hasta 2 s." },
      { id: "x4", n: "Piel fundida", en: "Molten Skin", r: 1, c: 0, max: 5, i: "ability_mage_moltenarmor", fv: "nuevo", d: "Recibes hasta un 10 % menos de daño." },
      { id: "x5", n: "Cataclismo", en: "Cataclysm", r: 1, c: 1, max: 3, i: "spell_fire_windsofwoe", fv: "cambia", d: "Tus hechizos de Destrucción cuestan hasta un 10 % menos de maná." },
      { id: "x6", n: "Secuelas", en: "Aftermath", r: 1, c: 2, max: 5, i: "spell_fire_fire", d: "Inmolar hace más daño al impactar y Conflagrar puede ralentizar al objetivo." },
      { id: "x7", n: "Ruina", en: "Ruin", r: 2, c: 1, max: 5, i: "spell_shadow_shadowwordpain", fv: "cambia", d: "Los críticos de tus hechizos de Destrucción hacen hasta un 100 % más de daño extra." },
      { id: "x8", n: "Quemadura de las Sombras", en: "Shadowburn", r: 2, c: 2, max: 1, i: "spell_shadow_scourgebuild", d: "Daño de Sombras instantáneo; si el objetivo muere en 8 s, ganas un fragmento de alma." },
      { id: "x9", n: "Intensidad", en: "Intensity", r: 3, c: 0, max: 3, i: "spell_fire_lavaspawn", d: "Tus hechizos de Destrucción pierden menos tiempo de lanzamiento al recibir golpes." },
      { id: "x10", n: "Llamas agónicas", en: "Agonizing Flames", r: 3, c: 1, max: 3, i: "spell_fire_soulburn", d: "Más crítico con Dolor abrasador y más daño de Destrucción." },
      { id: "x11", n: "Conflagrar", en: "Conflagrate", r: 3, c: 2, max: 1, i: "spell_fire_fireball", fv: "cambia", d: "Consume tu Inmolar del objetivo para hacer un golpe de Fuego." },
      { id: "x12", n: "Piroclasmo", en: "Pyroclasm", r: 4, c: 0, max: 2, i: "spell_fire_volcano", req: "x9", fv: "nuevo", d: "Fuego de alma, Lluvia de fuego y Fuego infernal pueden aturdir 3 s." },
      { id: "x13", n: "Perdición de estragos", en: "Bane of Havoc", r: 4, c: 1, max: 1, i: "ability_warlock_baneofhavoc", fv: "nuevo", d: "Durante 5 min, el 15 % del daño que haces a otros objetivos también golpea al maldecido." },
      { id: "x14", n: "Fuego y azufre", en: "Fire and Brimstone", r: 4, c: 2, max: 3, i: "spell_fire_meteorstorm", req: "x11", fv: "nuevo", d: "Más crítico con Conflagrar." },
      { id: "x15", n: "Sombra y llama", en: "Shadow and Flame", r: 5, c: 2, max: 5, i: "spell_fire_playingwithfire", fv: "nuevo", d: "Conflagrar refuerza tu daño de Sombras y Quemadura de las Sombras tu daño de Fuego; al máximo, Conflagrar no consume Inmolar." },
      { id: "x16", n: "Incinerar", en: "Incinerate", r: 6, c: 1, max: 1, i: "spell_fire_burnout", req: "x13", fv: "nuevo", d: "Daño de Fuego, un 25 % más si el objetivo tiene tu Inmolar." }
    ]}
  ];

  WF.trainer.brujo = {
    info: {
      skin: { n: "Piel de demonio", en: "Demon Skin", i: "spell_shadow_ragingscream", p: "clave", d: "Más armadura y regeneración de salud." },
      immolate: { n: "Inmolar", en: "Immolate", i: "spell_fire_immolation", p: "clave", sp: { afliccion: "clave:9", demonologia: "clave:9" }, d: "Daño de Fuego más quemadura." },
      sbolt: { n: "Descarga de las Sombras", en: "Shadow Bolt", i: "spell_shadow_shadowbolt", p: "clave", sp: { destruccion: "clave:39" }, d: "Daño de Sombras con tiempo de lanzamiento." },
      imp: { n: "Invocar diablillo", en: "Summon Imp", i: "spell_shadow_summonimp", p: "clave", d: "Tu primer demonio. Misión de clase." },
      corruption: { n: "Corrupción", en: "Corruption", i: "spell_shadow_abominationexplosion", p: "clave", sp: { destruccion: "util" }, d: "Daño de Sombras durante 18 s." },
      cow: { n: "Maldición de debilidad", en: "Curse of Weakness", i: "spell_shadow_curseofmannoroth", p: "opcional", d: "El objetivo hace menos daño físico." },
      lifetap: { n: "Transfusión de vida", en: "Life Tap", i: "spell_shadow_burningspirit", p: "clave", fv: true, d: "Convierte salud en maná. En Forever escala con el Espíritu." },
      agony: { n: "Perdición de agonía", en: "Bane of Agony", i: "spell_shadow_curseofsargeras", p: "clave", sp: { destruccion: "util" }, fv: true, d: "Daño de Sombras creciente durante 24 s. Ahora es una perdición: convive con una maldición tuya." },
      fear: { n: "Miedo", en: "Fear", i: "spell_shadow_possession", p: "clave", d: "El objetivo huye aterrado." },
      hstone: { n: "Crear piedra de salud", en: "Create Healthstone", i: "inv_stone_04", p: "clave", d: "Piedra que te cura en combate. Gasta un fragmento de alma." },
      drainsoul: { n: "Drenar alma", en: "Drain Soul", i: "spell_shadow_haunting", p: "clave", sp: { demonologia: "clave:10", destruccion: "clave:10" }, fv: true, d: "Remate que da fragmentos de alma. En Forever los ticks también pueden darlos." },
      voidwalker: { n: "Invocar abisario", en: "Summon Voidwalker", i: "spell_shadow_summonvoidwalker", p: "clave", d: "Tu demonio tanque para subir de nivel. Misión de clase." },
      funnel: { n: "Cauce de salud", en: "Health Funnel", i: "spell_shadow_lifedrain", p: "util", sp: { demonologia: "clave" }, d: "Transfieres salud a tu demonio." },
      cor: { n: "Maldición de temeridad", en: "Curse of Recklessness", i: "spell_shadow_unholystrength", p: "opcional", d: "El objetivo pega más pero no puede huir." },
      drainlife: { n: "Drenar vida", en: "Drain Life", i: "spell_shadow_lifedrain02", p: "util", sp: { afliccion: "clave" }, d: "Canalización que roba salud." },
      breath: { n: "Aliento infinito", en: "Unending Breath", i: "spell_shadow_demonbreath", p: "opcional", d: "Respiras bajo el agua." },
      sstone: { n: "Crear piedra de alma", en: "Create Soulstone", i: "spell_shadow_soulgem", p: "util", d: "Piedra que deja resucitar a quien la tenga." },
      searing: { n: "Dolor abrasador", en: "Searing Pain", i: "spell_fire_soulburn", p: "util", sp: { demonologia: "clave", destruccion: "clave" }, d: "Daño de Fuego rápido con mucha amenaza." },
      amplify: { n: "Amplificar maldición", en: "Amplify Curse", i: "spell_shadow_contagion", p: "opcional", tal: "Amplificar maldición" },
      coe: { n: "Maldición de los Elementos", en: "Curse of the Elements", i: "warlock_curse_shadow", p: "util", fv: true, d: "El objetivo recibe más daño de todas las escuelas mágicas." },
      armor: { n: "Armadura demoníaca", en: "Demon Armor", i: "spell_shadow_ragingscream", p: "clave", d: "Más armadura, resistencia a las Sombras y regeneración de salud." },
      rof: { n: "Lluvia de fuego", en: "Rain of Fire", i: "spell_shadow_rainoffire", p: "util", d: "Daño de Fuego en un área." },
      succubus: { n: "Invocar súcubo", en: "Summon Succubus", i: "spell_shadow_summonsuccubus", p: "util", sp: { demonologia: "clave" }, d: "Demonio de daño con Seducción. Misión de clase." },
      dsac: { n: "Sacrificio demoníaco", en: "Demonic Sacrifice", i: "spell_shadow_psychicscream", p: "util", tal: "Sacrificio demoníaco" },
      ritual: { n: "Ritual de invocación", en: "Ritual of Summoning", i: "spell_shadow_twilight", p: "util", d: "Invoca a un miembro del grupo con ayuda de otros dos." },
      shadowburn: { n: "Quemadura de las Sombras", en: "Shadowburn", i: "spell_shadow_scourgebuild", p: "clave", tal: "Quemadura de las Sombras" },
      incubus: { n: "Invocar íncubo", en: "Summon Incubus", i: "ability_warlock_incubus", p: "util", fv: true, d: "Demonio nuevo en Forever, equivalente a la súcubo. Misión de clase." },
      eye: { n: "Ojo de Kilrogg", en: "Eye of Kilrogg", i: "spell_shadow_evileye", p: "opcional", d: "Controlas un ojo para explorar." },
      drainmana: { n: "Drenar maná", en: "Drain Mana", i: "spell_shadow_siphonmana", p: "opcional", d: "Roba maná al objetivo." },
      sense: { n: "Sentir demonios", en: "Sense Demons", i: "spell_shadow_metamorphosis", p: "opcional", d: "Muestra los demonios en el minimapa." },
      conflag: { n: "Conflagrar", en: "Conflagrate", i: "spell_fire_fireball", p: "clave", tal: "Conflagrar" },
      coex: { n: "Maldición de agotamiento", en: "Curse of Exhaustion", i: "spell_shadow_grimward", p: "opcional", tal: "Maldición de agotamiento" },
      feldom: { n: "Dominación vil", en: "Fel Domination", i: "spell_nature_removecurse", p: "util", tal: "Dominación vil" },
      cot: { n: "Maldición de lenguas", en: "Curse of Tongues", i: "spell_shadow_curseoftounges", p: "opcional", d: "El objetivo lanza más despacio." },
      detect: { n: "Detectar invisibilidad", en: "Detect Invisibility", i: "spell_shadow_detectinvisibility", p: "opcional", d: "Ves a los enemigos invisibles." },
      firestone: { n: "Crear piedra de fuego", en: "Create Firestone", i: "inv_misc_gem_bloodstone_02", p: "util", sp: { destruccion: "clave" }, fv: true, d: "Ahora es una mejora de arma: más daño de Fuego y crítico con hechizos." },
      banish: { n: "Desterrar", en: "Banish", i: "spell_shadow_cripple", p: "opcional", d: "Destierra a un demonio o elemental." },
      hellfire: { n: "Fuego infernal", en: "Hellfire", i: "spell_fire_incinerate", p: "opcional", d: "Daño de Fuego alrededor tuyo; también te daña a ti." },
      siphon: { n: "Succionar vida", en: "Siphon Life", i: "spell_shadow_requiem", p: "clave", tal: "Succionar vida" },
      felhunter: { n: "Invocar manáfago", en: "Summon Felhunter", i: "spell_shadow_summonfelhunter", p: "util", sp: { demonologia: "clave" }, d: "Demonio contra lanzadores. Misión de clase." },
      havoc: { n: "Perdición de estragos", en: "Bane of Havoc", i: "ability_warlock_baneofhavoc", p: "util", tal: "Perdición de estragos" },
      soullink: { n: "Vínculo de alma", en: "Soul Link", i: "spell_shadow_gathershadows", p: "clave", tal: "Vínculo de alma" },
      enslave: { n: "Esclavizar demonio", en: "Subjugate Demon", i: "spell_shadow_enslavedemon", p: "opcional", d: "Controlas a un demonio enemigo un tiempo." },
      sward: { n: "Resguardo contra las Sombras", en: "Shadow Ward", i: "spell_shadow_antishadow", p: "opcional", d: "Absorbe daño de Sombras." },
      spellstone: { n: "Crear piedra de hechizo", en: "Create Spellstone", i: "inv_misc_gem_sapphire_01", p: "util", sp: { afliccion: "clave" }, fv: true, d: "Ahora es una mejora de arma: más daño de Sombras y celeridad con hechizos." },
      felsteed: { n: "Invocar corcel vil", en: "Summon Felsteed", i: "spell_nature_swiftness", p: "clave", d: "Tu montura de clase. Misión de clase." },
      wrack: { n: "Suplicio", en: "Wrack", i: "ability_deathknight_hemorrhagicfever", p: "clave", tal: "Suplicio" },
      howl: { n: "Aullido de terror", en: "Howl of Terror", i: "spell_shadow_deathscream", p: "util", d: "Los enemigos cercanos huyen de miedo." },
      incinerate: { n: "Incinerar", en: "Incinerate", i: "spell_fire_burnout", p: "clave", tal: "Incinerar" },
      coil: { n: "Espiral de la muerte", en: "Death Coil", i: "spell_shadow_deathcoil", p: "clave", d: "Daño de Sombras que aterra al objetivo y te cura." },
      soulfire: { n: "Fuego de alma", en: "Soul Fire", i: "spell_fire_fireball02", p: "util", sp: { destruccion: "clave" }, d: "Golpe de Fuego enorme y lento. Gasta un fragmento de alma." },
      inferno: { n: "Infernal", en: "Inferno", i: "spell_shadow_summoninfernal", p: "opcional", d: "Invoca un Infernal. Libro y misión." },
      doom: { n: "Perdición fatal", en: "Bane of Doom", i: "spell_shadow_auraofdarkness", p: "util", fv: true, d: "Gran daño de Sombras tras 1 min. Ahora es una perdición." },
      portal: { n: "Portal de invocación", en: "Portal of Summoning", i: "inv_misc_rune_10", p: "opcional", fv: true, d: "Nuevo en Forever. Libro." },
      dreadsteed: { n: "Invocar corcel nefasto", en: "Summon Dreadsteed", i: "ability_mount_dreadsteed", p: "util", d: "Montura épica de clase. Cadena de misiones." },
      doomritual: { n: "Ritual de condena", en: "Ritual of Doom", i: "spell_shadow_antimagicshell", p: "opcional", d: "Invoca un guardia apocalíptico. Libro y misión." }
    },
    train: [
      [1, "skin", 1, ""], [1, "immolate", 1, "10c"], [1, "sbolt", 1, ""], [1, "imp", 1, "", "m"],
      [4, "corruption", 1, "1s"], [4, "cow", 1, "1s"],
      [6, "lifetap", 1, "1s"], [6, "sbolt", 2, "1s"],
      [8, "agony", 1, "2s"], [8, "fear", 1, "2s"],
      [10, "hstone", 1, "3s"], [10, "skin", 2, "3s"], [10, "drainsoul", 1, "3s"], [10, "immolate", 2, "3s"], [10, "voidwalker", 1, "", "m"],
      [12, "sbolt", 3, "8s"], [12, "funnel", 1, "8s"], [12, "cow", 2, "8s"],
      [14, "corruption", 2, "10s"], [14, "cor", 1, "10s"], [14, "drainlife", 1, "10s"],
      [16, "lifetap", 2, "16s"], [16, "breath", 1, "16s"],
      [18, "agony", 2, "17s"], [18, "sstone", 1, "17s"], [18, "searing", 1, "17s"],
      [20, "amplify", 1, "", "t"], [20, "coe", 1, ""], [20, "armor", 1, "25s"], [20, "immolate", 3, "25s"], [20, "rof", 1, "25s"], [20, "sbolt", 4, "25s"],
      [20, "succubus", 1, "", "m"], [20, "dsac", 1, "", "t"], [20, "ritual", 1, "25s"], [20, "shadowburn", 1, "", "t"], [20, "incubus", 1, "", "m"], [20, "funnel", 2, "25s"],
      [22, "drainlife", 2, "38s"], [22, "eye", 1, "38s"], [22, "hstone", 2, "38s"], [22, "cow", 3, "38s"],
      [24, "corruption", 3, "48s"], [24, "drainsoul", 2, "48s"], [24, "drainmana", 1, "48s"], [24, "sense", 1, "48s"], [24, "shadowburn", 2, "48s", "t"],
      [25, "conflag", 1, "", "t"], [25, "coex", 1, "", "t"], [25, "feldom", 1, "", "t"],
      [26, "lifetap", 3, "50s"], [26, "cot", 1, "50s"], [26, "detect", 1, "50s"], [26, "searing", 2, "50s"],
      [28, "agony", 3, "60s"], [28, "firestone", 1, "60s"], [28, "sbolt", 5, "60s"], [28, "banish", 1, "60s"], [28, "cor", 2, "60s"], [28, "funnel", 3, "60s"],
      [30, "sstone", 2, "70s"], [30, "armor", 2, "70s"], [30, "drainlife", 3, "70s"], [30, "hellfire", 1, "70s"], [30, "immolate", 4, "70s"], [30, "siphon", 1, "", "t"],
      [30, "felhunter", 1, "", "m"], [30, "havoc", 1, "", "t"], [30, "soullink", 1, "", "t"], [30, "enslave", 1, "70s"], [30, "coe", 2, "70s"],
      [32, "fear", 2, "80s"], [32, "sward", 1, "80s"], [32, "conflag", 2, "80s", "t"], [32, "cow", 4, "80s"], [32, "shadowburn", 3, "80s", "t"],
      [34, "corruption", 4, "90s"], [34, "hstone", 3, "90s"], [34, "drainmana", 2, "90s"], [34, "rof", 2, "90s"], [34, "searing", 3, "90s"],
      [36, "spellstone", 1, "1g"], [36, "lifetap", 4, "1g"], [36, "sbolt", 6, "1g"], [36, "firestone", 2, "1g"], [36, "funnel", 4, "1g"],
      [38, "agony", 4, "1g10s"], [38, "drainlife", 4, "1g10s"], [38, "drainsoul", 3, "1g10s"], [38, "siphon", 2, "1g10s", "t"], [38, "detect", 2, "1g10s"],
      [40, "coe", 3, "1g40s"], [40, "armor", 3, "1g40s"], [40, "immolate", 5, "1g40s"], [40, "felsteed", 1, "", "m"], [40, "wrack", 1, "", "t"], [40, "howl", 1, "1g40s"],
      [40, "incinerate", 1, "", "t"], [40, "conflag", 3, "1g40s", "t"], [40, "sstone", 3, "1g40s"], [40, "shadowburn", 4, "1g40s", "t"],
      [42, "coil", 1, "1g50s"], [42, "hellfire", 2, "1g50s"], [42, "sward", 2, "1g50s"], [42, "cor", 3, "1g50s"], [42, "cow", 5, "1g50s"], [42, "searing", 4, "1g50s"],
      [44, "corruption", 5, "1g60s"], [44, "sbolt", 7, "1g60s"], [44, "drainmana", 3, "1g60s"], [44, "funnel", 5, "1g60s"], [44, "enslave", 2, "1g60s"],
      [46, "drainlife", 5, "2g"], [46, "lifetap", 5, "2g"], [46, "firestone", 3, "2g"], [46, "hstone", 4, "2g"], [46, "rof", 3, "2g"],
      [48, "agony", 5, "2g10s"], [48, "spellstone", 2, "2g10s"], [48, "siphon", 3, "2g10s", "t"], [48, "soulfire", 1, "2g10s"], [48, "banish", 2, "2g10s"],
      [48, "conflag", 4, "2g10s", "t"], [48, "shadowburn", 5, "2g10s", "t"],
      [50, "sstone", 4, "2g20s"], [50, "coe", 4, "2g20s"], [50, "coil", 2, "2g20s"], [50, "armor", 4, "2g20s"], [50, "immolate", 6, "2g20s"], [50, "inferno", 1, "", "m"],
      [50, "cot", 2, "2g20s"], [50, "detect", 3, "2g20s"], [50, "incinerate", 2, "2g20s", "t"], [50, "searing", 5, "2g20s"],
      [52, "drainsoul", 4, "2g30s"], [52, "sbolt", 8, "2g30s"], [52, "sward", 3, "2g30s"], [52, "cow", 6, "2g30s"], [52, "funnel", 6, "2g30s"],
      [54, "corruption", 6, "2g40s"], [54, "drainlife", 6, "2g40s"], [54, "hellfire", 3, "2g40s"], [54, "conflag", 5, "2g40s", "t"], [54, "drainmana", 4, "2g40s"],
      [54, "howl", 2, "2g40s"],
      [56, "lifetap", 6, "2g50s"], [56, "firestone", 4, "2g50s"], [56, "cor", 4, "2g50s"], [56, "fear", 3, "2g50s"], [56, "shadowburn", 6, "2g50s", "t"], [56, "soulfire", 2, "2g50s"],
      [58, "agony", 6, "2g60s"], [58, "coil", 3, "2g60s"], [58, "rof", 4, "2g60s"], [58, "siphon", 4, "2g60s", "t"], [58, "hstone", 5, "2g60s"], [58, "searing", 6, "2g60s"],
      [58, "enslave", 3, "2g60s"],
      [60, "doom", 1, "2g70s"], [60, "corruption", 7, "", "l"], [60, "sstone", 5, "2g70s"], [60, "spellstone", 3, "2g70s"], [60, "armor", 5, "2g70s"], [60, "immolate", 7, "2g70s"],
      [60, "immolate", 8, "", "l"], [60, "portal", 1, "", "l"], [60, "sbolt", 9, "2g70s"], [60, "sbolt", 10, "", "l"], [60, "sward", 4, "", "l"], [60, "dreadsteed", 1, "", "m"],
      [60, "doomritual", 1, "", "m"], [60, "conflag", 6, "2g70s", "t"], [60, "funnel", 7, "2g70s"], [60, "incinerate", 3, "2g70s", "t"]
    ]
  };
})();
