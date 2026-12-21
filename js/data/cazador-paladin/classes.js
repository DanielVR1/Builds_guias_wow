/*
 * Datos de clase: Cazador y Paladín en WoW: Forever. Las otras siete clases están en js/data/clases/
 * Niveles de entrenamiento: base Classic. Los cambios de Forever vienen de las notas
 * de Blizzard recogidas por Warcraft Tavern (septiembre y diciembre de 2026).
 * Repartos (revisados el 19 de diciembre de 2026 con Icy Veins, Wowhead, Forever Hispano, ConquestCapped y WoW Forever Tools):
 *   - Cazador, Bestias (31/16/4), Wowhead, 17 de diciembre.
 *   - Cazador, Puntería (19/32/0), Icy Veins, 16 de noviembre.
 *   - Cazador, Supervivencia (7/10/34), Icy Veins, 20 de noviembre.
 *   - Paladín, Sagrado (34/5/12), Wowhead, 6 de diciembre.
 *   - Paladín, Protección (0/35/16), Icy Veins, 16 de noviembre.
 *   - Paladín, Reprensión (12/8/31), Wowhead, 13 de diciembre.
 * prio: "clave" (no lo saltes), "util" (entrénalo si te sobra dinero), "opcional".
 */
window.WF = window.WF || {};

