/*
 * Talentos de Legado de WoW: Forever: árboles, retos que dan puntos y mejor reparto por clase y rama.
 * La lógica está en core.js (C.legacy) y la vista «Talentos de Legado», en js/pages/legado.js.
 * Fuentes, consultadas el 28 de diciembre de 2026:
 *   Árboles, rangos, requisitos y retos: calculadora de Legado de Wowhead en español (cliente 1.60.1.71346).
 *   Reparto de cada rama (specs): apartado «Legacy Points» de su guía de leveo de Wowhead, con su fecha en `d`.
 *   Regla general, reinicio y recompensas: guía del sistema de Legado de Wowhead (18 de diciembre de 2026).
 *   Repartos de profesiones, mazmorras y JcJ (goals): allthings.how (11 de noviembre), comparados con Method (9 de octubre).
 *   Total de 65 retos y 16 puntos por personaje: Blizzard.
 * Traducción: el cliente español llama «Estudio dedicado» a dos talentos (Dedicated Study y Diplomat). Aquí Diplomat
 * es «Diplomático», con own: true.
 */
WF.legacy = {
  cap: 16,
  small: 5,       // hasta aquí vale el reparto corto (few) de cada rama

  /* r y c: fila y columna. pts: puntos que pide gastados en su árbol. req: talento previo al máximo.
     d: «{v}» se cambia por el valor del rango, tomado de v. */
  trees: [
    { id: "profesiones", n: "Profesiones", talents: [
      { id: "chef", n: "Maestro cocinero", en: "Master Chef", sp: 1225457, i: "achievement_profession_chefhat", r: 0, c: 1, max: 5, pts: 5, v: [10, 20, 30, 40, 50], d: "{v} % de probabilidad de cocinar un plato extra." },
      { id: "overtime", n: "Horas extra", en: "Working Overtime", sp: 1225451, i: "inv_misc_pocketwatch_03", r: 1, c: 0, max: 5, pts: 0, v: [4, 8, 12, 16, 20], d: "{v} % más de probabilidad de subir un punto de habilidad en cualquier profesión." },
      { id: "barter", n: "Regateando", en: "Bartering", sp: 1225459, i: "inv_misc_coin_06", r: 1, c: 1, max: 2, pts: 5, v: [5, 10], d: "Los objetos de todos los vendedores cuestan un {v} % menos." },
      { id: "study", n: "Estudio dedicado", en: "Dedicated Study", sp: 1225469, i: "inv_misc_book_08", r: 1, c: 2, max: 1, pts: 10, req: "barter", d: "Cada 23 horas, +1 a tu profesión más baja. Con todas a 300, da de 2 a 4 esencias elementales." },
      { id: "harvest", n: "Cosecha generosa", en: "Bountiful Harvest", sp: 1225435, i: "inv_misc_bag_18", r: 2, c: 0, max: 5, pts: 0, v: [20, 40, 60, 80, 100], d: "{v} % más de probabilidad de encontrar materiales escasos con Minería, Herboristería y Desuello." },
      { id: "bonus", n: "Bonus de rendimiento", en: "Performance Bonus", sp: 1225456, i: "racial_dwarf_findtreasure", r: 2, c: 1, max: 3, pts: 5, req: "harvest", v: [5, 10, 15], d: "{v} % de probabilidad de recibir el doble de Favor del mercader al entregar una caja." },
      { id: "bait", n: "Maestro de los cebos", en: "Luremaster", sp: 1225455, i: "inv_misc_basket_04", r: 3, c: 1, max: 2, pts: 5, v: [25, 50], d: "Con un cebo puesto, {v} % de probabilidad de pescar una pieza extra." }
    ] },
    { id: "aventura", n: "Aventura", talents: [
      { id: "alert", n: "Alerta máxima", en: "High Alert", sp: 1225477, i: "spell_shadow_detectlesserinvisibility", r: 0, c: 1, max: 2, pts: 5, v: [1, 2], d: "Detectas a quien va en Sigilo como si tuvieras {v} niveles más. No funciona en campos de batalla." },
      { id: "rested", n: "Bien descansado", en: "Well Rested", sp: 1225478, i: "spell_nature_sleep", r: 1, c: 0, max: 5, pts: 0, v: [4, 8, 12, 16, 20], d: "La experiencia por descanso se acumula un {v} % más rápido y su límite sube un {v} %." },
      { id: "talented", n: "Talentoso", en: "Talented", sp: 1225474, i: "ability_marksmanship", r: 1, c: 1, max: 5, pts: 5, req: "rested", v: [9, 8, 7, 6, 5], d: "Ganas puntos de talento desde el nivel {v} en vez del 10. El máximo sigue siendo 51." },
      { id: "thrill", n: "Emoción de la aventura", en: "Thrill of Adventure", sp: 1225472, i: "ability_hunter_huntervswild", r: 2, c: 0, max: 5, pts: 0, v: [1, 2, 3, 4, 5], d: "Al rematar a un enemigo que no sea trivial recuperas un {v} % de tu salud y tu maná en 10 s. No funciona en mazmorras, bandas ni campos de batalla." },
      { id: "guide", n: "Guía de campo", en: "Field Guide", sp: 1225479, i: "inv_fishingchair", r: 2, c: 1, max: 3, pts: 5, v: [8, 17, 25], d: "Puedes volver a colocar cosas en un campamento un {v} % antes." },
      { id: "flier", n: "Viajero frecuente", en: "Frequent Flier", sp: 1225490, i: "achievement_guild_ridelikethewind", r: 2, c: 2, max: 1, pts: 10, req: "guide", d: "Las rutas de vuelo cuestan la mitad y vas un 20 % más rápido." },
      { id: "medic", n: "Medicina de campo", en: "Field Medicine", sp: 1225475, i: "inv_misc_bandage_05", r: 3, c: 1, max: 2, pts: 5, v: [5, 10], d: "Esperas {v} s menos entre vendas. No funciona en mazmorras, bandas ni campos de batalla." }
    ] },
    { id: "ingenio", n: "Ingenio", talents: [
      { id: "honor", n: "Por gran honor", en: "For Great Honor", sp: 1225501, i: "achievement_bg_winwsg", r: 0, c: 1, max: 5, pts: 5, v: [2, 4, 6, 8, 10], d: "Ganas un {v} % más de honor." },
      { id: "gourmand", n: "Gastronomía", en: "Gourmand", sp: 1225499, i: "inv_misc_food_64", r: 1, c: 0, max: 3, pts: 0, v: [33, 66, 100], d: "Las ventajas de la comida duran un {v} % más, incluido el 5 % extra de experiencia por matar." },
      { id: "permanence", n: "Permanencia", en: "Permanence", sp: 1225502, i: "spell_misc_emotionhappy", r: 1, c: 1, max: 2, pts: 5, req: "gourmand", v: [50, 100], d: "Tus ventajas de grupo de larga duración y las del campamento duran un {v} % más." },
      { id: "quick", n: "Este muerto está muy vivo", en: "The Quick and the Dead", sp: 1225500, i: "spell_shadow_deadofnight", r: 2, c: 0, max: 2, pts: 0, v: [5, 10], w: [1, 2], d: "Muerto, corres un {v} % más. Al resucitar, tus hechizos beneficiosos no gastan recursos durante {w} min o hasta que entres en combate." },
      { id: "reagent", n: "Ahorro de componentes", en: "Reagent Economy", sp: 1225503, i: "inv_misc_candle_02", r: 2, c: 2, max: 1, pts: 10, req: "quick", d: "Tus habilidades de clase no gastan componentes de los que venden los vendedores." },
      { id: "reinforce", n: "Refuerzo", en: "Reinforce", sp: 1225497, i: "inv_misc_armorkit_17", r: 3, c: 0, max: 5, pts: 0, v: [8, 16, 24, 32, 40], d: "Al morir pierdes un {v} % menos de durabilidad." },
      { id: "diplomat", n: "Diplomático", en: "Diplomat", own: true, sp: 1225485, i: "inv_scroll_03", r: 3, c: 1, max: 5, pts: 5, v: [2, 4, 6, 8, 10], d: "Ganas un {v} % más de reputación." }
    ] }
  ],

  /* Camino de un primer personaje: en qué nivel puede llegar cada punto, con una profesión de fabricación y las mazmorras.
     exact: el nivel es el del propio reto; sin él, es el nivel desde el que se puede conseguir o se suele terminar. */
  route: [
    { lvl: 10, t: "150 en una profesión de fabricación" },
    { lvl: 20, t: "225 en la misma profesión" },
    { lvl: 25, t: "Llegar a 25 con tu primer {clase}", exact: true },
    { lvl: 30, t: "Espeleólogo novicio", d: "Seis mazmorras: Sima Ígnea o Salón de los Thanes, Ruinas de Lordaeron, Cuevas de los Lamentos, Minas de la Muerte, Castillo de Colmillo Oscuro y Excavación de los Humedales." },
    { lvl: 35, t: "300 en la misma profesión" },
    { lvl: 43, t: "Espeleólogo veterano", d: "Ciudad de Dalaran, Cavernas de Brazanegra, Gnomeregan, La Ciudad Ahogada, las cuatro alas del Monasterio Escarlata, Horado Rajacieno y Bastión Krol'Dok." },
    { lvl: 45, t: "Llegar a 45 con tu primer {clase}", exact: true },
    { lvl: 60, t: "Llegar a 60 con tu primer {clase}", exact: true }
  ],

  /* Los 65 retos, por categoría: [nombre, puntos, cómo se ganan]. */
  challenges: [
    ["Clases", 27, "La primera vez que llegas a 25, 45 y 60 con cada una de las 9 clases."],
    ["Profesiones", 18, "La primera vez que llegas a 150, 225 y 300 en Alquimia, Herrería, Encantamiento, Ingeniería, Peletería y Sastrería. Las de recolección y las secundarias no dan puntos. Si olvidas la profesión, conservas el punto."],
    ["Mazmorras", 3, "Espeleólogo novicio, veterano y maestro. El último pide las mazmorras de nivel alto."],
    ["Bandas", 3, "Todos los jefes de Cima Hyjal, los de las Profundidades del Túmulo y Onyxia."],
    ["Jugador contra Jugador", 12, "Rangos 3, 7, 10, 13 y 14, Exaltado en cuatro campos de batalla y las semanas 4, 7 y 10 del diario de honor."],
    ["Aventura", 2, "Explorar todo Azeroth y la cadena de Lord Valthalak, a nivel 60."]
  ],

  /* Qué es el Legado, en tres pasos: abre la vista. */
  how: [
    ["Completa retos", "Llegar a 25, 45 y 60 con cada clase, subir profesiones, mazmorras… Cada uno da un punto, solo la primera vez."],
    ["El punto es de tu cuenta", "Lo tienen todos tus personajes, también los que crees después."],
    ["Repártelos aquí", "Cada personaje gasta hasta 16 a su manera. Abajo tienes el mejor reparto para tu rama."]
  ],

  rules: [
    "Se reinician en el instructor de clase. La primera vez cuesta 10 de oro y la segunda, 20.",
    "Al llegar a 15, 25, 40 y 55 puntos, el posadero Wiley, en Trinquete, te da un rifle de juguete, una mascota, un tabardo y una montura."
  ],

  /* Objetivos que no son subir de nivel. noReagent sustituye a build en las clases que no gastan componentes de vendedor. */
  goals: {
    oficio: {
      n: "Profesiones y oro",
      why: "Horas extra abarata cada profesión que subas. Si llevas Minería, Herboristería o Desuello, empieza por Cosecha generosa: los materiales escasos son los que más se pagan.",
      build: [["overtime", 5], ["harvest", 5], ["barter", 2], ["study", 1], ["bonus", 3]],
      alt: [["chef", "En vez de Bonus de rendimiento, si cocinas para vender."], ["bait", "Si vives de la pesca."]]
    },
    mazmorras: {
      n: "Mazmorras y bandas",
      why: "Para nivel 60, cuando Talentoso ya no hace nada: morir sale más barato, las ventajas duran el doble y subes antes las reputaciones.",
      build: [["quick", 2], ["gourmand", 3], ["reinforce", 5], ["reagent", 1], ["permanence", 2], ["diplomat", 3]],
      noReagent: [["quick", 2], ["gourmand", 3], ["reinforce", 5], ["permanence", 2], ["diplomat", 4]],
      alt: [["guide", "Con Viajero frecuente, si prefieres viajar más rápido y barato."]]
    },
    jcj: {
      n: "Jugador contra Jugador",
      why: "Por gran honor es la única que acelera los rangos. El resto te ahorra tiempo y oro entre batallas.",
      build: [["quick", 2], ["gourmand", 3], ["honor", 5], ["reagent", 1], ["permanence", 2], ["reinforce", 3]],
      noReagent: [["quick", 2], ["gourmand", 3], ["honor", 5], ["permanence", 2], ["reinforce", 4]],
      alt: [["alert", "En reinos JcJ, contra Pícaros y Druidas en el mundo abierto. No funciona en campos de batalla."], ["diplomat", "Si buscas la reputación de un campo de batalla."]]
    }
  },
  goalSource: "Reparto de allthings.how (11 de noviembre de 2026), comparado con Method. Wowhead no publica uno para este objetivo.",

  /* Qué ahorra Ahorro de componentes a cada clase. Las que no salen (Guerrero y Cazador) no gastan ninguno. */
  reagents: {
    paladin: "los símbolos de tus bendiciones mayores", picaro: "el polvo de Esfumarse", sacerdote: "las velas de tus rezos de grupo",
    chaman: "los Ankh de Reencarnación", mago: "las runas de los portales y el polvo de Luminosidad Arcana", brujo: "los componentes de tus invocaciones mayores",
    druida: "las semillas de Renacer y los componentes de Don de lo Salvaje"
  },

  /* Reparto de leveo por rama. few: hasta 5 puntos. many: de 6 a 16. own: cuántos puntos de many salen de la guía citada;
     el resto es un relleno de esta web. why: por qué. alt: otras opciones que da la guía. d: fecha de la guía. */
  specs: {
    guerrero: {
      armas: { few: [["thrill", 5]], many: [["rested", 5], ["talented", 5], ["thrill", 5], ["gourmand", 1]], own: 10, d: "13 de diciembre de 2026",
        why: "Con pocos puntos, Emoción de la aventura te ahorra paradas a comer. Con más de 5, Talentoso: tener Golpe mortal cuanto antes es lo que más cambia tu leveo.",
        alt: [["overtime", "Si quieres subir pronto las profesiones."], ["harvest", "Si buscas oro por el camino."]] },
      furia: { few: [["thrill", 5]], many: [["rested", 5], ["talented", 5], ["thrill", 5], ["gourmand", 1]], own: 0, d: "19 de diciembre de 2026",
        why: "Tienes mucha salud, así que recuperar un porcentaje en cada muerte suma bastante a lo largo del viaje. La guía de tu rama solo habla de los primeros puntos.",
        alt: [["rested", "De primeras, si juegas poco o dejas pasar días entre sesiones."]] },
      proteccion: { few: [["thrill", 5]], many: [["rested", 5], ["talented", 5], ["thrill", 5], ["gourmand", 1]], own: 16, d: "6 de noviembre de 2026",
        why: "Emoción de la aventura solo cuenta si das tú el golpe final: rinde más en solitario que en grupo. Con más puntos, primero tus talentos antes de tiempo.", alt: [] }
    },
    paladin: {
      holy: { few: [["rested", 5]], many: [["rested", 5], ["talented", 5], ["thrill", 5], ["gourmand", 1]], own: 10, d: "6 de diciembre de 2026",
        why: "Matas despacio: la experiencia por descanso es lo que más acelera tu subida. Después, tus talentos clave antes de tiempo.", alt: [] },
      prot: { few: [["thrill", 5]], many: [["rested", 5], ["talented", 5], ["thrill", 5], ["gourmand", 1]], own: 16, d: "6 de noviembre de 2026",
        why: "Emoción de la aventura te devuelve salud y maná, pero solo si das tú el golpe final. Con más puntos, primero tus talentos antes de tiempo.", alt: [] },
      ret: { few: [["thrill", 5]], many: [["thrill", 5], ["rested", 5], ["talented", 5], ["guide", 1]], own: 16, d: "13 de diciembre de 2026",
        why: "Salud y maná en cada muerte: casi no paras. Luego vas a por Talentoso sin tener que reiniciar nada.",
        alt: [["flier", "A nivel 60, cambia Talentoso por Guía de campo y Viajero frecuente."]] }
    },
    cazador: {
      bm: { few: [["thrill", 5]], many: [["rested", 5], ["talented", 5], ["thrill", 5], ["gourmand", 1]], own: 16, d: "17 de diciembre de 2026",
        why: "Emoción de la aventura y Talentoso te dan aguante y fuerza en el mundo abierto. La guía recomienda estos talentos, pero no dice en qué orden.",
        alt: [["harvest", "Si llevas Desuello y quieres más oro mientras subes."]] },
      mm: { few: [["thrill", 5]], many: [["rested", 5], ["talented", 5], ["thrill", 5], ["gourmand", 1]], own: 16, d: "17 de diciembre de 2026",
        why: "Puntería gasta mucho maná: Emoción de la aventura te devuelve una parte en cada muerte. La guía recomienda estos talentos, pero no dice en qué orden.",
        alt: [["harvest", "Si llevas Desuello y quieres más oro mientras subes."]] },
      sv: { few: [["thrill", 5]], many: [["rested", 5], ["talented", 5], ["thrill", 5], ["gourmand", 1]], own: 16, d: "17 de diciembre de 2026",
        why: "Emoción de la aventura y Talentoso te dan aguante y fuerza en el mundo abierto. La guía recomienda estos talentos, pero no dice en qué orden.",
        alt: [["harvest", "Si llevas Desuello y quieres más oro mientras subes."]] }
    },
    picaro: {
      asesinato: { few: [["thrill", 5]], many: [["rested", 5], ["talented", 5], ["thrill", 5], ["gourmand", 1]], own: 16, d: "27 de diciembre de 2026",
        why: "No tienes con qué curarte, y Emoción de la aventura te da algo. Talentoso es el mejor de todos, pero con un primer personaje cuesta llegar.", alt: [] },
      combate: { few: [["thrill", 5]], many: [["rested", 5], ["talented", 5], ["thrill", 5], ["gourmand", 1]], own: 16, d: "27 de diciembre de 2026",
        why: "No tienes con qué curarte, y Emoción de la aventura te da algo. Talentoso es el mejor de todos: adelanta Aluvión de acero, el talento que más se nota.", alt: [] },
      sutileza: { few: [["thrill", 5]], many: [["rested", 5], ["talented", 5], ["thrill", 5], ["gourmand", 1]], own: 16, d: "27 de diciembre de 2026",
        why: "No tienes con qué curarte, y Emoción de la aventura te da algo. Talentoso es el mejor de todos, pero con un primer personaje cuesta llegar.", alt: [] }
    },
    sacerdote: {
      disciplina: { few: [["rested", 5]], many: [["rested", 5], ["talented", 5], ["thrill", 5], ["gourmand", 1]], own: 15, d: "18 de noviembre de 2026",
        why: "La experiencia por descanso acelera mucho la subida, y Talentoso te da Penitencia antes. Emoción de la aventura te cura y te da maná tras cada muerte.", alt: [] },
      sagrado: { few: [["rested", 5]], many: [["rested", 5], ["talented", 5], ["quick", 2], ["thrill", 4]], own: 12, d: "9 de diciembre de 2026",
        why: "Bien descansado y Talentoso, y luego Este muerto está muy vivo: si caes en una mazmorra, vuelves a poner tus ventajas a todo el grupo sin gastar maná.",
        alt: [["alert", "En un reino JcJ, para ver venir a Pícaros y Druidas."]] },
      sombras: { few: [["rested", 5]], many: [["rested", 5], ["talented", 5], ["thrill", 5], ["quick", 1]], own: 16, d: "7 de diciembre de 2026",
        why: "Tus talentos importantes llegan tarde: con Talentoso, Forma de las Sombras sale a nivel 35. Emoción de la aventura reduce mucho las paradas a beber.",
        alt: [["alert", "En un reino JcJ, para ver venir a Pícaros y Druidas."]] }
    },
    chaman: {
      elemental: { few: [["thrill", 5]], many: [["rested", 5], ["talented", 5], ["thrill", 5], ["gourmand", 1]], own: 16, d: "5 de diciembre de 2026",
        why: "Tu rama arranca tarde: con Talentoso, sus dos grandes saltos llegan cinco niveles antes. Emoción de la aventura parece poco, pero te deja beber mucho menos.",
        alt: [["overtime", "Si subes profesiones. Según la guía, también ayuda a subir la habilidad con armas."]] },
      mejora: { few: [["rested", 5]], many: [["rested", 5], ["talented", 5], ["thrill", 5], ["gourmand", 1]], own: 15, d: "8 de diciembre de 2026",
        why: "Primero la experiencia por descanso, que abre Talentoso; después, talentos antes de tiempo y salud y maná en cada muerte.", alt: [] },
      restauracion: { few: [["rested", 5]], many: [["rested", 5], ["talented", 5], ["gourmand", 3], ["overtime", 3]], own: 16, d: "27 de diciembre de 2026",
        why: "Talentoso es el mejor con diferencia. Gastronomía mantiene el 5 % extra de experiencia de la comida, y Horas extra abarata las profesiones.", alt: [["thrill", "En vez de Horas extra, si haces misiones en solitario."]] }
    },
    mago: {
      arcano: { few: [["thrill", 5]], many: [["rested", 5], ["talented", 5], ["thrill", 5], ["gourmand", 1]], own: 10, d: "5 de diciembre de 2026",
        why: "Si haces misiones a buen ritmo, Emoción de la aventura te devuelve maná en cada muerte. Con más de 5 puntos, Bien descansado abre Talentoso.",
        alt: [["rested", "De primeras, si subes con calma y dejas el personaje descansando."], ["harvest", "Si recolectas para ganar oro."], ["overtime", "Si prefieres subir antes las profesiones."]] },
      fuego: { few: [["thrill", 5]], many: [["rested", 5], ["talented", 5], ["thrill", 5], ["gourmand", 1]], own: 10, d: "5 de diciembre de 2026",
        why: "Si haces misiones a buen ritmo, Emoción de la aventura te devuelve maná en cada muerte. Con más de 5 puntos, Bien descansado abre Talentoso.",
        alt: [["rested", "De primeras, si subes con calma y dejas el personaje descansando."], ["harvest", "Si recolectas para ganar oro."], ["overtime", "Si prefieres subir antes las profesiones."]] },
      escarcha: { few: [["thrill", 5]], many: [["rested", 5], ["talented", 5], ["thrill", 5], ["gourmand", 1]], own: 10, d: "15 de diciembre de 2026",
        why: "Si haces misiones a buen ritmo, Emoción de la aventura te devuelve maná en cada muerte. Talentoso adelanta los talentos con los que matas a los inmunes a la Escarcha.",
        alt: [["rested", "De primeras, si subes con calma y dejas el personaje descansando."], ["harvest", "Si recolectas para ganar oro."], ["overtime", "Si prefieres subir antes las profesiones."]] }
    },
    brujo: {
      afliccion: { few: [["thrill", 5]], many: [["rested", 5], ["talented", 5], ["thrill", 5], ["gourmand", 1]], own: 10, d: "22 de diciembre de 2026",
        why: "Encadenas muertes, y cada una te devuelve salud y maná. Talentoso pide 10 puntos en total: con un primer personaje cuesta llegar.",
        alt: [["rested", "De primeras, si subes despacio y tiras de descanso."], ["harvest", "Si recolectas para ganar oro."], ["overtime", "Si quieres subir antes las profesiones."]] },
      demonologia: { few: [["thrill", 5]], many: [["rested", 5], ["talented", 5], ["thrill", 5], ["gourmand", 1]], own: 10, d: "22 de diciembre de 2026",
        why: "Si haces misiones a buen ritmo, cada muerte te devuelve salud y maná. Talentoso pide 10 puntos en total: con un primer personaje cuesta llegar.",
        alt: [["rested", "De primeras, si subes despacio y tiras de descanso."], ["harvest", "Si recolectas para ganar oro."], ["overtime", "Si quieres subir antes las profesiones."]] },
      destruccion: { few: [["thrill", 5]], many: [["rested", 5], ["talented", 5], ["thrill", 5], ["gourmand", 1]], own: 10, d: "22 de diciembre de 2026",
        why: "Si haces misiones a buen ritmo, cada muerte te devuelve salud y maná. Talentoso pide 10 puntos en total: con un primer personaje cuesta llegar.",
        alt: [["rested", "De primeras, si subes despacio y tiras de descanso."], ["harvest", "Si recolectas para ganar oro."], ["overtime", "Si quieres subir antes las profesiones."]] }
    },
    druida: {
      equilibrio: { few: [["gourmand", 3], ["thrill", 2]], many: [["rested", 5], ["talented", 5], ["gourmand", 3], ["thrill", 3]], own: 10, d: "19 de diciembre de 2026",
        why: "Para un primer personaje a buen ritmo, Gastronomía y Emoción de la aventura son lo más fuerte. Talentoso compensa del segundo en adelante.",
        alt: [["rested", "De primeras, si alternas varios personajes."], ["harvest", "Con Horas extra, si vas a por las profesiones."], ["flier", "Si viajas mucho entre zonas."]] },
      feral: { few: [["gourmand", 3], ["thrill", 2]], many: [["rested", 5], ["talented", 5], ["gourmand", 3], ["thrill", 3]], own: 13, d: "2 de diciembre de 2026",
        why: "Si no vas a pasar de 5 puntos, Gastronomía: el 5 % extra de experiencia de la comida dura el doble. Si vas a pasar, directo a Talentoso y después Gastronomía.",
        alt: [["overtime", "Si subes profesiones."]] },
      feraltanque: { few: [["thrill", 5]], many: [["rested", 5], ["talented", 5], ["thrill", 5], ["gourmand", 1]], own: 15, d: "7 de diciembre de 2026",
        why: "Emoción de la aventura reduce mucho las paradas en solitario. Con más de 5 puntos, talentos antes de tiempo, y luego vuelves a ella.", alt: [] },
      restauracion: { few: [["rested", 5]], many: [["rested", 5], ["talented", 5], ["gourmand", 3], ["quick", 2], ["permanence", 1]], own: 16, d: "13 de diciembre de 2026",
        why: "Bien descansado y Talentoso son lo que más acelera la subida. El resto alarga tus ventajas y te ayuda a recuperarte de una muerte.",
        alt: [["overtime", "Si llevas una profesión al día con tu nivel."]] }
    }
  }
};
