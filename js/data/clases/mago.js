/*
 * Mago en WoW: Forever: datos de clase, árboles de talentos y habilidades del instructor.
 * Talentos: filas, columnas, rangos y requisitos de la calculadora de Wowhead (cliente 1.60.1, diciembre de 2026); las
 * descripciones, resumidas de metabot.gg y zockify.com.
 * Repartos (revisados el 19 de diciembre de 2026 con Icy Veins, Wowhead, Forever Hispano, ConquestCapped y WoW Forever Tools):
 *   - Arcano (36/12/3), Wowhead, 5 de diciembre.
 *   - Fuego (18/31/2), Icy Veins, 19 de noviembre.
 *   - Escarcha (7/0/44), Wowhead, 15 de diciembre.
 * Instructor: lista de hechizos de Forever de method.gg.
 */
(function () {
  "use strict";
  var WF = window.WF;
  WF.classes = WF.classes || {}; WF.talentTrees = WF.talentTrees || {}; WF.trainer = WF.trainer || {};

  WF.classes.mago = {
    name: "Mago",
    icon: "classicon_mage",
    races: ["humano", "gnomo", "sky_a", "orco", "nomuerto", "trol"],
    defaultChar: { faction: "horda", race: "trol" },
    defaultSpec: "escarcha",
    talentSource: "Árboles de Forever (cliente 1.60.1, diciembre de 2026), contrastados con la calculadora de Wowhead: filas, columnas, rangos y requisitos coinciden.",
    changes: [
      { t: "Descarga de fuego helado", d: "Hechizo nuevo de nivel 40: cuenta como Fuego y como Escarcha, así que le sirven los talentos de los dos árboles, y usa la resistencia más baja del objetivo." },
      { t: "Comprender pergamino", d: "Habilidad nueva solo de Mago (nivel 6) para descifrar pergaminos." },
      { t: "Cono de frío", d: "Ralentiza un 40 % durante 6 s; los cuatro primeros objetivos, un 10 % más durante 3 s." },
      { t: "Maná continuo y Armadura de mago", d: "El maná ya no vuelve a golpes; con Armadura de mago sigue un 50 % de la regeneración mientras lanzas (antes 30 %)." },
      { t: "Teletransporte a Dalaran", d: "Nuevo a nivel 50. Los demás teletransportes y portales mantienen sus niveles." },
      { t: "Magos orcos y Skyborne", d: "El Orco puede ser Mago en la Horda y el Skyborne (Alta Orden) en la Alianza." },
      { t: "Talentos nuevos", d: "Explosión Arcana, Cólera Arcana, Tromba de proyectiles, Calentamiento, Lanza de hielo y Dedos de Escarcha. Lanza de hielo comparte reutilización con Explosión de fuego." }
    ],
    faq: [
      { q: "¿Qué rama uso para subir de nivel con el Mago?", a: "Escarcha: Descarga de Escarcha mejorada, Lanza de hielo a 22 y Hacerse añicos para rematar enemigos congelados. Arcano también va bien con Explosión Arcana y Tromba de proyectiles." },
      { q: "¿Cuándo consigo Descarga de fuego helado?", a: "En el instructor a nivel 40 según method.gg y zockify (otras fuentes dicen 60). Le sirven los talentos de Fuego y de Escarcha." },
      { q: "¿Necesito comprar agua y comida?", a: "No: Conjurar agua (4) y Conjurar comida (6) te ahorran todo ese dinero. Conjura antes de salir a cazar." },
      { q: "¿Cuántos puntos de talento tengo a nivel 60?", a: "51: el primero a nivel 10 y luego uno por nivel. Cada fila pide 5 puntos más en ese árbol." }
    ],
    milestones: [
      { lvl: 6, t: "Comprender pergamino", d: "Habilidad nueva de Forever solo para magos." },
      { lvl: 20, t: "Traslación, Ventisca, Evocación y Teletransportes", d: "Tu nivel más caro: guarda dinero antes. Los teletransportes a tu capital llegan aquí." },
      { lvl: 26, t: "Cono de frío", d: "En Forever ralentiza más: ideal para la Nova y el cono." },
      { lvl: 30, t: "Armadura de hielo", d: "Más armadura y ralentiza a quien te golpea." },
      { lvl: 40, t: "Descarga de fuego helado y portales", d: "Hechizo nuevo que usa los talentos de Fuego y de Escarcha. Abres portales a tu capital." },
      { lvl: 60, t: "Equipo previo a banda", d: "Set de mazmorra Magister y piezas de Scholomance y Stratholme." }
    ],
    gear: [
      { from: 1, to: 10, items: [
        { n: "Varita mágica inferior", q: "u", en: "Lesser Magic Wand", s: "Varita", src: "Encantamiento o subasta", note: "Remata con la varita para ahorrar maná." },
        { n: "Tela con Intelecto", s: "Tela", src: "Vendedor, subasta o misiones", note: "Más maná, más combates seguidos." }
      ]},
      { from: 10, to: 20, items: [
        { n: "Varita mágica superior", q: "u", en: "Greater Magic Wand", s: "Varita", src: "Encantamiento o subasta", note: "Sigue siendo buena parte de tu daño." },
        { n: "Tela «del Búho» o «del Águila»", s: "Tela", src: "Subasta", note: "Intelecto, Espíritu o Aguante." }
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
        { n: "Tela «del Águila» o con daño de Fuego o Escarcha", s: "Tela", src: "Subasta y mazmorras", note: "Según tu rama." },
        { n: "Bastón vejatorio de Zum'rah", q: "r", en: "Zum'rah's Vexing Cane", s: "Bastón", src: "Zul'Farrak (Médico brujo Zum'rah)", note: "Daño y curación con hechizos, Intelecto y Aguante; a veces invoca un trol zombi que te ayuda." }
      ]},
      { from: 50, to: 60, items: [
        { n: "Set Magister", q: "r", en: "Magister's Regalia", s: "Set de mazmorra", src: "Roca Negra, Scholomance, Stratholme", note: "Tu set de mazmorra." },
        { n: "Piezas con daño de hechizos", s: "Varias", src: "Scholomance y Stratholme", note: "El daño con hechizos por delante del Intelecto a nivel 60." },
        { n: "Toga de Noche invernal", q: "r", en: "Robe of Winter Night", s: "Tela", src: "Sastrería (receta de nivel 57) o subasta", note: "Daño de Escarcha y Sombras: de lo mejor antes de banda." }
      ]}
    ],
    specs: {
      arcano: {
        name: "Arcano", tree: 0, icon: "spell_holy_magicalsentry", summary: "Explosión Arcana y Tromba de proyectiles",
        intro: "Daño Arcano y maná: Especialización en varitas y Tromba de proyectiles primero, Explosión Arcana a 21 y Cólera Arcana a 26, Meditación Arcana a 31, Mente Arcana a 37 y Presencia mental a 38. Después, Fuego para Acelerante e Incineración, que también mejoran Cólera y Explosión Arcanas, y Poder Arcano a 55.",
        source: { n: "Wowhead", d: "5 de diciembre de 2026" },
        keys: ["Tromba de proyectiles", "Explosión Arcana", "Cólera Arcana", "Poder Arcano"],
        talents: [
          [10, 11, "Especialización en varitas", "2/2", "Arcano"],
          [12, 12, "Precisión", "1/3", "Escarcha"],
          [13, 15, "Canalización mejorada", "3/5", "Arcano"],
          [16, 17, "Tromba de proyectiles", "2/2", "Arcano"],
          [18, 19, "Sutileza Arcana", "2/2", "Arcano"],
          [20, 20, "Canalización mejorada", "4/5", "Arcano"],
          [21, 21, "Explosión Arcana", "1/1", "Arcano"],
          [22, 22, "Canalización mejorada", "5/5", "Arcano"],
          [23, 25, "Concentración Arcana", "3/5", "Arcano"],
          [26, 26, "Cólera Arcana", "1/1", "Arcano"],
          [27, 28, "Concentración Arcana", "5/5", "Arcano"],
          [29, 31, "Meditación Arcana", "3/3", "Arcano"],
          [32, 32, "Precisión", "2/3", "Escarcha"],
          [33, 37, "Mente Arcana", "5/5", "Arcano"],
          [38, 38, "Presencia mental", "1/1", "Arcano"],
          [39, 41, "Impacto Arcano", "3/3", "Arcano"],
          [42, 44, "Inestabilidad Arcana", "3/3", "Arcano"],
          [45, 49, "Acelerante", "5/5", "Fuego"],
          [50, 54, "Incineración", "5/5", "Fuego"],
          [55, 55, "Poder Arcano", "1/1", "Arcano"],
          [56, 56, "Precisión", "3/3", "Escarcha"],
          [57, 58, "Geometría Arcana", "2/2", "Arcano"],
          [59, 60, "Explosión de fuego mejorada", "2/2", "Fuego"]
        ],
        keyTalents: [
          { tree: "Arcano", t: "Tromba de proyectiles", d: "Talento nuevo: a veces tu siguiente Proyectiles Arcanos sale gratis y más rápido." },
          { tree: "Arcano", t: "Explosión Arcana", d: "Talento nuevo: cada lanzamiento seguido pega más y cuesta más maná, hasta 4 veces." },
          { tree: "Arcano", t: "Cólera Arcana", d: "Talento nuevo: descarga Arcana que escala con tu maná máximo." },
          { tree: "Arcano", t: "Concentración y Meditación Arcana", d: "Lanzamientos gratis y regeneración mientras lanzas." },
          { tree: "Arcano", t: "Mente Arcana, Impacto Arcano y Poder Arcano", d: "Más Intelecto, más crítico y, desde 55, un 30 % más de daño durante 15 s." },
          { tree: "Fuego", t: "Acelerante e Incineración", d: "Cólera Arcana más rápida y más crítico con Explosión Arcana y Explosión de fuego." }
        ],
        flexTalents: [
          { t: "Escarcha en vez de Fuego", when: "Si prefieres seguridad: Lanza de hielo y Hacerse añicos para rematar enemigos congelados." },
          { t: "Resiliencia Arcana", when: "Si recibes muchos golpes cuerpo a cuerpo." },
          { t: "Contrahechizo mejorado", when: "Para silenciar lanzadores: Wowhead propone recolocar puntos a 59–60, cuando ya pienses en mazmorras." }
        ],
        stats: [
          { stat: "Intelecto", note: "Maná y, con Cólera Arcana, también daño." },
          { stat: "Daño Arcano y con hechizos", note: "Escalan Proyectiles y Explosión Arcana." },
          { stat: "Espíritu", note: "Regeneración entre combates." },
          { stat: "Aguante", note: "Para sobrevivir a lo que se te acerca." }
        ],
        route: [
          { from: 1, to: 20, text: "Bola de Fuego o Descarga de Escarcha para abrir, Proyectiles Arcanos y varita para rematar." },
          { from: 21, to: 44, text: "Explosión Arcana dos o tres veces seguidas y Proyectiles con Tromba; Cólera Arcana desde 26." },
          { from: 45, to: 60, text: "Acelerante acorta Cólera Arcana: lánzala a menudo y remata con Explosión de fuego. Poder Arcano desde 55 para élites." }
        ],
        tips: [
          { from: 1, to: 29, list: ["Conjura agua y comida antes de salir.", "Explosión Arcana sube su coste cada vez: no la encadenes más de 3–4 veces."] },
          { from: 30, to: 60, list: ["Evocación cuando te quedes sin maná en un combate largo.", "Polimorfia para quitar de en medio al segundo enemigo."] }
        ]
      },
      fuego: {
        name: "Fuego", tree: 1, icon: "spell_fire_firebolt02", summary: "Base Arcana y, desde 44, Piroexplosión y Combustión",
        intro: "Empieza por Arcano y pasa a Fuego a nivel 30: Tromba de proyectiles, Explosión Arcana a 20 y Meditación Arcana a 29 te dan maná mientras subes. Después, Incineración y Acelerante, Piroexplosión a 44, Calentamiento a 45, Ola explosiva a 50 y Combustión a 60. Así evitas el gran gasto de maná de Fuego en los primeros niveles.",
        source: { n: "Icy Veins", d: "19 de noviembre de 2026" },
        keys: ["Explosión Arcana", "Acelerante", "Piroexplosión", "Combustión"],
        talents: [
          [10, 11, "Especialización en varitas", "2/2", "Arcano"],
          [12, 14, "Canalización mejorada", "3/5", "Arcano"],
          [15, 16, "Tromba de proyectiles", "2/2", "Arcano"],
          [17, 19, "Concentración Arcana", "3/5", "Arcano"],
          [20, 20, "Explosión Arcana", "1/1", "Arcano"],
          [21, 22, "Precisión", "2/3", "Escarcha"],
          [23, 24, "Canalización mejorada", "5/5", "Arcano"],
          [25, 26, "Concentración Arcana", "5/5", "Arcano"],
          [27, 29, "Meditación Arcana", "3/3", "Arcano"],
          [30, 34, "Incineración", "5/5", "Fuego"],
          [35, 39, "Acelerante", "5/5", "Fuego"],
          [40, 41, "Explosión de fuego mejorada", "2/2", "Fuego"],
          [42, 43, "Inflamar", "2/5", "Fuego"],
          [44, 44, "Piroexplosión", "1/1", "Fuego"],
          [45, 45, "Calentamiento", "1/1", "Fuego"],
          [46, 48, "Inflamar", "5/5", "Fuego"],
          [49, 49, "Agostar mejorado", "1/3", "Fuego"],
          [50, 50, "Ola explosiva", "1/1", "Fuego"],
          [51, 53, "Masa crítica", "3/3", "Fuego"],
          [54, 54, "Agostar mejorado", "2/3", "Fuego"],
          [55, 57, "Poder de Fuego", "3/3", "Fuego"],
          [58, 58, "Agostar mejorado", "3/3", "Fuego"],
          [59, 59, "Maestro de los elementos", "1/3", "Fuego"],
          [60, 60, "Combustión", "1/1", "Fuego"]
        ],
        keyTalents: [
          { tree: "Arcano", t: "Tromba de proyectiles y Explosión Arcana", d: "Tu daño principal hasta que Fuego esté listo." },
          { tree: "Arcano", t: "Concentración y Meditación Arcana", d: "Lanzamientos gratis y regeneración mientras lanzas: lo que hace viable la rama." },
          { tree: "Fuego", t: "Acelerante e Incineración", d: "Bola de Fuego más rápida y más crítico con Explosión de fuego, Agostar y Explosión Arcana." },
          { tree: "Fuego", t: "Inflamar", d: "Tus críticos de Fuego dejan una quemadura." },
          { tree: "Fuego", t: "Piroexplosión y Calentamiento", d: "Abre con Piroexplosión; tras críticos de Fuego, la siguiente se lanza más rápido (talento nuevo)." },
          { tree: "Fuego", t: "Masa crítica, Poder de Fuego y Combustión", d: "Más crítico y más daño de Fuego para llegar al 60." }
        ],
        flexTalents: [
          { t: "Impacto", when: "Para aturdir enemigos de vez en cuando con tus hechizos de Fuego." },
          { t: "Llamarada mejorada", when: "Si haces tirones grandes en mazmorras." },
          { t: "Maestro de los elementos antes", when: "Si te quedas sin maná: los críticos te devuelven parte del coste." }
        ],
        stats: [
          { stat: "Daño de Fuego y con hechizos", note: "Escala todo tu daño." },
          { stat: "Crítico con hechizos", note: "Inflamar, Maestro de los elementos y Calentamiento dependen de él." },
          { stat: "Intelecto", note: "Maná y crítico." },
          { stat: "Golpe con hechizos", note: "Precisión ayuda hasta tener equipo." }
        ],
        route: [
          { from: 1, to: 19, text: "Bola de Fuego para abrir, Explosión de fuego o Proyectiles Arcanos, y varita para ahorrar maná." },
          { from: 20, to: 43, text: "Explosión Arcana dos o tres veces seguidas; desde 35, Bola de Fuego gana sitio según llenas Acelerante." },
          { from: 44, to: 60, text: "Abre con Piroexplosión desde lejos y sigue con Bola de Fuego o Descarga de fuego helado. Ola explosiva desde 50 si te alcanzan." }
        ],
        tips: [
          { from: 1, to: 29, list: ["Conjura agua y comida antes de salir.", "Nova de Escarcha y aléjate si el enemigo te alcanza."] },
          { from: 30, to: 60, list: ["Agostar mejorado acumula vulnerabilidad al Fuego en élites y jefes.", "Evocación cuando te quedes sin maná."] }
        ]
      },
      escarcha: {
        name: "Escarcha", tree: 2, icon: "spell_frost_frostbolt02", summary: "Lanza de hielo y Hacerse añicos: la más segura",
        intro: "Control y remates: Descarga de Escarcha mejorada y Congelación primero, Lanza de hielo a 22, Hacerse añicos a 29, Dedos de Escarcha a 33 y Ola de frío a 34. Barrera de hielo llega a 42 y Bloque de hielo a 43. Casi todos los puntos se quedan en Escarcha, y los últimos van a Arcano. Es la rama más segura para subir.",
        source: { n: "Wowhead", d: "15 de diciembre de 2026" },
        keys: ["Descarga de Escarcha mejorada", "Lanza de hielo", "Hacerse añicos", "Barrera de hielo"],
        talents: [
          [10, 11, "Especialización en varitas", "2/2", "Arcano"],
          [12, 16, "Descarga de Escarcha mejorada", "5/5", "Escarcha"],
          [17, 19, "Congelación", "3/3", "Escarcha"],
          [20, 21, "Precisión", "2/3", "Escarcha"],
          [22, 22, "Lanza de hielo", "1/1", "Escarcha"],
          [23, 23, "Ventisca mejorada", "1/3", "Escarcha"],
          [24, 26, "Esquirlas de hielo", "3/5", "Escarcha"],
          [27, 29, "Hacerse añicos", "3/3", "Escarcha"],
          [30, 31, "Esquirlas de hielo", "5/5", "Escarcha"],
          [32, 33, "Dedos de Escarcha", "2/2", "Escarcha"],
          [34, 34, "Ola de frío", "1/1", "Escarcha"],
          [35, 36, "Cono de frío mejorado", "2/3", "Escarcha"],
          [37, 41, "Frío invernal", "5/5", "Escarcha"],
          [42, 42, "Barrera de hielo", "1/1", "Escarcha"],
          [43, 43, "Bloque de hielo", "1/1", "Escarcha"],
          [44, 44, "Cono de frío mejorado", "3/3", "Escarcha"],
          [45, 45, "Precisión", "3/3", "Escarcha"],
          [46, 47, "Ventisca mejorada", "3/3", "Escarcha"],
          [48, 50, "Canalización de Escarcha", "3/3", "Escarcha"],
          [51, 53, "Permafrost", "3/3", "Escarcha"],
          [54, 55, "Alcance ártico", "2/2", "Escarcha"],
          [56, 58, "Resiliencia Arcana", "3/3", "Arcano"],
          [59, 60, "Sutileza Arcana", "2/2", "Arcano"]
        ],
        keyTalents: [
          { tree: "Escarcha", t: "Descarga de Escarcha mejorada", d: "Tu hechizo principal se lanza más rápido." },
          { tree: "Escarcha", t: "Congelación", d: "Tus ralentizaciones pueden congelar al objetivo 5 s." },
          { tree: "Escarcha", t: "Lanza de hielo y Hacerse añicos", d: "Lanza de hielo hace el cuádruple contra enemigos congelados, y Hacerse añicos les añade crítico." },
          { tree: "Escarcha", t: "Dedos de Escarcha y Ola de frío", d: "Remates aunque el objetivo no esté congelado, y tus hechizos de Escarcha listos otra vez." },
          { tree: "Escarcha", t: "Frío invernal y Cono de frío mejorado", d: "Cargas que convierten tu Cono de frío en un golpe de grupo." },
          { tree: "Escarcha", t: "Barrera de hielo y Bloque de hielo", d: "Escudo que absorbe daño y tu botón de emergencia." }
        ],
        flexTalents: [
          { t: "Empezar como Arcano hasta 31", when: "Wowhead lo da por bueno: subes con Explosión Arcana y cambias los talentos a Escarcha cuando ya llegas a Hacerse añicos." },
          { t: "Concentración y Meditación Arcana", when: "Si te quedas sin maná: cambia Canalización de Escarcha y Permafrost por más puntos en Arcano." },
          { t: "Ventisca mejorada antes", when: "Si subes con tirones grandes de enemigos y Ventisca." }
        ],
        stats: [
          { stat: "Daño de Escarcha y con hechizos", note: "Escala todo tu daño." },
          { stat: "Intelecto", note: "Maná para combates seguidos." },
          { stat: "Crítico con hechizos", note: "Esquirlas de hielo hace los críticos mucho más fuertes." },
          { stat: "Aguante", note: "Barrera de hielo y Bloque de hielo te salvan; el Aguante, el resto del tiempo." }
        ],
        route: [
          { from: 1, to: 21, text: "Descarga de Escarcha para abrir y ralentizar; Nova de Escarcha y aléjate si te alcanzan." },
          { from: 22, to: 41, text: "Nova de Escarcha y Lanza de hielo para rematar congelados. Hacerse añicos, completo a 29, les añade mucho crítico." },
          { from: 42, to: 60, text: "Barrera de hielo antes de cada tirón; Ventisca y Cono de frío para grupos." }
        ],
        tips: [
          { from: 1, to: 33, list: ["Conjura agua y comida antes de salir.", "Descarga, Nova, paso atrás y Lanza de hielo: tu ciclo para casi todo."] },
          { from: 34, to: 60, list: ["Ola de frío reinicia Nova, Bloque y Barrera: tu segunda vida.", "Bloque de hielo si un tirón sale mal: te quita la amenaza un momento."] }
        ]
      }
    }
  };

  WF.talentTrees.mago = [
    { id: "arcane", name: "Arcano", talents: [
      { id: "a1", n: "Especialización en varitas", en: "Wand Specialization", r: 0, c: 0, max: 2, i: "inv_wand_01", fv: "cambia", d: "Tu varita hace un 13 % más de daño." },
      { id: "a2", n: "Canalización mejorada", en: "Improved Channeling", r: 0, c: 1, max: 5, i: "spell_nature_starfall", fv: "cambia", d: "Proyectiles, Explosión y Cólera Arcanas pierden menos tiempo de lanzamiento al recibir golpes." },
      { id: "a3", n: "Resiliencia Arcana", en: "Arcane Resilience", r: 0, c: 2, max: 3, i: "spell_arcane_arcaneresilience", fv: "cambia", d: "Ganas armadura según tu Intelecto." },
      { id: "a4", n: "Sutileza Arcana", en: "Arcane Subtlety", r: 1, c: 0, max: 2, i: "spell_holy_dispelmagic", fv: "cambia", d: "Reduce la resistencia del objetivo a tus hechizos y la amenaza de tus hechizos Arcanos." },
      { id: "a5", n: "Absorción de magia", en: "Magic Absorption", r: 1, c: 1, max: 2, i: "spell_nature_astralrecalgroup", fv: "cambia", d: "Más resistencias; si resistes un hechizo, recuperas maná." },
      { id: "a6", n: "Concentración Arcana", en: "Arcane Concentration", r: 1, c: 2, max: 5, i: "spell_shadow_manaburn", d: "Tus hechizos de daño pueden dejar gratis el siguiente." },
      { id: "a7", n: "Tromba de proyectiles", en: "Missile Barrage", r: 1, c: 3, max: 2, i: "ability_mage_missilebarrage", fv: "nuevo", d: "A veces tu siguiente Proyectiles Arcanos sale gratis y más rápido." },
      { id: "a8", n: "Geometría Arcana", en: "Arcane Geometry", r: 2, c: 0, max: 2, i: "inv_ability_mage_radiantspark", d: "Más alcance para tus hechizos Arcanos." },
      { id: "a9", n: "Impacto Arcano", en: "Arcane Impact", r: 2, c: 1, max: 3, i: "spell_nature_wispsplode", d: "Más crítico con hechizos Arcanos." },
      { id: "a10", n: "Explosión Arcana", en: "Arcane Blast", r: 2, c: 3, max: 1, i: "spell_arcane_blast", fv: "nuevo", d: "Golpe Arcano; cada lanzamiento seguido pega más y cuesta más maná, hasta 4 veces." },
      { id: "a11", n: "Blindaje Arcano", en: "Arcane Shielding", r: 3, c: 0, max: 2, i: "spell_shadow_detectlesserinvisibility", d: "Escudo de maná gasta menos maná por daño y Armadura de mago da más resistencias." },
      { id: "a12", n: "Contrahechizo mejorado", en: "Improved Counterspell", r: 3, c: 1, max: 2, i: "spell_frost_iceshock", d: "Contrahechizo también silencia 2 s." },
      { id: "a13", n: "Meditación Arcana", en: "Arcane Meditation", r: 3, c: 2, max: 3, i: "spell_shadow_siphonmana", req: "a6", fv: "cambia", d: "Parte de tu regeneración de maná sigue mientras lanzas." },
      { id: "a14", n: "Cólera Arcana", en: "Arcane Wrath", r: 3, c: 3, max: 1, i: "ability_mage_netherwindpresence", req: "a10", fv: "nuevo", d: "Descarga Arcana que suma daño según tu maná máximo." },
      { id: "a15", n: "Presencia mental", en: "Presence of Mind", r: 4, c: 1, max: 1, i: "spell_nature_enchantarmor", d: "Tu siguiente hechizo de Mago es instantáneo." },
      { id: "a16", n: "Mente Arcana", en: "Arcane Mind", r: 4, c: 2, max: 5, i: "spell_shadow_charm", fv: "cambia", d: "Más Intelecto y críticos Arcanos más fuertes." },
      { id: "a17", n: "Inestabilidad Arcana", en: "Arcane Instability", r: 5, c: 2, max: 3, i: "spell_shadow_teleport", fv: "cambia", d: "Más daño y crítico con hechizos." },
      { id: "a18", n: "Poder Arcano", en: "Arcane Power", r: 6, c: 1, max: 1, i: "spell_nature_lightning", req: "a15", fv: "cambia", d: "Un 30 % más de daño con hechizos durante 15 s, a cambio de un 30 % más de coste." }
    ]},
    { id: "fire", name: "Fuego", talents: [
      { id: "f1", n: "Incineración", en: "Incineration", r: 0, c: 1, max: 5, i: "spell_fire_flameshock", fv: "cambia", d: "Más crítico con Explosión de fuego, Lanza de hielo, Explosión Arcana y Agostar." },
      { id: "f2", n: "Acelerante", en: "Accelerant", r: 0, c: 2, max: 5, i: "spell_fire_flamebolt", fv: "cambia", d: "Bola de Fuego, Descarga de fuego helado y Cólera Arcana se lanzan más rápido." },
      { id: "f3", n: "Impacto", en: "Impact", r: 1, c: 2, max: 3, i: "spell_fire_meteorstorm", fv: "cambia", d: "Tus hechizos de Fuego pueden aturdir al objetivo." },
      { id: "f4", n: "Lanzamiento de llamas", en: "Flame Throwing", r: 1, c: 1, max: 2, i: "spell_fire_flare", d: "Más alcance para tus hechizos de Fuego." },
      { id: "f5", n: "Inflamar", en: "Ignite", r: 1, c: 0, max: 5, i: "spell_fire_incinerate", d: "Tus críticos de Fuego dejan una quemadura. En Forever cada mago tiene la suya." },
      { id: "f6", n: "Alma ardiente", en: "Burning Soul", r: 2, c: 0, max: 3, i: "spell_fire_fire", fv: "cambia", d: "Pierdes menos tiempo de lanzamiento al recibir golpes y generas menos amenaza con Fuego." },
      { id: "f7", n: "Llamarada mejorada", en: "Improved Flamestrike", r: 2, c: 1, max: 3, i: "spell_fire_selfdestruct", d: "Más crítico con Llamarada." },
      { id: "f8", n: "Piroexplosión", en: "Pyroblast", r: 2, c: 2, max: 1, i: "spell_fire_fireball02", d: "Golpe de Fuego enorme con quemadura. Lanzamiento largo: úsalo para abrir." },
      { id: "f9", n: "Explosión de fuego mejorada", en: "Improved Fire Blast", r: 2, c: 3, max: 2, i: "spell_fire_lavaspawn", fv: "cambia", d: "Explosión de fuego se reutiliza antes y llega más lejos." },
      { id: "f10", n: "Agostar mejorado", en: "Improved Scorch", r: 3, c: 0, max: 3, i: "spell_fire_soulburn", d: "Agostar puede dejar vulnerabilidad al Fuego; se acumula hasta 5 veces." },
      { id: "f11", n: "Resguardo contra el Fuego mejorado", en: "Improved Fire Ward", r: 3, c: 1, max: 2, i: "spell_fire_firearmor", d: "Resguardo contra el Fuego puede reflejar hechizos de Fuego." },
      { id: "f12", n: "Calentamiento", en: "Heating Up", r: 3, c: 2, max: 1, i: "spell_fire_firebolt", req: "f8", fv: "nuevo", d: "Tus críticos de Fuego acortan el lanzamiento de tu siguiente Piroexplosión; se acumula 3 veces." },
      { id: "f13", n: "Maestro de los elementos", en: "Master of Elements", r: 3, c: 3, max: 3, i: "spell_fire_masterofelements", d: "Tus críticos de Fuego y Escarcha te devuelven parte del maná." },
      { id: "f14", n: "Masa crítica", en: "Critical Mass", r: 4, c: 1, max: 3, i: "spell_nature_wispheal", d: "Más crítico con hechizos de Fuego." },
      { id: "f15", n: "Ola explosiva", en: "Blast Wave", r: 4, c: 2, max: 1, i: "spell_holy_excorcism_02", fv: "cambia", d: "Daño de Fuego a los enemigos cercanos y un 50 % de lentitud durante 6 s." },
      { id: "f16", n: "Poder de Fuego", en: "Fire Power", r: 5, c: 2, max: 3, i: "spell_fire_immolation", fv: "cambia", d: "Más daño de Fuego por cada efecto de Fuego tuyo en el objetivo." },
      { id: "f17", n: "Combustión", en: "Combustion", r: 6, c: 1, max: 1, i: "spell_fire_sealoffire", req: "f14", d: "Más crítico de Fuego con cada golpe hasta que encadenas 3 críticos." }
    ]},
    { id: "frost", name: "Escarcha", talents: [
      { id: "e1", n: "Guarda de Escarcha", en: "Frost Warding", r: 0, c: 0, max: 2, i: "spell_frost_frostward", d: "Mejora tus armaduras de Escarcha y hielo, Resguardo contra la Escarcha y Barrera de hielo." },
      { id: "e2", n: "Descarga de Escarcha mejorada", en: "Improved Frostbolt", r: 0, c: 1, max: 5, i: "spell_frost_frostbolt02", d: "Descarga de Escarcha se lanza más rápido." },
      { id: "e3", n: "Precisión", en: "Precision", r: 0, c: 2, max: 3, i: "spell_ice_magicdamage", d: "Más golpe con todos tus hechizos." },
      { id: "e4", n: "Esquirlas de hielo", en: "Ice Shards", r: 1, c: 0, max: 5, i: "spell_frost_iceshard", d: "Los críticos de tus hechizos de Escarcha hacen hasta un 100 % más de daño extra." },
      { id: "e5", n: "Congelación", en: "Frostbite", r: 1, c: 1, max: 3, i: "spell_frost_frostarmor", d: "Tus ralentizaciones de Escarcha pueden congelar al objetivo 5 s." },
      { id: "e6", n: "Nova de Escarcha mejorada", en: "Improved Frost Nova", r: 1, c: 2, max: 2, i: "spell_frost_freezingbreath", d: "Nova de Escarcha se reutiliza hasta 4 s antes." },
      { id: "e7", n: "Permafrost", en: "Permafrost", r: 1, c: 3, max: 3, i: "spell_frost_wisp", d: "Tus ralentizaciones duran más y frenan más." },
      { id: "e8", n: "Canalización de Escarcha", en: "Frost Channeling", r: 2, c: 0, max: 3, i: "spell_frost_stun", fv: "cambia", d: "Tus hechizos de Escarcha cuestan menos maná y generan menos amenaza." },
      { id: "e9", n: "Ventisca mejorada", en: "Improved Blizzard", r: 2, c: 1, max: 3, i: "spell_frost_icestorm", fv: "cambia", d: "Ventisca también ralentiza." },
      { id: "e10", n: "Lanza de hielo", en: "Ice Lance", r: 2, c: 2, max: 1, i: "spell_frost_frostblast", fv: "nuevo", d: "Daño de Escarcha instantáneo; el cuádruple contra enemigos congelados. Comparte reutilización con Explosión de fuego." },
      { id: "e11", n: "Alcance ártico", en: "Arctic Reach", r: 3, c: 0, max: 2, i: "spell_shadow_darkritual", d: "Más alcance para Descarga, Lanza de hielo y Ventisca, y más radio para Nova y Cono de frío." },
      { id: "e12", n: "Bloque de hielo", en: "Ice Block", r: 3, c: 1, max: 1, i: "spell_frost_frost", fv: "cambia", d: "Inmune a todo durante 10 s, pero no puedes actuar." },
      { id: "e13", n: "Hacerse añicos", en: "Shatter", r: 3, c: 3, max: 3, i: "spell_frost_frostshock", fv: "cambia", d: "Hasta un 50 % más de crítico contra enemigos congelados." },
      { id: "e14", n: "Cono de frío mejorado", en: "Improved Cone of Cold", r: 4, c: 0, max: 3, i: "spell_frost_glacier", fv: "cambia", d: "Cono de frío hace más daño." },
      { id: "e15", n: "Ola de frío", en: "Cold Snap", r: 4, c: 1, max: 1, i: "spell_frost_wizardmark", fv: "cambia", d: "Reinicia la reutilización de tus otros hechizos de Escarcha." },
      { id: "e16", n: "Dedos de Escarcha", en: "Fingers of Frost", r: 4, c: 2, max: 2, i: "ability_mage_wintersgrasp", req: "e10", fv: "nuevo", d: "Tus ralentizaciones pueden hacer que tu siguiente hechizo trate al objetivo como congelado." },
      { id: "e17", n: "Frío invernal", en: "Winter's Chill", r: 5, c: 2, max: 5, i: "spell_frost_chillingblast", fv: "cambia", d: "Descarga de Escarcha y Lanza de hielo reforzada acumulan cargas que refuerzan tu siguiente Cono de frío." },
      { id: "e18", n: "Barrera de hielo", en: "Ice Barrier", r: 6, c: 1, max: 1, i: "spell_ice_lament", req: "e15", fv: "cambia", d: "Escudo que absorbe daño y sube un 15 % tu daño de Escarcha durante 1 min." }
    ]}
  ];

  WF.trainer.mago = {
    info: {
      ai: { n: "Intelecto Arcano", en: "Arcane Intellect", i: "spell_holy_magicalsentry", p: "clave", d: "Más Intelecto para el objetivo durante 30 min." },
      fireball: { n: "Bola de Fuego", en: "Fireball", i: "spell_fire_flamebolt", p: "clave", sp: { arcano: "clave:1", escarcha: "clave:1" }, d: "Daño de Fuego con quemadura." },
      farmor: { n: "Armadura de Escarcha", en: "Frost Armor", i: "spell_frost_frostarmor02", p: "clave", d: "Más armadura y ralentiza a quien te golpea." },
      water: { n: "Conjurar agua", en: "Conjure Water", i: "inv_drink_06", p: "clave", d: "Crea agua para recuperar maná. No compres bebida." },
      frostbolt: { n: "Descarga de Escarcha", en: "Frostbolt", i: "spell_frost_frostbolt02", p: "util", sp: { arcano: "clave:20", escarcha: "clave" }, d: "Daño de Escarcha que ralentiza." },
      scroll: { n: "Comprender pergamino", en: "Comprehend Scroll", i: "inv_misc_book_08", p: "opcional", fv: true, d: "Habilidad nueva de Mago para descifrar pergaminos." },
      study: { n: "Estudio", en: "Study", i: "inv_misc_book_08", p: "opcional", fv: true, d: "Habilidad de la misión de clase nueva de nivel 6." },
      food: { n: "Conjurar comida", en: "Conjure Food", i: "inv_misc_food_10", p: "clave", d: "Crea comida para recuperar salud." },
      fblast: { n: "Explosión de fuego", en: "Fire Blast", i: "spell_fire_fireball", p: "clave", d: "Daño de Fuego instantáneo. Remate." },
      missiles: { n: "Proyectiles Arcanos", en: "Arcane Missiles", i: "spell_nature_starfall", p: "clave", sp: { fuego: "clave:43", escarcha: "util" }, d: "Canalización de proyectiles Arcanos." },
      poly: { n: "Polimorfia", en: "Polymorph", i: "spell_nature_polymorph", p: "clave", d: "Convierte a un enemigo en oveja; el daño lo despierta." },
      nova: { n: "Nova de Escarcha", en: "Frost Nova", i: "spell_frost_frostnova", p: "clave", d: "Congela en el sitio a los enemigos cercanos." },
      dampen: { n: "Amortiguar magia", en: "Dampen Magic", i: "spell_nature_abolishmagic", p: "opcional", d: "El objetivo recibe menos daño y menos curación de hechizos." },
      slowfall: { n: "Caída lenta", en: "Slow Fall", i: "spell_magic_featherfall", p: "opcional", d: "Caes despacio." },
      aexp: { n: "Deflagración Arcana", en: "Arcane Explosion", i: "spell_nature_wispsplode", p: "util", d: "Daño Arcano alrededor tuyo." },
      flamestrike: { n: "Llamarada", en: "Flamestrike", i: "spell_fire_selfdestruct", p: "opcional", d: "Daño de Fuego en un área." },
      decurse: { n: "Deshacer maldición inferior", en: "Remove Lesser Curse", i: "spell_nature_removecurse", p: "util", d: "Quita una maldición." },
      amplify: { n: "Amplificar magia", en: "Amplify Magic", i: "spell_holy_flashheal", p: "opcional", d: "El objetivo recibe más daño y más curación de hechizos." },
      blink: { n: "Traslación", en: "Blink", i: "spell_arcane_blink", p: "clave", d: "Te teletransportas unos metros hacia delante y te liberas de aturdimientos." },
      blizzard: { n: "Ventisca", en: "Blizzard", i: "spell_frost_icestorm", p: "util", sp: { escarcha: "clave" }, d: "Daño de Escarcha en un área durante 8 s." },
      evocation: { n: "Evocación", en: "Evocation", i: "spell_nature_purge", p: "clave", d: "Recuperas maná muy rápido durante 8 s." },
      tpif: { n: "Teletransportación: Forjaz", en: "Teleport: Ironforge", i: "spell_arcane_teleportironforge", p: "util", d: "Te lleva a Forjaz." },
      tporg: { n: "Teletransportación: Orgrimmar", en: "Teleport: Orgrimmar", i: "spell_arcane_teleportorgrimmar", p: "util", d: "Te lleva a Orgrimmar." },
      tpsw: { n: "Teletransportación: Ventormenta", en: "Teleport: Stormwind", i: "spell_arcane_teleportstormwind", p: "util", d: "Te lleva a Ventormenta." },
      tpuc: { n: "Teletransportación: Entrañas", en: "Teleport: Undercity", i: "spell_arcane_teleportundercity", p: "util", d: "Te lleva a Entrañas." },
      ablast: { n: "Explosión Arcana", en: "Arcane Blast", i: "spell_arcane_blast", p: "clave", tal: "Explosión Arcana" },
      fward: { n: "Resguardo contra el Fuego", en: "Fire Ward", i: "spell_fire_firearmor", p: "opcional", d: "Absorbe daño de Fuego." },
      mshield: { n: "Escudo de maná", en: "Mana Shield", i: "spell_shadow_detectlesserinvisibility", p: "util", d: "El daño que recibes gasta maná en vez de salud." },
      pyro: { n: "Piroexplosión", en: "Pyroblast", i: "spell_fire_fireball02", p: "clave", tal: "Piroexplosión" },
      frward: { n: "Resguardo contra la Escarcha", en: "Frost Ward", i: "spell_frost_frostward", p: "opcional", d: "Absorbe daño de Escarcha." },
      scorch: { n: "Agostar", en: "Scorch", i: "spell_fire_soulburn", p: "util", sp: { fuego: "clave" }, d: "Daño de Fuego rápido." },
      counter: { n: "Contrahechizo", en: "Counterspell", i: "spell_frost_iceshock", p: "clave", d: "Interrumpe un hechizo y bloquea esa escuela unos segundos." },
      iceblock: { n: "Bloque de hielo", en: "Ice Block", i: "spell_frost_frost", p: "clave", tal: "Bloque de hielo" },
      awrath: { n: "Cólera Arcana", en: "Arcane Wrath", i: "ability_mage_netherwindpresence", p: "clave", tal: "Cólera Arcana" },
      coc: { n: "Cono de frío", en: "Cone of Cold", i: "spell_frost_glacier", p: "util", sp: { escarcha: "clave" }, d: "Daño de Escarcha en cono que ralentiza un 40 % durante 6 s." },
      agate: { n: "Conjurar ágata de maná", en: "Conjure Mana Agate", i: "inv_misc_gem_emerald_01", p: "clave", d: "Gema que te devuelve maná en combate." },
      icelance: { n: "Lanza de hielo", en: "Ice Lance", i: "spell_frost_frostblast", p: "clave", tal: "Lanza de hielo" },
      coldsnap: { n: "Ola de frío", en: "Cold Snap", i: "spell_frost_wizardmark", p: "util", tal: "Ola de frío" },
      icearmor: { n: "Armadura de hielo", en: "Ice Armor", i: "spell_frost_frostarmor02", p: "clave", d: "Más armadura y resistencia a la Escarcha; ralentiza a quien te golpea." },
      tpdarn: { n: "Teletransportación: Darnassus", en: "Teleport: Darnassus", i: "spell_arcane_teleportdarnassus", p: "opcional", d: "Te lleva a Darnassus." },
      tptb: { n: "Teletransportación: Cima del Trueno", en: "Teleport: Thunder Bluff", i: "spell_arcane_teleportthunderbluff", p: "opcional", d: "Te lleva a Cima del Trueno." },
      bwave: { n: "Ola explosiva", en: "Blast Wave", i: "spell_holy_excorcism_02", p: "clave", tal: "Ola explosiva" },
      pom: { n: "Presencia mental", en: "Presence of Mind", i: "spell_nature_enchantarmor", p: "util", tal: "Presencia mental" },
      magearmor: { n: "Armadura de mago", en: "Mage Armor", i: "spell_magearmor", p: "util", sp: { arcano: "clave" }, d: "Más resistencias y un 50 % de tu regeneración sigue mientras lanzas." },
      jade: { n: "Conjurar jade de maná", en: "Conjure Mana Jade", i: "inv_misc_gem_emerald_02", p: "clave", d: "Gema de maná de nivel 38." },
      barrier: { n: "Barrera de hielo", en: "Ice Barrier", i: "spell_ice_lament", p: "clave", tal: "Barrera de hielo" },
      ptif: { n: "Portal: Forjaz", en: "Portal: Ironforge", i: "spell_arcane_portalironforge", p: "opcional", d: "Abre un portal a Forjaz para tu grupo." },
      ptorg: { n: "Portal: Orgrimmar", en: "Portal: Orgrimmar", i: "spell_arcane_portalorgrimmar", p: "opcional", d: "Abre un portal a Orgrimmar para tu grupo." },
      ptsw: { n: "Portal: Ventormenta", en: "Portal: Stormwind", i: "spell_arcane_portalstormwind", p: "opcional", d: "Abre un portal a Ventormenta para tu grupo." },
      ptuc: { n: "Portal: Entrañas", en: "Portal: Undercity", i: "spell_arcane_portalundercity", p: "opcional", d: "Abre un portal a Entrañas para tu grupo." },
      ap: { n: "Poder Arcano", en: "Arcane Power", i: "spell_nature_lightning", p: "clave", tal: "Poder Arcano" },
      combustion: { n: "Combustión", en: "Combustion", i: "spell_fire_sealoffire", p: "clave", tal: "Combustión" },
      ffb: { n: "Descarga de fuego helado", en: "Frostfire Bolt", i: "ability_mage_frostfirebolt", p: "clave", sp: { arcano: "util" }, fv: true, d: "Daño de Fuego y Escarcha a la vez: le sirven los talentos de los dos árboles." },
      citrine: { n: "Conjurar citrino de maná", en: "Conjure Mana Citrine", i: "inv_misc_gem_opal_01", p: "clave", d: "Gema de maná de nivel 48." },
      ptdarn: { n: "Portal: Darnassus", en: "Portal: Darnassus", i: "spell_arcane_portaldarnassus", p: "opcional", d: "Abre un portal a Darnassus para tu grupo." },
      pttb: { n: "Portal: Cima del Trueno", en: "Portal: Thunder Bluff", i: "spell_arcane_portalthunderbluff", p: "opcional", d: "Abre un portal a Cima del Trueno para tu grupo." },
      tpdal: { n: "Teletransportación: Dalaran", en: "Teleport: Dalaran", i: "spell_arcane_teleporthalloftheguardian", p: "opcional", fv: true, d: "Te lleva a Dalaran. Nuevo en Forever." },
      brilliance: { n: "Luminosidad Arcana", en: "Arcane Brilliance", i: "spell_holy_arcaneintellect", p: "opcional", d: "Intelecto Arcano para todo el grupo. Libro." },
      ruby: { n: "Conjurar rubí de maná", en: "Conjure Mana Ruby", i: "inv_misc_gem_ruby_01", p: "clave", d: "Gema de maná de nivel 58." }
    },
    train: [
      [1, "ai", 1, "10c"], [1, "fireball", 1, ""], [1, "farmor", 1, ""],
      [4, "water", 1, "1s"], [4, "frostbolt", 1, "1s"],
      [6, "scroll", 1, "1s"], [6, "food", 1, "1s"], [6, "fblast", 1, "1s"], [6, "fireball", 2, "1s"], [6, "study", 1, "", "m"],
      [8, "missiles", 1, "2s"], [8, "frostbolt", 2, "2s"], [8, "poly", 1, "2s"],
      [10, "water", 2, "3s"], [10, "farmor", 2, "3s"], [10, "nova", 1, "3s"],
      [12, "food", 2, "6s"], [12, "fireball", 3, "6s"], [12, "dampen", 1, "6s"], [12, "slowfall", 1, "6s"],
      [14, "aexp", 1, "9s"], [14, "ai", 2, "9s"], [14, "frostbolt", 3, "9s"], [14, "fblast", 2, "9s"],
      [16, "flamestrike", 1, "17s"], [16, "missiles", 2, "17s"],
      [18, "decurse", 1, "18s"], [18, "amplify", 1, "18s"], [18, "fireball", 4, "18s"],
      [20, "blink", 1, "21s"], [20, "blizzard", 1, "21s"], [20, "water", 3, "21s"], [20, "evocation", 1, "21s"], [20, "farmor", 3, "21s"], [20, "frostbolt", 4, "21s"],
      [20, "icelance", 1, "", "t"], [20, "poly", 2, "21s"], [20, "tpif", 1, "", "a"], [20, "tporg", 1, "", "h"], [20, "tpsw", 1, "", "a"], [20, "tpuc", 1, "", "h"],
      [20, "ablast", 1, "", "t"], [20, "fward", 1, "21s"], [20, "mshield", 1, "21s"], [20, "pyro", 1, "", "t"],
      [22, "aexp", 2, "33s"], [22, "food", 3, "33s"], [22, "frward", 1, "33s"], [22, "scorch", 1, "33s"], [22, "fblast", 3, "33s"],
      [24, "missiles", 3, "43s"], [24, "counter", 1, "43s"], [24, "flamestrike", 2, "43s"], [24, "dampen", 2, "43s"], [24, "fireball", 5, "43s"], [24, "pyro", 2, "43s", "t"],
      [25, "iceblock", 1, "", "t"], [25, "awrath", 1, "", "t"],
      [26, "coc", 1, "48s"], [26, "nova", 2, "48s"], [26, "frostbolt", 5, "48s"],
      [28, "ai", 3, "55s"], [28, "blizzard", 2, "55s"], [28, "agate", 1, "55s"], [28, "icelance", 2, "55s", "t"], [28, "mshield", 2, "55s"], [28, "scorch", 2, "55s"],
      [30, "aexp", 3, "62s"], [30, "coldsnap", 1, "", "t"], [30, "water", 4, "62s"], [30, "icearmor", 1, "62s"], [30, "tpdarn", 1, "", "a"], [30, "tptb", 1, "", "h"],
      [30, "bwave", 1, "", "t"], [30, "pom", 1, "", "t"], [30, "amplify", 2, "62s"], [30, "ablast", 2, "62s", "t"], [30, "fblast", 4, "62s"], [30, "fward", 2, "62s"],
      [30, "fireball", 6, "62s"], [30, "pyro", 3, "62s", "t"],
      [32, "food", 4, "80s"], [32, "flamestrike", 3, "80s"], [32, "frostbolt", 6, "80s"], [32, "missiles", 4, "80s"], [32, "frward", 2, "80s"],
      [34, "coc", 2, "90s"], [34, "icelance", 3, "90s", "t"], [34, "magearmor", 1, "90s"], [34, "scorch", 3, "90s"],
      [36, "blizzard", 3, "1g10s"], [36, "awrath", 2, "1g10s", "t"], [36, "bwave", 2, "1g10s", "t"], [36, "dampen", 3, "1g10s"], [36, "fireball", 7, "1g10s"],
      [36, "mshield", 3, "1g10s"], [36, "pyro", 4, "1g10s", "t"],
      [38, "aexp", 4, "1g20s"], [38, "jade", 1, "1g20s"], [38, "frostbolt", 7, "1g20s"], [38, "fblast", 5, "1g20s"],
      [40, "water", 5, "1g30s"], [40, "nova", 3, "1g30s"], [40, "barrier", 1, "", "t"], [40, "poly", 3, "1g30s"], [40, "ptif", 1, "", "a"], [40, "ptorg", 1, "", "h"],
      [40, "ptsw", 1, "", "a"], [40, "ptuc", 1, "", "h"], [40, "ap", 1, "", "t"], [40, "combustion", 1, "", "t"], [40, "ffb", 1, "1g30s"], [40, "ablast", 3, "1g30s", "t"],
      [40, "missiles", 5, "1g30s"], [40, "fward", 3, "1g30s"], [40, "flamestrike", 4, "1g30s"], [40, "icearmor", 2, "1g30s"], [40, "scorch", 4, "1g30s"],
      [42, "ai", 4, "1g40s"], [42, "coc", 3, "1g40s"], [42, "food", 5, "1g40s"], [42, "icelance", 4, "1g40s", "t"], [42, "amplify", 3, "1g40s"], [42, "fireball", 8, "1g40s"],
      [42, "frward", 3, "1g40s"], [42, "pyro", 5, "1g40s", "t"],
      [44, "blizzard", 4, "1g50s"], [44, "frostbolt", 8, "1g50s"], [44, "bwave", 3, "1g50s", "t"], [44, "mshield", 4, "1g50s"],
      [46, "aexp", 5, "2g"], [46, "barrier", 2, "2g", "t"], [46, "magearmor", 2, "2g10s"], [46, "fblast", 6, "2g"], [46, "scorch", 5, "2g"],
      [48, "citrine", 1, "2g10s"], [48, "flamestrike", 5, "2g10s"], [48, "icelance", 5, "2g10s", "t"], [48, "missiles", 6, "2g10s"], [48, "awrath", 3, "2g20s", "t"],
      [48, "dampen", 4, "2g10s"], [48, "fireball", 9, "2g10s"], [48, "pyro", 6, "2g10s", "t"],
      [50, "coc", 4, "2g30s"], [50, "water", 6, "2g30s"], [50, "frostbolt", 9, "2g30s"], [50, "ptdarn", 1, "", "a"], [50, "pttb", 1, "", "h"], [50, "tpdal", 1, "", "a"],
      [50, "ablast", 4, "2g30s", "t"], [50, "fward", 4, "2g30s"], [50, "ffb", 2, "2g30s"], [50, "icearmor", 3, "2g30s"],
      [52, "blizzard", 5, "2g40s"], [52, "food", 6, "2g40s"], [52, "barrier", 3, "2g40s", "t"], [52, "bwave", 4, "2g40s", "t"], [52, "frward", 4, "2g40s"],
      [52, "mshield", 5, "2g40s"], [52, "scorch", 6, "2g40s"],
      [54, "aexp", 6, "2g60s"], [54, "nova", 4, "2g60s"], [54, "amplify", 4, "2g60s"], [54, "fblast", 7, "2g60s"], [54, "fireball", 10, "2g60s"], [54, "pyro", 7, "2g60s", "t"],
      [56, "brilliance", 1, "", "l"], [56, "ai", 5, "2g80s"], [56, "missiles", 7, "2g80s"], [56, "missiles", 8, "", "l"], [56, "flamestrike", 6, "2g80s"],
      [56, "frostbolt", 10, "2g80s"], [56, "icelance", 6, "2g80s", "t"],
      [58, "coc", 5, "2g90s"], [58, "ruby", 1, "2g90s"], [58, "barrier", 4, "2g90s", "t"], [58, "magearmor", 3, "2g90s"], [58, "scorch", 7, "2g90s"],
      [60, "ablast", 5, "3g", "t"], [60, "blizzard", 6, "3g"], [60, "food", 7, "", "l"], [60, "water", 7, "", "m"], [60, "frostbolt", 11, "", "l"], [60, "poly", 4, "3g"],
      [60, "awrath", 4, "3g", "t"], [60, "bwave", 5, "3g", "t"], [60, "dampen", 5, "3g"], [60, "fward", 5, "3g"], [60, "fireball", 11, "3g"], [60, "fireball", 12, "", "l"],
      [60, "frward", 5, "", "l"], [60, "ffb", 3, "3g"], [60, "icearmor", 4, "3g"], [60, "mshield", 6, "3g"], [60, "pyro", 8, "3g", "t"]
    ]
  };
})();