WF.classes = {
  cazador: {
    name: "Cazador",
    races: ["humano", "enano", "elfo", "sky_a", "orco", "trol", "tauren", "sky_h"],
    defaultChar: { faction: "horda", race: "trol" },
    defaultSpec: "bm",
    talentSource: "Árboles de Forever (cliente 1.60.1, diciembre de 2026), contrastados con la calculadora de Wowhead: filas, columnas, rangos y requisitos coinciden.",
    changes: [
      { t: "Disparo Arcano −30 %", d: "Ajuste de diciembre: el daño de todos los rangos baja un 30 %. Úsalo para rematar, no como base." },
      { t: "Marca del cazador", d: "Da 90 de poder de ataque a distancia en su rango máximo (antes 143)." },
      { t: "Invocar halcón", d: "Talento nuevo de Dominio de bestias (fila 4, desde nivel 25). Su daño bajó un 25 % en diciembre." },
      { t: "Trampas en combate", d: "Puedes colocar trampas en combate: congelante y de escarcha para controlar, inmolación y explosiva para dañar." },
      { t: "Zona muerta", d: "Entre el cuerpo a cuerpo y 8 metros no puedes disparar: aléjate con Cortar alas o Desconexión." },
      { t: "Mascotas", d: "Escalan con el 10 % de tu poder de ataque y el 100 % de tu crítico. Cada familia tiene una habilidad propia." },
      { t: "Descarga", d: "Ahora tiene 30 s de reutilización." },
      { t: "Lobo solitario", d: "Talento nuevo de Puntería: +15 % de daño sin mascota (antes 20 %)." },
      { t: "Árboles nuevos", d: "Forever reordena los tres árboles: Aspectos letales, Afinar la puntería, Filo de depredador o Golpes lacerantes son talentos nuevos o renovados." }
    ],
    petSkills: [
      ["Gruñido", [1, 10, 20, 30, 40, 50, 60]],
      ["Gran aguante", [10, 12, 18, 24, 30, 36, 42, 48, 54, 60]],
      ["Armadura natural", [10, 12, 18, 24, 30, 36, 42, 48, 54, 60]],
      ["Resistencia arcana", [20, 30, 40, 50]],
      ["Resistencia al Fuego", [20, 30, 40, 50]],
      ["Resistencia a la Escarcha", [20, 30, 40, 50]],
      ["Resistencia a la Naturaleza", [20, 30, 40, 50]],
      ["Resistencia a las Sombras", [20, 30, 40, 50]]
    ],
    faq: [
      { q: "¿Qué rama uso para subir de nivel con el Cazador?", a: "Dominio de bestias. La mascota y los halcones hacen gran parte del daño y la mascota aguanta los golpes. A partir de 41, los puntos van a Puntería." },
      { q: "¿A qué nivel consigo Invocar halcón?", a: "Es un talento de la cuarta fila de Dominio de bestias: necesitas 15 puntos en el árbol, así que lo más pronto es a nivel 25." },
      { q: "¿Cuándo consigo mi primera mascota?", a: "A nivel 10, con la misión de clase que te da Domesticar bestia." },
      { q: "¿Cuántos puntos de talento tengo a nivel 60?", a: "51: el primero llega a nivel 10 y luego uno por nivel. Cada fila pide 5 puntos más en ese árbol." },
      { q: "¿Qué cambia en Forever para el Cazador?", a: "Puedes poner trampas en combate, las mascotas escalan con tu poder de ataque y tu crítico, y en diciembre bajaron Disparo Arcano, Marca del cazador e Invocar halcón." }
    ],
    spells: {
      1: [["Golpe de raptor", "clave"], ["Disparo automático", "clave"]],
      4: [["Aspecto del mono", "clave"], ["Picadura de serpiente", "clave"]],
      6: [["Marca del cazador", "clave"], ["Disparo Arcano", "util"], ["Rastrear bestias", "util"]],
      8: [["Disparo conmocionador", "clave"], ["Golpe de raptor (rango 2)", "util"]],
      10: [["Aspecto del halcón", "clave"], ["Domesticar bestia (misión)", "clave"], ["Picadura de serpiente (rango 2)", "clave"], ["Rastrear humanoides", "opcional"]],
      12: [["Aliviar mascota", "clave"], ["Cortar alas", "clave"], ["Disparo distractor", "opcional"], ["Disparo Arcano (rango 2)", "util"]],
      14: [["Ahuyentar bestia", "util"], ["Ojo de águila", "opcional"], ["Ojos de la bestia", "opcional"]],
      16: [["Trampa de inmolación", "clave"], ["Mordedura de mangosta", "util"], ["Golpe de raptor (rango 3)", "util"]],
      18: [["Disparo múltiple", "clave"], ["Picadura de serpiente (rango 3)", "clave"], ["Rastrear no-muertos", "opcional"]],
      20: [["Aspecto del guepardo", "clave"], ["Trampa congelante", "clave"], ["Desconexión", "util"], ["Disparo Arcano (rango 3)", "util"]],
      22: [["Marca del cazador (rango 2)", "clave"], ["Picadura de escórpido", "opcional"]],
      24: [["Saber de bestias", "opcional"], ["Rastrear ocultos", "opcional"]],
      26: [["Fuego rápido", "clave"], ["Picadura de serpiente (rango 4)", "clave"], ["Rastrear elementales", "opcional"]],
      28: [["Trampa de escarcha", "util"], ["Aliviar mascota (rango 3)", "clave"]],
      30: [["Fingir muerte", "clave"], ["Aspecto de la manada", "util"], ["Disparo múltiple (rango 2)", "clave"]],
      32: [["Bengala", "opcional"], ["Rastrear demonios", "opcional"]],
      34: [["Trampa explosiva", "util"], ["Picadura de serpiente (rango 5)", "clave"], ["Rastrear gigantes", "opcional"]],
      36: [["Picadura de víbora", "util"], ["Disparo Arcano (rango 5)", "util"]],
      38: [["Disparo conmocionador (rango 2)", "util"], ["Aliviar mascota (rango 4)", "clave"]],
      40: [["Descarga", "util"], ["Malla", "clave"], ["Aspecto del halcón (rango 5)", "clave"]],
      42: [["Picadura de serpiente (rango 6)", "clave"], ["Marca del cazador (rango 3)", "clave"]],
      44: [["Disparo Arcano (rango 6)", "util"], ["Golpe de raptor (rango 6)", "util"]],
      46: [["Aspecto de lo salvaje", "util"], ["Aliviar mascota (rango 5)", "clave"]],
      48: [["Trampa de inmolación (rango 4)", "util"], ["Mordedura de mangosta (rango 3)", "util"]],
      50: [["Picadura de serpiente (rango 7)", "clave"], ["Rastrear dragonantes", "opcional"]],
      52: [["Disparo múltiple (rango 4)", "clave"], ["Picadura de víbora (rango 2)", "util"]],
      54: [["Aliviar mascota (rango 6)", "clave"], ["Trampa explosiva (rango 2)", "util"]],
      56: [["Aspecto del halcón (rango 7)", "clave"], ["Fuego rápido (rango 2)", "clave"]],
      58: [["Picadura de serpiente (rango 8)", "clave"], ["Marca del cazador (rango 4)", "clave"]],
      60: [["Disparo tranquilizante (libro)", "clave"], ["Disparo Arcano (rango 8)", "util"]]
    },
    milestones: [
      { lvl: 10, t: "Tu primera mascota", d: "Completa la misión de clase para aprender Domesticar bestia. Doma una bestia de tu nivel con la habilidad de familia que te interese (lobo: Aullido furioso; jabalí: Carga; gato: Acechar)." },
      { lvl: 20, t: "Aspecto del guepardo", d: "+30 % de velocidad fuera de combate hasta la montura. Desactívalo antes de entrar en combate: te aturde al recibir un golpe." },
      { lvl: 20, t: "Armas de asta", d: "Ya puedes usar armas de asta: una buena arma de asta es un gran palo de estadísticas para Golpe de raptor." },
      { lvl: 30, t: "Fingir muerte", d: "Tu botón de escape. Úsalo para soltar la amenaza en grupo o para salir de un mal tirón." },
      { lvl: 40, t: "Malla y montura", d: "Entrena Malla en tu instructor. La montura llega a 40 en Classic; en Forever está por confirmar." },
      { lvl: 60, t: "Equipo previo a banda", d: "Set de mazmorra Rastrero, piezas de demosaurio y la cadena de Rhok'delar si haces bandas." }
    ],
    gear: [
      { from: 1, to: 10, items: [
        { n: "Arco o arma de fuego del vendedor", q: "c", s: "A distancia", src: "Vendedor de armas de tu ciudad", note: "Cámbialo en cuanto veas uno verde." },
        { n: "Piezas verdes «del Mono»", s: "Cualquiera", src: "Subasta o botín", note: "Agilidad y Aguante: el sufijo ideal del Cazador." }
      ]},
      { from: 10, to: 20, items: [
        { n: "Set Defias Ennegrecido", q: "u", en: "Blackened Defias", s: "Cuero", src: "Minas de la Muerte", note: "Cuero con Agilidad; varias piezas caen en la misma mazmorra." },
        { n: "Trabuco mortal", q: "u", en: "Deadly Blunderbuss", s: "A distancia", src: "Ingeniería (aprox. nivel 21)", note: "Si tienes Ingeniería, fabrícalo; si no, búscalo en la subasta." },
        { n: "Verdes «del Mono» y «del Halcón»", s: "Cualquiera", src: "Subasta", note: "Prioriza el arma a distancia: es la mayor parte de tu daño." }
      ]},
      { from: 20, to: 30, items: [
        { n: "Arco o rifle con Agilidad", specs: ["mm"], s: "A distancia", src: "Subasta o mazmorras del tramo", note: "Para Puntería, el arma a distancia lo es todo: cámbiala en cuanto mejore." },
        { n: "Rifle de vista lunar", q: "u", en: "Moonsight Rifle", s: "A distancia", src: "Ingeniería (aprox. nivel 29)", note: "Una de las mejores armas a distancia del tramo." },
        { n: "Recompensas de Castillo de Colmillo Oscuro", q: "r", s: "Varias", src: "Castillo de Colmillo Oscuro", note: "Revisa las misiones de la mazmorra: dan equipo azul." }
      ]},
      { from: 30, to: 40, items: [
        { n: "Arma de asta «del Tigre» o «del Mono»", specs: ["sv"], s: "Dos manos", src: "Subasta o Monasterio Escarlata", note: "Tu arma cuerpo a cuerpo: Golpe de raptor y Mordedura de mangosta escalan con ella." },
        { n: "Devastador", specs: ["bm", "sv"], q: "r", en: "Ravager", s: "Dos manos", src: "Monasterio Escarlata: Armería (Herod)", note: "Palo de estadísticas para Golpe de raptor y Mordedura de mangosta." },
        { n: "Cuero pesado de peletería", s: "Cuero", src: "Peletería o subasta", note: "Panteras y raptores de Tuercespina dan el cuero." }
      ]},
      { from: 40, to: 50, items: [
        { n: "Lanzallamas de Galgann", q: "r", en: "Galgann's Fireblaster", s: "A distancia", src: "Uldaman (Galgann Flamartillo)", note: "Arma de fuego para el tramo 40–50." },
        { n: "Malla «del Mono»", s: "Malla", src: "Subasta y mazmorras", note: "Desde 40 llevas malla: cambia las piezas de cuero por malla con Agilidad." },
        { n: "Anillo Piedra Negra", q: "r", en: "Blackstone Ring", s: "Anillo", src: "Maraudon (Princesa Theradras)", note: "Poder de ataque, golpe y Aguante." }
      ]},
      { from: 50, to: 60, items: [
        { n: "Polainas y guanteletes de demosaurio", q: "u", en: "Devilsaur set", s: "Cuero", src: "Peletería con cuero de Un'Goro", note: "Se siguen usando a nivel 60 por el golpe." },
        { n: "Set Rastrero", q: "r", en: "Beaststalker", s: "Set de mazmorra", src: "Roca Negra, Scholomance, Stratholme", note: "Tu set de mazmorra." },
        { n: "Mano de la justicia", q: "r", en: "Hand of Justice", s: "Abalorio", src: "Profundidades de Roca Negra", note: "Ataque adicional: mejor abalorio previo a banda." },
        { n: "Amplitud de Puño Negro", q: "r", en: "Blackhand's Breadth", s: "Abalorio", src: "Cumbre de Roca Negra superior (Drakkisath)", note: "Crítico." }
      ]}
    ],
    specs: {
      bm: {
        name: "Bestias", tree: 0, summary: "Mascota y halcones: la más rápida para subir",
        intro: "Dominio de bestias hasta Ira de bestias a nivel 40: Aspectos letales y Fuego enfocado primero, Invocar halcón a 25 y la mascota hace buena parte del daño. Después, Puntería para crítico, Afinar la puntería y Aura de disparo certero, y los últimos puntos a Rastreo mejorado. Mueve el nivel para ver cómo queda el árbol en cada momento.",
        source: { n: "Wowhead", d: "17 de diciembre de 2026" },
        keys: ["Aspectos letales", "Invocar halcón", "Intimidación", "Ira de bestias"],
        talents: [
          [10, 14, "Aspectos letales", "5/5", "Dominio de bestias"],
          [15, 16, "Fuego enfocado", "2/2", "Dominio de bestias"],
          [17, 19, "Entrenamiento en aguante", "3/5", "Dominio de bestias"],
          [20, 20, "Rapidez de bestias", "1/1", "Dominio de bestias"],
          [21, 24, "Furia desatada", "4/5", "Dominio de bestias"],
          [25, 25, "Invocar halcón", "1/1", "Dominio de bestias"],
          [26, 26, "Furia desatada", "5/5", "Dominio de bestias"],
          [27, 29, "Ferocidad", "3/5", "Dominio de bestias"],
          [30, 30, "Intimidación", "1/1", "Dominio de bestias"],
          [31, 32, "Disciplina de bestias", "2/2", "Dominio de bestias"],
          [33, 34, "Ferocidad", "5/5", "Dominio de bestias"],
          [35, 39, "Frenesí", "5/5", "Dominio de bestias"],
          [40, 40, "Ira de bestias", "1/1", "Dominio de bestias"],
          [41, 45, "Ataques letales", "5/5", "Puntería"],
          [46, 50, "Afinar la puntería", "5/5", "Puntería"],
          [51, 53, "Picaduras mejoradas", "3/3", "Puntería"],
          [54, 55, "Matanza rápida", "2/2", "Puntería"],
          [56, 56, "Aura de disparo certero", "1/1", "Puntería"],
          [57, 60, "Rastreo mejorado", "4/5", "Supervivencia"]
        ],
        keyTalents: [
          { tree: "Dominio de bestias", t: "Aspectos letales", d: "El mejor primer talento: con Aspecto del halcón tus disparos se aceleran a menudo." },
          { tree: "Dominio de bestias", t: "Fuego enfocado", d: "Talento nuevo: tú y tu mascota hacéis más daño mientras esté fuera." },
          { tree: "Dominio de bestias", t: "Invocar halcón", d: "Tu habilidad de daño más importante desde 25. Comparte reutilización con Disparo Arcano." },
          { tree: "Dominio de bestias", t: "Furia desatada, Ferocidad y Frenesí", d: "Daño, crítico y velocidad para la mascota y los halcones." },
          { tree: "Dominio de bestias", t: "Ira de bestias", d: "Tu enfriamiento grande desde 40: para élites, jefes y tirones malos." },
          { tree: "Puntería", t: "Ataques letales, Afinar la puntería y Aura de disparo certero", d: "Crítico para ti y tu mascota, y tu Intelecto se convierte en poder de ataque." }
        ],
        flexTalents: [
          { t: "Encontrar camino 2/2", when: "Para viajar más rápido con Aspecto del guepardo antes de tener montura." },
          { t: "Revivir mascota mejorado en vez de Entrenamiento en aguante", when: "Si tu mascota muere a menudo y tienes que revivirla en combate." },
          { t: "Aluvión en vez de Rastreo mejorado", when: "En mazmorras, si usas mucho Disparo múltiple." },
          { t: "Vínculo de espíritu", when: "Si paras mucho a recuperar vida entre combates." }
        ],
        stats: [
          { stat: "Agilidad", note: "Poder de ataque a distancia y crítico; tu mascota hereda tu crítico." },
          { stat: "Poder de ataque a distancia", note: "Daño de tus disparos y del halcón; tu mascota hereda el 10 %." },
          { stat: "Intelecto", note: "Con Afinar la puntería se suma a tu poder de ataque, además de darte maná." },
          { stat: "Golpe", note: "Tope de unos 9 % contra jefes a nivel 60." },
          { stat: "Aguante", note: "Para sobrevivir cuando la mascota pierde la amenaza." }
        ],
        route: [
          { from: 1, to: 9, text: "Hasta 10 vas sin mascota: Disparo Arcano de apertura y Golpe de raptor cuando te alcancen." },
          { from: 10, to: 19, text: "Doma una mascota con habilidad de daño (gato o raptor) y deja que tome la amenaza antes de disparar." },
          { from: 20, to: 39, text: "Desde 25, Invocar halcón en cada reutilización. Puedes tirar de dos enemigos: la mascota aguanta uno y la trampa congelante el otro." },
          { from: 40, to: 60, text: "Con Ira de bestias puedes matar élites solo: aprovecha las misiones de élite que otros se saltan." }
        ],
        tips: [
          { from: 1, to: 9, list: ["Sin mascota hasta 10: abre con Disparo Arcano y remata con Golpe de raptor.", "Compra munición de sobra cada vez que pases por un pueblo."] },
          { from: 10, to: 19, list: ["Deja que la mascota tome la amenaza: espera un par de golpes antes de disparar.", "Alimenta a la mascota para que siga contenta: hace más daño."] },
          { from: 20, to: 39, list: ["Aspecto del halcón en combate, guepardo para viajar.", "Invocar halcón y Disparo Arcano comparten reutilización: prioriza el halcón.", "Intimidación cuando la mascota pierde la amenaza."] },
          { from: 40, to: 60, list: ["Cambia todo el cuero por malla con Agilidad.", "Ira de bestias para matar élites solo.", "Con Afinar la puntería, el Intelecto también sube tu daño."] }
        ]
      },
      mm: {
        name: "Puntería", tree: 1, summary: "Crítico y daño a distancia",
        intro: "Puntería hasta Disparo de francotirador a nivel 40: Ataques letales, Afinar la puntería, Aura de disparo certero a 25 y críticos más fuertes. Después, Dominio de bestias para Aspectos letales, Fuego enfocado e Invocar halcón a 57. Es más lenta que Bestias mientras subes, pero rinde bien en grupo. Mueve el nivel para ver cómo queda el árbol en cada momento.",
        source: { n: "Icy Veins", d: "16 de noviembre de 2026" },
        keys: ["Ataques letales", "Afinar la puntería", "Disparos mortales", "Disparo de francotirador"],
        talents: [
          [10, 14, "Ataques letales", "5/5", "Puntería"],
          [15, 19, "Afinar la puntería", "5/5", "Puntería"],
          [20, 21, "Matanza rápida", "2/2", "Puntería"],
          [22, 24, "Picaduras mejoradas", "3/3", "Puntería"],
          [25, 25, "Aura de disparo certero", "1/1", "Puntería"],
          [26, 29, "Disparos mortales", "4/5", "Puntería"],
          [30, 31, "Recuperación rápida", "2/2", "Puntería"],
          [32, 32, "Disparos mortales", "5/5", "Puntería"],
          [33, 34, "Aluvión", "2/3", "Puntería"],
          [35, 39, "Especialización en armas a distancia", "5/5", "Puntería"],
          [40, 40, "Disparo de francotirador", "1/1", "Puntería"],
          [41, 45, "Aspectos letales", "5/5", "Dominio de bestias"],
          [46, 47, "Fuego enfocado", "2/2", "Dominio de bestias"],
          [48, 49, "Revivir mascota mejorado", "2/2", "Dominio de bestias"],
          [50, 50, "Entrenamiento en aguante", "1/5", "Dominio de bestias"],
          [51, 52, "Encontrar camino", "2/2", "Dominio de bestias"],
          [53, 53, "Rapidez de bestias", "1/1", "Dominio de bestias"],
          [54, 54, "Aluvión", "3/3", "Puntería"],
          [55, 56, "Furia desatada", "2/5", "Dominio de bestias"],
          [57, 57, "Invocar halcón", "1/1", "Dominio de bestias"],
          [58, 60, "Furia desatada", "5/5", "Dominio de bestias"]
        ],
        keyTalents: [
          { tree: "Puntería", t: "Ataques letales", d: "Crítico con todos los ataques; tu mascota escala con él." },
          { tree: "Puntería", t: "Afinar la puntería", d: "Tu Intelecto se convierte en poder de ataque: el maná deja de ser solo maná." },
          { tree: "Puntería", t: "Matanza rápida y Recuperación rápida", d: "Talentos nuevos: Fuego rápido más a menudo y maná que vuelve mientras disparas." },
          { tree: "Puntería", t: "Disparos mortales y Especialización en armas a distancia", d: "Más daño y críticos a distancia más fuertes: la base de la rama." },
          { tree: "Puntería", t: "Disparo de francotirador", d: "Disparo de apertura de largo alcance desde 40." },
          { tree: "Dominio de bestias", t: "Aspectos letales y Fuego enfocado", d: "Más velocidad de disparo y más daño mientras tengas la mascota fuera." }
        ],
        flexTalents: [
          { t: "Disparo de concusión mejorado", when: "Si mantienes a distancia a enemigos cuerpo a cuerpo y quieres más aturdimientos." },
          { t: "Lobo solitario", when: "Si juegas sin mascota (por ejemplo, en mazmorras con poco espacio)." },
          { t: "Disparo disperso", when: "Si haces JcJ: en la ruta normal ese punto rinde más en otro sitio." }
        ],
        stats: [
          { stat: "Agilidad", note: "Poder de ataque a distancia y crítico." },
          { stat: "Intelecto", note: "Afinar la puntería lo convierte en poder de ataque; además, Puntería gasta mucho maná." },
          { stat: "Poder de ataque a distancia", note: "Daño de todos tus disparos." },
          { stat: "Golpe", note: "Tope de unos 9 % contra jefes a nivel 60." },
          { stat: "Aguante", note: "Para cuando la mascota no aguanta." }
        ],
        route: [
          { from: 1, to: 19, text: "Abre siempre a máxima distancia: Disparo Arcano, Picadura de serpiente y Disparo de concusión antes de que llegue." },
          { from: 20, to: 39, text: "Busca zonas abiertas con enemigos sueltos: Puntería sufre en sitios cerrados con muchos tirones." },
          { from: 40, to: 60, text: "Haz más mazmorras: Puntería brilla en grupo y el aura sube el daño de todos." }
        ],
        tips: [
          { from: 1, to: 9, list: ["Abre con Disparo Arcano y mantén la distancia.", "Lleva siempre munición de sobra."] },
          { from: 10, to: 19, list: ["La mascota es tu tanque: déjala atacar primero.", "Bebe antes de quedarte sin maná: Puntería lo gasta rápido."] },
          { from: 20, to: 39, list: ["Disparo de concusión para que el enemigo no llegue a ti.", "Fuego rápido en élites y jefes."] },
          { from: 40, to: 60, list: ["Cambia a malla con Agilidad e Intelecto.", "Disparo de francotirador de apertura."] }
        ]
      },
      sv: {
        name: "Supervivencia", tree: 2, summary: "Híbrido de trampas, cuerpo a cuerpo y disparos",
        intro: "Supervivencia con Patada de zancudo a nivel 30 y Exponer presa a 34. Después coge lo mejor de las otras dos ramas (Aspectos letales, Fuego enfocado, Ataques letales y Afinar la puntería) y vuelve a Supervivencia para Reflejos de relámpago y Golpes lacerantes a 57. La rama no arranca hasta 30: hasta entonces subirás más rápido con Dominio de bestias. Mueve el nivel para ver cómo queda el árbol en cada momento.",
        source: { n: "Icy Veins", d: "20 de noviembre de 2026" },
        keys: ["Filo de depredador", "Patada de zancudo", "Exponer presa", "Reflejos de relámpago"],
        talents: [
          [10, 14, "Rastreo mejorado", "5/5", "Supervivencia"],
          [15, 16, "Golpes salvajes", "2/2", "Supervivencia"],
          [17, 19, "Sobrevividor", "3/5", "Supervivencia"],
          [20, 22, "Pies de plomo", "3/3", "Supervivencia"],
          [23, 24, "Trampas inteligentes", "2/2", "Supervivencia"],
          [25, 29, "Filo de depredador", "5/5", "Supervivencia"],
          [30, 30, "Patada de zancudo", "1/1", "Supervivencia"],
          [31, 32, "Ingenio", "2/2", "Supervivencia"],
          [33, 34, "Exponer presa", "2/2", "Supervivencia"],
          [35, 39, "Aspectos letales", "5/5", "Dominio de bestias"],
          [40, 41, "Fuego enfocado", "2/2", "Dominio de bestias"],
          [42, 46, "Ataques letales", "5/5", "Puntería"],
          [47, 51, "Afinar la puntería", "5/5", "Puntería"],
          [52, 56, "Reflejos de relámpago", "5/5", "Supervivencia"],
          [57, 57, "Golpes lacerantes", "1/1", "Supervivencia"],
          [58, 59, "Tácticas de supervivencia", "2/2", "Supervivencia"],
          [60, 60, "Disciplina de superviviente", "1/2", "Supervivencia"]
        ],
        keyTalents: [
          { tree: "Supervivencia", t: "Rastreo mejorado", d: "Talento nuevo: más daño al tipo de criatura que estés rastreando. Cambia el rastreo según la zona." },
          { tree: "Supervivencia", t: "Golpes salvajes y Filo de depredador", d: "Más críticos cuerpo a cuerpo, y más fuertes, para Golpe de raptor y Mordedura de mangosta." },
          { tree: "Supervivencia", t: "Patada de zancudo", d: "Talento nuevo de nivel 30: todo el daño de tu arma y velocidad para separarte." },
          { tree: "Supervivencia", t: "Exponer presa y Golpes lacerantes", d: "Más Mordeduras de mangosta, y cada una deja una hemorragia desde 57." },
          { tree: "Dominio de bestias", t: "Aspectos letales y Fuego enfocado", d: "Aceleran tus ataques y suben tu daño y el de la mascota." },
          { tree: "Puntería", t: "Ataques letales y Afinar la puntería", d: "Crítico para todo y poder de ataque a partir de tu Intelecto." }
        ],
        flexTalents: [
          { t: "Empezar con Dominio de bestias y cambiar a 30–32", when: "Es lo que recomienda Wowhead: pagas un cambio de talentos, pero subes más rápido los primeros 20 niveles." },
          { t: "Disuasión y Contraataque", when: "Si quieres aguantar más en cuerpo a cuerpo: paras golpes y respondes inmovilizando." },
          { t: "Atrapamiento", when: "Si controlas mucho con trampas; en Forever puedes ponerlas en combate." },
          { t: "Cortar alas mejorado", when: "Si kiteas mucho y quieres inmovilizar al enemigo al alejarte." }
        ],
        stats: [
          { stat: "Agilidad", note: "Reflejos de relámpago la multiplica: crítico, esquiva y poder de ataque." },
          { stat: "Golpe", note: "Pies de plomo ayuda; busca más para el cuerpo a cuerpo." },
          { stat: "Fuerza", note: "Poder de ataque cuerpo a cuerpo para Golpe de raptor y Mordedura de mangosta." },
          { stat: "Aguante", note: "Recibes más golpes que con Bestias." },
          { stat: "Intelecto", note: "Maná para trampas y, desde 46, poder de ataque con Afinar la puntería." }
        ],
        route: [
          { from: 1, to: 29, text: "Juega casi como Bestias: mascota delante, disparos y Golpe de raptor cuando te alcancen. Rastrea siempre el tipo de enemigo de la zona." },
          { from: 30, to: 41, text: "Patada de zancudo en cada reutilización y Trampas inteligentes: trampa congelante al segundo enemigo." },
          { from: 42, to: 60, text: "Busca un arma de asta o a dos manos con Agilidad: es tu palo de estadísticas y tu daño cuerpo a cuerpo." }
        ],
        tips: [
          { from: 1, to: 9, list: ["Golpe de raptor cada vez que esté listo.", "Aspecto del mono cuando te alcanzan."] },
          { from: 10, to: 29, list: ["Con Rastreo mejorado, cambia de rastreo al cambiar de enemigos: es daño gratis.", "Trampa de inmolación antes del tirón."] },
          { from: 30, to: 39, list: ["Patada de zancudo comparte reutilización con Disparo múltiple: elige uno según la distancia.", "Trampa congelante para el segundo enemigo; en Forever, también en combate."] },
          { from: 40, to: 60, list: ["Marca del cazador siempre puesta: Exponer presa necesita la marca.", "Malla con Agilidad y un arma de asta con Agilidad."] }
        ]
      }
    }
  },

  paladin: {
    name: "Paladín",
    races: ["humano", "enano", "nomuerto"],
    defaultChar: { faction: "horda", race: "nomuerto" },
    defaultSpec: "ret",
    talentSource: "Árboles de Forever (cliente 1.60.1, diciembre de 2026), contrastados con la calculadora de Wowhead: filas, columnas, rangos y requisitos coinciden.",
    changes: [
      { t: "La Sentencia no gasta el sello", d: "Mantén el sello puesto y usa Sentencia cada vez que esté lista. Los efectos de Sentencia (menos Justicia) duran 40 s." },
      { t: "Golpe sagrado a nivel 6", d: "Habilidad base para todos: daño de arma más daño Sagrado, 12 s de reutilización." },
      { t: "Consagración y Bendición de reyes a 20", d: "Ya no son talentos: las aprende cualquier Paladín a nivel 20." },
      { t: "Placas a 40", d: "Entrena Placas a nivel 40. Antes puedes llevar tela, cuero y malla." },
      { t: "Consagración debilitada", d: "Hace el daño completo a los 4 primeros objetivos; al resto, mucho menos." },
      { t: "Escudo divino", d: "Reduce un 50 % el daño que haces mientras está activo." },
      { t: "Imposición de manos", d: "Reutilización de 20 minutos (antes una hora)." },
      { t: "Cólera sagrada", d: "Aturde 2 s a todos los no-muertos y demonios." },
      { t: "Bendiciones de 1 hora", d: "Bendiciones normales y superiores duran una hora." },
      { t: "Sello de furia", d: "Vuelve para Protección: su Sentencia provoca al objetivo y el sello da un escudo." },
      { t: "Árboles nuevos", d: "Forever rehace los árboles: Golpe sagrado gana talentos (Árbitro sagrado, Credo de hierro, Juramentado del escudo) y aparecen Choque Sagrado con Vigilia de la Luz, Baluarte del templario e Ira sin sello." }
    ],
    faq: [
      { q: "¿Qué rama uso para subir de nivel con el Paladín?", a: "Reprensión, con un arma a dos manos lenta para Sello de orden. A partir de 41, los puntos van a Sagrado y a Protección." },
      { q: "¿Tengo que gastar la Sentencia para cambiar de sello?", a: "No. En Forever la Sentencia ya no gasta el sello: mantenlo puesto y usa Sentencia en cada reutilización." },
      { q: "¿Necesito talentos para Consagración y Bendición de reyes?", a: "No. En Forever las aprende cualquier Paladín a nivel 20 en el instructor." },
      { q: "¿Puede ser Paladín la Horda?", a: "Sí: en Forever los No-muertos pueden ser Paladines." }
    ],
    spells: {
      1: [["Sello de rectitud", "clave"], ["Aura de devoción", "clave"], ["Luz Sagrada", "clave"]],
      4: [["Bendición de poderío", "clave"], ["Sentencia", "clave"]],
      6: [["Golpe sagrado (nuevo en Forever)", "clave"], ["Protección divina", "clave"], ["Sello del cruzado", "util"]],
      8: [["Martillo de justicia", "clave"], ["Purificar", "util"]],
      10: [["Imposición de manos", "clave"], ["Bendición de protección", "util"], ["Aura de devoción (rango 2)", "util"]],
      12: [["Redención (misión)", "util"], ["Bendición de poderío (rango 2)", "clave"], ["Sello de rectitud (rango 2)", "clave"]],
      14: [["Bendición de sabiduría", "util"], ["Luz Sagrada (rango 3)", "clave"]],
      16: [["Aura de reprensión", "clave"], ["Furia recta", "opcional"]],
      18: [["Bendición de libertad", "util"], ["Sello de rectitud (rango 3)", "clave"]],
      20: [["Consagración (base en Forever)", "clave"], ["Bendición de reyes (base en Forever)", "clave"], ["Exorcismo", "clave"], ["Destello de Luz", "clave"], ["Sentir no-muertos", "opcional"]],
      22: [["Sello de justicia", "util"], ["Aura de concentración", "opcional"], ["Luz Sagrada (rango 4)", "clave"]],
      24: [["Expulsar no-muertos", "opcional"], ["Martillo de justicia (rango 2)", "clave"], ["Bendición de protección (rango 2)", "util"]],
      26: [["Bendición de salvación", "util"], ["Sello de rectitud (rango 4)", "clave"]],
      28: [["Aura de resistencia a las Sombras", "opcional"], ["Exorcismo (rango 2)", "clave"]],
      30: [["Sello de Luz", "util"], ["Intervención divina", "opcional"], ["Imposición de manos (rango 2)", "clave"]],
      32: [["Aura de resistencia a la Escarcha", "opcional"], ["Bendición de poderío (rango 4)", "clave"]],
      34: [["Escudo divino", "clave"], ["Sello de rectitud (rango 5)", "clave"]],
      36: [["Aura de resistencia al Fuego", "opcional"], ["Exorcismo (rango 3)", "clave"]],
      38: [["Sello de sabiduría", "util"], ["Luz Sagrada (rango 6)", "clave"]],
      40: [["Placas", "clave"], ["Invocar caballo de guerra", "clave"], ["Bendición de luz", "util"]],
      42: [["Limpiar", "clave"], ["Sello de rectitud (rango 6)", "clave"]],
      44: [["Martillo de cólera", "clave"], ["Exorcismo (rango 4)", "clave"]],
      46: [["Bendición de sacrificio", "opcional"], ["Luz Sagrada (rango 7)", "clave"]],
      48: [["Consagración (rango 3)", "util"], ["Bendición de poderío (rango 5)", "clave"]],
      50: [["Cólera sagrada", "util"], ["Sello de rectitud (rango 7)", "clave"]],
      52: [["Bendiciones superiores", "util"], ["Exorcismo (rango 5)", "clave"]],
      54: [["Martillo de justicia (rango 4)", "clave"], ["Luz Sagrada (rango 8)", "clave"]],
      56: [["Consagración (rango 4)", "util"], ["Destello de Luz (rango 6)", "clave"]],
      58: [["Sello de rectitud (rango 8)", "clave"], ["Cólera sagrada (rango 2)", "util"]],
      60: [["Misión del destrero", "clave"], ["Bendición de poderío (rango 7)", "clave"], ["Luz Sagrada (rango 9)", "clave"]]
    },
    milestones: [
      { lvl: 12, t: "Redención", d: "Misión de clase en tu capital para aprender a resucitar." },
      { lvl: 20, t: "Consagración, Bendición de reyes y armas de asta", d: "Dos habilidades que en Classic eran talentos pasan a ser base. Alianza: busca la misión del Puño de Verigan (maza a dos manos)." },
      { lvl: 20, t: "Sello de orden", d: "Primer talento clave de Reprensión: con un arma lenta, multiplica tu daño al subir." },
      { lvl: 40, t: "Placas y corcel", d: "Entrena Placas e Invocar caballo de guerra: montura de clase sin gastar en la montura del establo." },
      { lvl: 52, t: "Bendiciones superiores", d: "Bendiciones de grupo de una hora: imprescindibles en mazmorras y bandas." },
      { lvl: 60, t: "Destrero", d: "Cadena de la montura épica de clase. Empieza a reunir el material antes de llegar a 60." }
    ],
    gear: [
      { from: 1, to: 10, items: [
        { n: "Maza de una mano y escudo del vendedor", q: "c", specs: ["holy", "prot"], s: "Una mano y escudo", src: "Vendedor de armas", note: "Escudo desde el principio para sanar o tanquear." },
        { n: "Maza o espada a dos manos del vendedor", specs: ["ret"], q: "c", s: "Dos manos", src: "Vendedor de armas", note: "A dos manos hace más daño por golpe que arma y escudo." },
        { n: "Verdes «del Oso» y «del Tigre»", s: "Cualquiera", src: "Subasta o botín", note: "Fuerza con Aguante o Agilidad." }
      ]},
      { from: 10, to: 20, items: [
        { n: "Verdes «del Búho» o «de Sanación»", specs: ["holy"], s: "Cualquiera", src: "Subasta", note: "Intelecto, Espíritu y poder de sanación." },
        { n: "Escudo «del Oso» o «de Defensa»", specs: ["prot"], s: "Escudo", src: "Subasta o mazmorras", note: "Aguante y defensa para tanquear." },
        { n: "Martillo poderoso de acometida", specs: ["ret"], q: "r", en: "Smite's Mighty Hammer", s: "Dos manos", src: "Minas de la Muerte (Sr. Golpin)", note: "La mejor arma del tramo para Reprensión." },
        { n: "Púa cruel", specs: ["prot", "holy"], q: "r", en: "Cruel Barb", s: "Una mano", src: "Minas de la Muerte (Edwin VanCleef)", note: "Arma de una mano para llevar con escudo." },
        { n: "Recompensas de la Hermandad Defias", s: "Varias", src: "Páramos de Poniente (cadena)", note: "Haz la cadena entera antes de entrar a las Minas." }
      ]},
      { from: 20, to: 30, items: [
        { n: "Arma a dos manos lenta de mazmorra", specs: ["ret"], faction: "horda", s: "Dos manos", src: "Castillo de Colmillo Oscuro o la subasta", note: "La Horda no tiene la misión del Puño de Verigan: busca la maza o espada más lenta del tramo." },
        { n: "Puño de Verigan", specs: ["ret"], faction: "alianza", q: "r", en: "Verigan's Fist", s: "Dos manos", src: "Misión de clase (Alianza, nivel 20)", note: "Maza lenta: ideal para Sello de orden." },
        { n: "Malla «del Oso»", s: "Malla", src: "Subasta y mazmorras", note: "Hasta 40 llevas malla." }
      ]},
      { from: 30, to: 40, items: [
        { n: "Poderío de Mograine", specs: ["ret"], q: "r", en: "Mograine's Might", s: "Dos manos", src: "Monasterio Escarlata: Catedral (Mograine)", note: "Maza a dos manos de referencia hasta 40." },
        { n: "Devastador", specs: ["ret"], q: "r", en: "Ravager", s: "Dos manos", src: "Monasterio Escarlata: Armería (Herod)", note: "Alternativa con procs de torbellino." },
        { n: "Hombreras de Herod", specs: ["prot", "ret"], q: "r", en: "Herod's Shoulder", s: "Malla", src: "Monasterio Escarlata: Armería (Herod)", note: "Aguante y poder de ataque." },
        { n: "Escudo y malla «del Oso»", specs: ["prot"], s: "Escudo y malla", src: "Subasta y mazmorras", note: "Fuerza y Aguante para tanquear el Monasterio Escarlata." },
        { n: "Malla «del Búho» o «de Sanación»", specs: ["holy"], s: "Malla", src: "Subasta y mazmorras", note: "Intelecto, Espíritu y poder de sanación." },
        { n: "Sombrero de Melenablanca", specs: ["holy"], q: "r", en: "Whitemane's Chapeau", s: "Cabeza", src: "Monasterio Escarlata: Catedral", note: "Intelecto y poder de sanación para curar mazmorras." }
      ]},
      { from: 40, to: 50, items: [
        { n: "Placas «de Defensa»", specs: ["prot"], s: "Placas", src: "Herrería o subasta", note: "Aguante y defensa desde 40." },
        { n: "Malla o placas «de Sanación»", specs: ["holy"], s: "Malla y placas", src: "Subasta y mazmorras", note: "Poder de sanación e Intelecto." },
        { n: "Placas forjadas", s: "Placas", src: "Herrería o subasta", note: "Desde 40, cambia malla por placas con Fuerza." },
        { n: "Sul'thraze el Azotador", specs: ["ret"], q: "e", en: "Sul'thraze the Lasher", s: "Dos manos", src: "Zul'Farrak (combinas dos espadas)", note: "Espada a dos manos muy fuerte para el tramo." }
      ]},
      { from: 50, to: 60, items: [
        { n: "Segadora de arcanita", specs: ["ret"], q: "r", en: "Arcanite Reaper", s: "Dos manos", src: "Herrería", note: "Hacha de referencia previa a banda." },
        { n: "Set Forjaluz", q: "r", en: "Lightforge", s: "Set de mazmorra", src: "Roca Negra, Scholomance, Stratholme", note: "Tu set de mazmorra." },
        { n: "Cota del gladiador salvaje", specs: ["ret"], q: "e", en: "Savage Gladiator Chain", s: "Pecho", src: "Profundidades de Roca Negra (Anillo de la Ley)", note: "Fuerza, Agilidad, Aguante y crítico." },
        { n: "Yelmo corazón de león", specs: ["ret", "prot"], q: "e", en: "Lionheart Helm", s: "Cabeza", src: "Herrería", note: "Crítico y golpe." },
        { n: "Mano de la justicia", q: "r", en: "Hand of Justice", s: "Abalorio", src: "Profundidades de Roca Negra", note: "Ataque adicional." }
      ]}
    ],
    specs: {
      holy: {
        name: "Sagrado", tree: 0, summary: "Sanador de grupo",
        intro: "Sagrado hasta Vigilia de la Luz a nivel 40: Concentración espiritual, Reverencia e Iluminación para el maná, Juramento de la Luz a 25, Favor divino a 28 y Choque Sagrado a 30. Después, Bendición, Convicción y Sentencia mejorada en Reprensión para gastar menos y pegar algo. Subir solo es lento: compénsalo con mazmorras en grupo, donde siempre faltan sanadores. Mueve el nivel para ver cómo queda el árbol en cada momento.",
        source: { n: "Wowhead", d: "6 de diciembre de 2026" },
        keys: ["Reverencia", "Iluminación", "Choque Sagrado", "Vigilia de la Luz"],
        talents: [
          [10, 14, "Concentración espiritual", "5/5", "Sagrado"],
          [15, 16, "Reverencia", "2/2", "Sagrado"],
          [17, 19, "Luz sanadora", "3/3", "Sagrado"],
          [20, 24, "Iluminación", "5/5", "Sagrado"],
          [25, 25, "Juramento de la Luz", "1/1", "Sagrado"],
          [26, 27, "Infusión de Luz", "2/2", "Sagrado"],
          [28, 28, "Favor divino", "1/1", "Sagrado"],
          [29, 29, "Precisión divina", "1/2", "Sagrado"],
          [30, 30, "Choque Sagrado", "1/1", "Sagrado"],
          [31, 32, "Luz sin límites", "2/2", "Sagrado"],
          [33, 33, "Precisión divina", "2/2", "Sagrado"],
          [34, 34, "Conducto sagrado", "1/2", "Sagrado"],
          [35, 39, "Poder sagrado", "5/5", "Sagrado"],
          [40, 40, "Vigilia de la Luz", "1/1", "Sagrado"],
          [41, 45, "Bendición", "5/5", "Reprensión"],
          [46, 48, "Convicción", "3/3", "Reprensión"],
          [49, 50, "Sentencia mejorada", "2/2", "Reprensión"],
          [51, 52, "Búsqueda de la justicia", "2/2", "Reprensión"],
          [53, 57, "Intelecto divino", "5/5", "Protección"],
          [58, 58, "Conducto sagrado", "2/2", "Sagrado"],
          [59, 60, "Tierra consagrada", "2/2", "Sagrado"]
        ],
        keyTalents: [
          { tree: "Sagrado", t: "Concentración espiritual", d: "Los golpes ya no cortan tus sanaciones." },
          { tree: "Sagrado", t: "Reverencia e Iluminación", d: "Regeneras maná mientras curas y los críticos te lo devuelven: aguantas mazmorras largas." },
          { tree: "Sagrado", t: "Juramento e Infusión de Luz", d: "Talentos nuevos: más curación sobre el aliado que protejas y Luz Sagrada más rápida tras un crítico." },
          { tree: "Sagrado", t: "Choque Sagrado y Luz sin límites", d: "Sanación instantánea con mucho crítico para cuando te mueves." },
          { tree: "Sagrado", t: "Poder sagrado y Vigilia de la Luz", d: "Tus críticos curan más y, desde 40, Choque Sagrado sin reutilización que cura a todo el grupo." },
          { tree: "Reprensión", t: "Bendición y Convicción", d: "Hechizos instantáneos más baratos y más crítico para curar y pegar." }
        ],
        flexTalents: [
          { t: "Variante «shockadin» (21/0/30)", when: "Si subes casi siempre solo: Wowhead la ofrece como alternativa, con Choque Sagrado para atacar y Reprensión para el resto del daño." },
          { t: "Fuerza divina en vez de Concentración espiritual", when: "Si haces más misiones que mazmorras." },
          { t: "Poder purificador", when: "Si limpias mucho veneno y enfermedad en mazmorras." }
        ],
        stats: [
          { stat: "Intelecto", note: "Maná y crítico con hechizos." },
          { stat: "Poder de sanación", note: "Sube todas tus sanaciones." },
          { stat: "Crítico con hechizos", note: "Más Iluminación y más Poder sagrado." },
          { stat: "Maná cada 5 s", note: "Regeneración durante el combate en mazmorras largas." },
          { stat: "Aguante", note: "Para no caer cuando algo se escapa del tanque." }
        ],
        route: [
          { from: 1, to: 19, text: "Sube haciendo misiones con Sello de rectitud y busca grupo para cada mazmorra que se abra: siempre faltan sanadores." },
          { from: 20, to: 39, text: "Encadena mazmorras: Castillo de Colmillo Oscuro, Cavernas de Brazanegra y Monasterio Escarlata te dan XP y equipo de sanación." },
          { from: 40, to: 60, text: "Busca grupos fijos para Uldaman, Zul'Farrak y Maraudon. Entre mazmorras, misiones en zonas con no-muertos (Exorcismo)." }
        ],
        tips: [
          { from: 1, to: 9, list: ["Sello de rectitud y Sentencia en cada reutilización: en Forever no pierdes el sello.", "Bebe entre combates."] },
          { from: 10, to: 19, list: ["En grupo, Luz Sagrada de rango bajo para ahorrar maná.", "Bendición de sabiduría en ti mismo."] },
          { from: 20, to: 39, list: ["Destello de Luz para daño constante; Luz Sagrada para picos.", "Juramento de la Luz sobre el tanque al entrar en la mazmorra."] },
          { from: 40, to: 60, list: ["Favor divino y Luz Sagrada cuando el tanque baja del 30 %.", "Vigilia de la Luz cuando todo el grupo recibe daño."] }
        ]
      },
      prot: {
        name: "Protección", tree: 1, summary: "Tanque y tirones grandes",
        intro: "Tanque de escudo que empieza por Reprensión: Bendición, Convicción y Sentencia mejorada hasta 21 para matar más rápido. Después, Protección: Reducto, Baluarte del templario a 34, Escudo Sagrado a 42 y Juramentado del escudo a 52. Es buena para tanquear mazmorras y para tirones de varios enemigos con Consagración. Mueve el nivel para ver cómo queda el árbol en cada momento.",
        source: { n: "Icy Veins", d: "16 de noviembre de 2026" },
        keys: ["Baluarte del templario", "Escudo Sagrado", "Credo de hierro", "Juramentado del escudo"],
        talents: [
          [10, 14, "Bendición", "5/5", "Reprensión"],
          [15, 17, "Convicción", "3/3", "Reprensión"],
          [18, 19, "Sentencia mejorada", "2/2", "Reprensión"],
          [20, 21, "Búsqueda de la justicia", "2/2", "Reprensión"],
          [22, 26, "Reducto", "5/5", "Protección"],
          [27, 29, "Precisión", "3/3", "Protección"],
          [30, 31, "Deber sagrado", "2/2", "Protección"],
          [32, 33, "Especialización en escudos", "2/2", "Protección"],
          [34, 34, "Baluarte del templario", "1/1", "Protección"],
          [35, 36, "Dureza", "2/5", "Protección"],
          [37, 37, "Sentencia veloz", "1/1", "Protección"],
          [38, 40, "Furia recta mejorada", "3/3", "Protección"],
          [41, 41, "Anticipación", "1/5", "Protección"],
          [42, 42, "Escudo Sagrado", "1/1", "Protección"],
          [43, 47, "Ajuste de cuentas", "5/5", "Protección"],
          [48, 50, "Credo de hierro", "3/3", "Protección"],
          [51, 51, "Anticipación", "2/5", "Protección"],
          [52, 52, "Juramentado del escudo", "1/1", "Protección"],
          [53, 55, "Anticipación", "5/5", "Protección"],
          [56, 58, "Sentencia santificada", "3/3", "Reprensión"],
          [59, 59, "Árbitro sagrado", "1/1", "Reprensión"],
          [60, 60, "Dureza", "3/5", "Protección"]
        ],
        keyTalents: [
          { tree: "Reprensión", t: "Bendición, Convicción y Sentencia mejorada", d: "Gastas menos maná y pegas más mientras llegan los talentos de tanque." },
          { tree: "Protección", t: "Reducto y Especialización en escudos", d: "Más bloqueo y maná de vuelta al bloquear." },
          { tree: "Protección", t: "Baluarte del templario", d: "Un escudo tan grande como tu vida: salva tirones que se complican." },
          { tree: "Protección", t: "Sentencia veloz y Furia recta mejorada", d: "Una segunda Sentencia para amenaza inmediata, y menos daño recibido con Furia recta." },
          { tree: "Protección", t: "Escudo Sagrado y Ajuste de cuentas", d: "Más bloqueo, daño Sagrado con amenaza extra y ataques adicionales al bloquear." },
          { tree: "Protección", t: "Credo de hierro y Juramentado del escudo", d: "Golpe sagrado pasa a ser tu golpe de amenaza: más frecuente y con el escudo." }
        ],
        flexTalents: [
          { t: "Protección desde el principio", when: "Si vas a tanquear todas las mazmorras desde nivel 15: Reducto y Dureza antes que Reprensión." },
          { t: "Estoicismo", when: "Si te aturden mucho en JcJ o contra ciertos jefes." },
          { t: "Martillo de justicia mejorado", when: "Si cortas muchos lanzamientos en grupo." },
          { t: "Intelecto divino", when: "Si te quedas sin maná en tirones largos." }
        ],
        stats: [
          { stat: "Aguante", note: "Vida para aguantar tirones grandes." },
          { stat: "Defensa", note: "Menos golpes críticos recibidos en mazmorras." },
          { stat: "Armadura", note: "Escudo y placas desde 40; Dureza la multiplica." },
          { stat: "Poder con hechizos", note: "Más daño Sagrado: más amenaza con Consagración y Escudo Sagrado." },
          { stat: "Intelecto", note: "Maná para tirones largos." }
        ],
        route: [
          { from: 1, to: 21, text: "Arma a dos manos para las misiones y escudo en la mochila para las mazmorras. Tirones de dos o tres enemigos con Consagración desde 20." },
          { from: 22, to: 41, text: "Arma de una mano y escudo. Tanquea cada mazmorra que puedas: Castillo de Colmillo Oscuro, Monasterio Escarlata y Horado Rajacieno te dan XP rápida en grupo." },
          { from: 42, to: 60, text: "Con Escudo Sagrado y, desde 52, Juramentado del escudo, busca zonas con grupos de enemigos juntos (Tierras de la Peste, Frondavil) y tira de varios a la vez." }
        ],
        tips: [
          { from: 1, to: 9, list: ["Sello de rectitud siempre puesto y Sentencia en cada reutilización.", "Bebe entre combates."] },
          { from: 10, to: 21, list: ["Furia recta en mazmorras para mantener la amenaza.", "Martillo de justicia para cortar lanzamientos."] },
          { from: 22, to: 41, list: ["Consagración al tirar de varios: en Forever pega fuerte a los 4 primeros.", "Baluarte del templario, desde 34, cuando un tirón se complica."] },
          { from: 42, to: 60, list: ["Placas con Aguante desde 40.", "Escudo Sagrado siempre activo y Golpe sagrado en cada reutilización."] }
        ]
      },
      ret: {
        name: "Reprensión", tree: 2, summary: "Arma a dos manos: la más rápida para subir solo",
        intro: "Reprensión con un arma a dos manos lenta: Sello de orden a nivel 20, Árbitro sagrado a 25 para Golpe sagrado, Venganza a 30, Arrepentimiento a 33 e Ira sin sello a 40. Después, Sagrado para Fuerza divina y Sellos mejorados, y Protección para Intelecto divino y Precisión. Mueve el nivel para ver cómo queda el árbol en cada momento.",
        source: { n: "Wowhead", d: "13 de diciembre de 2026" },
        keys: ["Sello de orden", "Árbitro sagrado", "Venganza", "Ira sin sello"],
        talents: [
          [10, 14, "Bendición", "5/5", "Reprensión"],
          [15, 16, "Sentencia mejorada", "2/2", "Reprensión"],
          [17, 19, "Sentencia santificada", "3/3", "Reprensión"],
          [20, 20, "Sello de orden", "1/1", "Reprensión"],
          [21, 22, "Búsqueda de la justicia", "2/2", "Reprensión"],
          [23, 24, "Convicción", "2/3", "Reprensión"],
          [25, 25, "Árbitro sagrado", "1/1", "Reprensión"],
          [26, 28, "Especialización en armas de dos manos", "3/3", "Reprensión"],
          [29, 29, "Convicción", "3/3", "Reprensión"],
          [30, 32, "Venganza", "3/3", "Reprensión"],
          [33, 33, "Arrepentimiento", "1/1", "Reprensión"],
          [34, 34, "Fe inquebrantable", "1/2", "Reprensión"],
          [35, 39, "Campeón de la Luz", "5/5", "Reprensión"],
          [40, 40, "Ira sin sello", "1/1", "Reprensión"],
          [41, 45, "Fuerza divina", "5/5", "Sagrado"],
          [46, 50, "Sellos mejorados", "5/5", "Sagrado"],
          [51, 52, "Conducto sagrado", "2/2", "Sagrado"],
          [53, 57, "Intelecto divino", "5/5", "Protección"],
          [58, 60, "Precisión", "3/3", "Protección"]
        ],
        keyTalents: [
          { tree: "Reprensión", t: "Bendición y Sentencia santificada", d: "Hechizos más baratos y maná de vuelta con cada Sentencia: más combates seguidos sin beber." },
          { tree: "Reprensión", t: "Sello de orden", d: "Con un arma lenta, tu mayor salto de daño mientras subes." },
          { tree: "Reprensión", t: "Árbitro sagrado", d: "Golpe sagrado pega más y mantiene tus Sentencias en el objetivo." },
          { tree: "Reprensión", t: "Especialización en armas de dos manos y Venganza", d: "Más daño Físico y Sagrado, y cada crítico lo sube más." },
          { tree: "Reprensión", t: "Campeón de la Luz e Ira sin sello", d: "Tu Intelecto suma daño y, desde 40, guardas copias de tu sello y las sueltas al cambiarlo." },
          { tree: "Sagrado", t: "Fuerza divina y Sellos mejorados", d: "Más poder de ataque y sellos más fuertes para los últimos niveles." }
        ],
        flexTalents: [
          { t: "Búsqueda de la justicia antes", when: "Si aún no tienes montura y viajas mucho a pie." },
          { t: "Expulsar el mal", when: "En zonas con muchos no-muertos y demonios (Tierras de la Peste, Frondavil)." },
          { t: "Ojo por ojo", when: "Si te cruzas con lanzadores de hechizos en zonas en disputa." }
        ],
        stats: [
          { stat: "Fuerza", note: "Poder de ataque para Golpe sagrado y los sellos." },
          { stat: "Golpe crítico", note: "Más acumulaciones de Venganza." },
          { stat: "Intelecto", note: "Maná y, con Campeón de la Luz, más daño con hechizos." },
          { stat: "Aguante", note: "Subes solo: la vida te ahorra descansos." },
          { stat: "Arma lenta", note: "Para Sello de orden, busca un arma a dos manos de 3,5 s o más." }
        ],
        route: [
          { from: 1, to: 19, text: "Arma a dos manos desde el principio. Haz misiones de matar en grupos de uno o dos enemigos." },
          { from: 20, to: 39, text: "Con Sello de orden, cada arma lenta nueva es un salto de daño: no te saltes las mazmorras que la dan (Monasterio Escarlata)." },
          { from: 40, to: 60, text: "Zonas con no-muertos y demonios (Tierras de la Peste, Frondavil): Exorcismo y Cólera sagrada te dan ventaja." }
        ],
        tips: [
          { from: 1, to: 9, list: ["Sello de rectitud siempre puesto y Sentencia cada vez que esté lista: en Forever no pierdes el sello.", "Golpe sagrado desde 6 en cada reutilización."] },
          { from: 10, to: 19, list: ["Bendición de sabiduría si vas justo de maná; poderío si no.", "Imposición de manos ahora vuelve cada 20 min: úsala sin miedo."] },
          { from: 20, to: 39, list: ["Con Sello de orden, busca la maza o espada a dos manos más lenta.", "Consagración para tirones de 2–4 enemigos; más allá pierde daño."] },
          { from: 40, to: 60, list: ["Entrena Placas a 40 y cambia toda la armadura.", "Martillo de cólera para rematar por debajo del 20 % de vida.", "Escudo divino reduce tu daño a la mitad: úsalo para sobrevivir, no para matar."] }
        ]
      }
    }
  }
};
