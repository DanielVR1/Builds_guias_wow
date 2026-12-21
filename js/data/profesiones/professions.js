/*
 * Profesiones de WoW: Forever: textos, recetas destacadas, zonas, acampada, Legado y Favor del mercader.
 * Las rutas 1–300, la lista de la compra, los instructores y el diccionario de objetos están en prof-rutas.js.
 *
 * Fuentes (textos propios, datos contrastados el 19 de diciembre de 2026):
 *   ConquestCapped  rutas, instructores, recetas nuevas, zonas y Legado (guías del 6 al 18 de diciembre de 2026)
 *   Wowhead Forever parejas por clase, encargos de artesanos y nombres oficiales en español
 *   Icy Veins       acampada y de dónde sale cada plano (4 de diciembre de 2026)
 *   Forever Hispano nombres en español y colores de las recetas
 *
 * Formato:
 *   @{English name}        dentro de cualquier texto pinta el objeto con su icono y su nombre en español.
 *   @{English name|texto}  lo mismo, con otro texto visible. La clave tiene que existir en WF.profItems.
 *   Los nombres de personajes van en inglés si no hay traducción contrastada.
 */
window.WF = window.WF || {};

WF.profs = {
  updated: "19 de diciembre de 2026",

  groups: [["fabricacion", "Fabricación"], ["recoleccion", "Recolección"], ["secundaria", "Secundarias"]],

  /* Rangos: nombre, desde, hasta, habilidad necesaria, nivel de personaje, coste o forma de aprenderlo. */
  ranks: {
    fabricacion: [["Aprendiz", 1, 75, 0, 0, ""], ["Oficial", 75, 150, 50, 10, "5 de plata"], ["Experto", 150, 225, 125, 20, "50 de plata"], ["Artesano", 225, 300, 200, 35, "5 de oro"]],
    recoleccion: [["Aprendiz", 1, 75, 0, 0, "10 de cobre"], ["Oficial", 75, 150, 50, 0, "5 de plata"], ["Experto", 150, 225, 125, 10, "50 de plata"], ["Artesano", 225, 300, 200, 25, "5 de oro"]],
    cocina: [["Aprendiz", 1, 75, 0, 0, ""], ["Oficial", 75, 150, 50, 10, ""], ["Experto", 150, 225, 125, 0, "Libro @{Expert Cookbook}, 1 de oro aprox."], ["Artesano", 225, 300, 225, 35, "Misión «Clamlette Surprise» (Gadgetzan)"]],
    auxilios: [["Aprendiz", 1, 75, 0, 0, ""], ["Oficial", 75, 150, 50, 0, ""], ["Experto", 150, 225, 125, 0, "Libro @{Expert First Aid - Under Wraps}"], ["Artesano", 225, 300, 225, 35, "Misión «Triage»"]],
    pesca: [["Aprendiz", 1, 75, 0, 0, ""], ["Oficial", 75, 150, 50, 0, ""], ["Experto", 150, 225, 125, 20, "Libro @{Expert Fishing - The Bass and You}"], ["Artesano", 225, 300, 225, 35, "Misión «Nat Pagle, Angler Extreme»"]]
  },

  order: ["alquimia", "herreria", "encantamiento", "ingenieria", "peleteria", "sastreria", "herboristeria", "mineria", "desuello", "cocina", "auxilios", "pesca"],

  list: {

    /* ==================== FABRICACIÓN ==================== */

    alquimia: {
      n: "Alquimia", en: "Alchemy", i: "trade_alchemy", type: "fabricacion",
      summary: "Elixires, frascos, pociones de maná y transmutaciones.",
      who: "Sanadores, lanzadores con poco maná y cualquiera que quiera llegar a banda con sus propios consumibles.",
      pair: "Herboristería: las hierbas son casi todo el coste de la ruta.",
      end: "Frascos, elixires, pociones de maná y la transmutación de @{Legionite Bar}.",
      changes: [
        "Las seis pociones de curación clásicas han pasado a Primeros auxilios.",
        "A cambio tienes pociones de sanación descoloridas: curan más, pero te devuelven el 75 % como daño de veneno o enfermedad.",
        "72 recetas nuevas. 29 se compran con Favor del mercader."
      ],
      how: [
        { r: "1–75", t: "Sube con @{Elixir of Minor Defense} hasta 55 y @{Minor Mana Potion} hasta 65. Las dos hierbas del principio crecen en todas las zonas iniciales." },
        { r: "75–150", t: "@{Elixir of Minor Fortitude} hasta 90, @{Elixir of Wisdom} hasta 120 y @{Lesser Mana Potion} hasta 130. Cada @{Fire Oil} da dos unidades: guarda 30 para el paso siguiente." },
        { r: "150–225", t: "Si el pargo de Fuego está caro, sustituye los dos pasos del aceite por más @{Lesser Mana Potion}. Compra la receta de @{Great Rage Potion} antes de llegar a 195." },
        { r: "225–300", t: "El @{Elixir of Greater Intellect} y el @{Stonescale Oil} preparan el tramo final: 47 @{Elixir of Greater Defense} hasta 300." }
      ],
      buy: [
        ["Recipe: Great Rage Potion", 175, "Ulthir, Darnassus", "Hagrus, Orgrimmar", "20 s"],
        ["Recipe: Elixir of Superior Defense", 265, "Soolie Berryfizz, Forjaz (66.4, 54.4)", "Kor'geld, Orgrimmar (56.2, 34.2)", "1 g 30 s"],
        ["Recipe: Superior Mana Potion", 260, "Ulthir, Darnassus", "Algernon, Entrañas", "1 g 20 s", "Solo si te saltas el aceite de Escama Tormentosa."]
      ],
      buyNote: "La receta del elixir de defensa excelente enseña el elixir de defensa superior: cambia el nombre, pero es la misma.",
      fresh: [
        ["@{Major Frenzy Potion}", "290", "240 de Favor", "80 de poder de ataque durante 30 s. La única receta nueva que sube entre 290 y 300."],
        ["@{Major Mender's Potion} y @{Major Spellblasting Potion}", "280–285", "180 de Favor cada una", "Pociones de 30 s: 88 de sanación o 47 de daño con hechizos."],
        ["@{Elixir of the Grizzly}", "300", "240 de Favor", "25 de Fuerza y 2 % de crítico durante 1 hora."],
        ["@{Disorienting Smog Potion}", "180", "120 de Favor, Amistoso", "Se lanza al suelo y deja una nube."],
        ["@{Transmute: Legionite}", "275", "Sin confirmar", "Da @{Legionite Bar}, que piden 22 recetas nuevas. Reutilización: 47 horas."],
        ["@{Flask of Natural Aggression} y otros tres frascos naturales", "300", "Sin confirmar", "Su bonificación extra solo funciona en Monte Hyjal, Cima Hyjal y Barrow Deeps."],
        ["@{Lesser Discolored Healing Potion} a @{Superior Discolored Healing Potion}", "Automática", "Instructor", "Las pociones de sanación propias de la Alquimia."]
      ],
      camp: [["Mana Well", 20, "Maná cada 5 s. No se acumula con Bendición de sabiduría.", "Instructor"],
        ["Fermenter", 140, "Permite fabricar los componentes que piden fermentador.", "Rath'mael, Ruinas de Lordaeron"],
        ["Alchemy Laboratory", 300, "Imprescindible para fabricar frascos.", "Ras Frostwhisper, Scholomance (3 % aprox.)"]],
      tips: [
        "Compra los viales siempre al vendedor. En la ruta gastas unos 151 vacíos, 158 con plomo y 72 de cristal.",
        "Recoge @{Silverleaf} y @{Peacebloom} mientras haces misiones: cubren los primeros 70 puntos.",
        "Las pociones de ira se venden bien a Guerreros y Druidas.",
        "Guarda el Favor para recetas de nivel 300: son las que dan dinero.",
        "Lleva encima una @{Philosopher's Stone} para transmutar. La receta la vende Pestlezugg en Gadgetzan."
      ]
    },

    herreria: {
      n: "Herrería", en: "Blacksmithing", i: "trade_blacksmithing", type: "fabricacion",
      summary: "Armaduras de placas y malla, armas, piedras de afilar y llaves.",
      who: "Guerreros y Paladines que llevan placas, Chamanes que llevan malla y quien quiera un arma fabricada.",
      pair: "Minería: fundir tus propios lingotes quita la mayor parte del coste.",
      end: "Piezas de conjunto de banda, armas de especialización y piedras de afilar.",
      changes: [
        "197 recetas nuevas, 61 de ellas por Favor del mercader.",
        "Las mejores piezas nuevas se ligan al recogerlas: solo las puede llevar quien las fabrica.",
        "Hay placas y malla con daño con hechizos para ramas híbridas, como las @{Crusader's Boots}.",
        "Varias recetas piden @{Sandpaper}, que fabrica la Ingeniería."
      ],
      how: [
        { r: "1–75", t: "Afila hasta 35 y fabrica las 60 @{Rough Grinding Stone}: las gastas en las botas de bronce." },
        { r: "75–150", t: "Las @{Bronze Shortsword} te llevan de 95 a 140. Necesitas 200 de @{Weak Flux}, siempre del vendedor. Aprende Experto a 125." },
        { r: "150–225", t: "@{Green Iron Bracers} hasta 177, llaves hasta 185 y @{Heavy Mithril Axe} hasta 215. El siguiente paso solo lo enseña Brikk Keencraft, en Bahía del Botín: aprovecha el viaje para aprender Artesano." },
        { r: "225–300", t: "Todo lo que queda sale de diseños de la casa de subastas. Es el tramo caro: con Minería se lleva mucho mejor." }
      ],
      buy: [
        ["Plans: Dazzling Mithril Rapier", 238, "Casa de subastas", "Casa de subastas", "Variable"],
        ["Plans: Runed Mithril Hammer", 252, "Casa de subastas", "Casa de subastas", "Variable"],
        ["Plans: Radiant Breastplate", 257, "Casa de subastas", "Casa de subastas", "Variable"],
        ["Plans: Radiant Gloves", 270, "Casa de subastas", "Casa de subastas", "Variable"],
        ["Plans: Radiant Leggings", 280, "Casa de subastas", "Casa de subastas", "Variable"]
      ],
      buyNote: "La habilidad es la del paso de la ruta en que usas cada diseño.",
      fresh: [
        ["@{Veteran's Silvered Chain Helm} y otros cuatro yelmos", "95", "30 de Favor", "Yelmos azules de nivel 20 para placas y malla."],
        ["@{Crusader's Boots}", "85", "30 de Favor", "Malla con Fuerza, Aguante y hasta 6 de daño con hechizos y sanación. Nivel 17."],
        ["@{Officer's Belt} y otros tres cinturones", "150", "Instructor, sin confirmar", "Entre los mejores cinturones de nivel 30."],
        ["@{Officer's Pauldrons}", "210", "60 de Favor", "Hombreras de placas de nivel 42: 13 de Fuerza, 8 de Agilidad y 10 de Aguante."],
        ["@{Thorium Cestus} y @{Thorium Greatmace}", "250", "90 de Favor", "De las mejores armas de nivel 50 para varias ramas."],
        ["@{Enriched Thorium Helm}, @{Enriched Thorium Breastplate} y @{Legionite Glaive}", "300", "120 de Favor", "El escalón más alto del Favor, para nivel 57 y 58."],
        ["@{Azure Skyforged Helm} y las demás piezas cieloforjadas", "50–175", "Vayn Moongaze, Archmage Alvareaux o Sutara Plainstalker", "Azules de leveo que se ligan al equipar, sin gastar Favor."],
        ["20 piezas de conjunto para Guerrero y Paladín", "300", "Aisarra Nightmeadow, Monte Hyjal", "Cada pieza pide 3 de @{Malleable Essence of Nature}."]
      ],
      specs: {
        req: "Nivel 40 y Herrería 200. No hace falta para llegar a 300.",
        rows: [
          ["Forjador de armaduras", "Grumnus Steelshaper, Forjaz", "Okothos Ironrager, Orgrimmar", "4 × @{Ornate Mithril Helm}, 2 × @{Ornate Mithril Boots} y 1 × @{Ornate Mithril Breastplate}", "@{Lionheart Helm}, @{Titanic Leggings} y @{Enchanted Thorium Breastplate}. Para quien quiere sus propias placas."],
          ["Forjador de armas", "Ironus Coldsteel, Forjaz", "Borgosh Corebender, Orgrimmar", "4 × @{Moonsteel Broadsword}, 4 × @{Massive Iron Axe}, 2 × @{Heavy Mithril Axe} y 2 × @{Big Black Mace}", "@{Heartseeker}, @{Blackfury} y @{Dark Iron Pulverizer}. Abre las tres maestrías."]
        ],
        note: "Maestrías del forjador de armas: espadas (@{Arcanite Champion}, @{Sageblade}), martillos (@{Persuader}, @{Enchanted Battlehammer}) y hachas (@{Arcanite Reaper}, @{Nightfall})."
      },
      camp: [["Sharpening Wheel", 20, "De 6 a 34 de Fuerza según tu nivel. No se acumula con Tótem de fuerza de la tierra.", "Instructor"],
        ["Anvil", 140, "Un yunque de verdad donde acampes.", "Gilnid, Minas de la Muerte"],
        ["Master Forge", 300, "Forja para las recetas que la piden.", "Golem Lord Argelmach, Profundidades de Roca Negra (4 % aprox.)"]],
      tips: [
        "Compra un @{Blacksmith Hammer} antes de empezar.",
        "El @{Green Dye} lo venden los suministros de sastrería y peletería, no todos los de herrería.",
        "Sube Minería antes o a la vez: fundiendo llegas tú solo a 185.",
        "Es una profesión para equiparte, más que para ganar oro: casi todo lo bueno se liga al recogerlo."
      ]
    },

    encantamiento: {
      n: "Encantamiento", en: "Enchanting", i: "trade_engraving", type: "fabricacion",
      summary: "Encantamientos, varitas, bastones, orbes y reliquias de clase. Desencanta lo que te sobra.",
      who: "Quien quiera encantar su propio equipo y los lanzadores que se fabrican bastones, orbes y varitas.",
      pair: "Sastrería: desencantas la tela que fabricas y subes las dos a la vez.",
      end: "Encantamientos, reliquias de clase y la @{Malleable Essence of Nature} que piden las piezas de banda.",
      changes: [
        "63 recetas nuevas; más de la mitad, por Favor del mercader.",
        "Ahora también fabrica bastones, orbes, varitas, abalorios y reliquias para Druida, Paladín y Chamán.",
        "El @{Arcane Salvager} de la acampada da más materiales al desencantar."
      ],
      how: [
        { r: "1–75", t: "Empieza por la @{Runed Copper Rod}: sin ella no puedes encantar. Desencantar también da puntos hasta 20." },
        { r: "75–150", t: "Absorción menor en el torso hasta 99 y protección menor en la capa hasta 130. Pide o compra una @{Silver Rod} para la vara siguiente." },
        { r: "150–225", t: "Encanta siempre los mismos brazales, botas y pechera: no hace falta comprar piezas nuevas." },
        { r: "225–300", t: "Artesano solo lo enseña Annora, dentro de Uldaman. Entra por la puerta trasera (65.3, 42.6) y limpia su sala con ayuda." }
      ],
      buy: [
        ["Formula: Enchant Shield - Greater Stamina", 265, "Mythrin'dir, Darnassus (61, 17.4)", "Daniel Bartlett, Entrañas (64, 38.8)", "1 g 7 s – 1 g 26 s", "Existencias limitadas: pasa a mirar de camino."]
      ],
      fresh: [
        ["@{Glimmering Staff}, @{Soulstaff}, @{Orb of Mystic Insight} y @{Orb of Souls}", "140", "45 de Favor", "Bastones de nivel 25 con 34 de poder con hechizos y dos orbes de mano izquierda."],
        ["@{Dreamstaff} y @{Radiant Staff}", "220", "120 de Favor", "Bastones de nivel 45. El primero suma 105 de sanación y 35 de daño."],
        ["@{Brilliant Wand}", "275", "180 de Favor", "Varita de nivel 55: de 50 a 93 de daño de Fuego."],
        ["@{Idol of the Dream}, @{Libram of Holy Alacrity} y @{Totem of Thunder}", "300", "240 de Favor", "Reliquias para Druida, Paladín y Chamán."],
        ["@{Frozen Heart of the Mountain}", "265", "Mor Grayhoof, Cumbre de Roca Negra (17 % aprox.)", "El mejor abalorio de nivel 50 para 19 de las 27 ramas."],
        ["@{Molten Heart of the Mountain} y @{Dormant Heart of the Mountain}", "265", "Pyroguard Emberseer y Mother Smolderweb, Cumbre de Roca Negra", "Las otras dos versiones del abalorio."]
      ],
      tables: [{
        t: "Qué sale al desencantar", lead: "Según el nivel del objeto que rompes.",
        cols: ["Nivel de objeto", "Polvo", "Esencia"],
        rows: [["5–15", "@{Strange Dust}", "@{Lesser Magic Essence}"], ["16–20", "@{Strange Dust}", "@{Greater Magic Essence}"], ["21–25", "@{Strange Dust}", "@{Lesser Astral Essence}"],
          ["26–30", "@{Soul Dust}", "@{Greater Astral Essence}"], ["31–35", "@{Soul Dust}", "@{Lesser Mystic Essence}"], ["36–40", "@{Vision Dust}", "@{Greater Mystic Essence}"],
          ["41–45", "@{Vision Dust}", "@{Lesser Nether Essence}"], ["46–50", "@{Dream Dust}", "@{Greater Nether Essence}"], ["51–55", "@{Dream Dust}", "@{Lesser Eternal Essence}"], ["56–65", "@{Illusion Dust}", "@{Greater Eternal Essence}"]]
      }],
      camp: [["Enchanted Lute", 20, "Armadura, estadísticas y resistencias. No se acumula con Marca de lo Salvaje.", "Instructor"],
        ["Arcane Salvager", 140, "Más materiales al desencantar, también para encantadores con poca habilidad.", "Shade of the Archmage, Ciudad de Dalaran (7 % aprox.), o Charlga, Horado Rajacieno (6 % aprox.)"],
        ["Arcane Forge", 300, "Para las recetas que piden forja Arcana.", "Nanaya, Terraza del Modelador (4 % aprox.)"]],
      tips: [
        "Desencanta todos los objetos verdes que encuentres en vez de venderlos: valen más en polvo.",
        "Las varas de metal las hace la Herrería. Encárgalas pronto o búscalas en la casa de subastas.",
        "A 75 ya fabricas la @{Lesser Magic Wand}: ideal para un personaje nuevo de nivel 5.",
        "La @{Runed Arcanite Rod} no hace falta para llegar a 300, pero sí para la mayoría de encantamientos de ese nivel."
      ]
    },

    ingenieria: {
      n: "Ingeniería", en: "Engineering", i: "trade_engineering", type: "fabricacion",
      summary: "Bombas, miras, munición, gafas y artilugios.",
      who: "Cazadores, que se fabrican miras y munición, y quien disfrute con bombas y cachivaches. Es la profesión del JcJ.",
      pair: "Minería: lingotes y piedra son casi todo el coste.",
      end: "Bombas, miras, abalorios como la @{Emergency Field Cloak} y munición para Cazadores.",
      changes: [
        "77 recetas nuevas, 28 por Favor del mercader.",
        "El @{Sandpaper} es un componente nuevo que piden 25 recetas de Herrería: se vende solo.",
        "La munición de banda (@{Swiftstrike Shot} y @{Swiftfeather Arrow}) ya no se liga al recogerla."
      ],
      how: [
        { r: "1–75", t: "Fabrica toda la @{Rough Blasting Powder} y todos los tornillos que marca la ruta: se gastan después. A 50 hazte la @{Arclight Spanner} y no la tires." },
        { r: "75–150", t: "Pólvora burda, dinamita y tubos de bronce. Guarda 10 @{Bronze Tube} para las miras." },
        { r: "150–225", t: "A 194 fabrica el @{Gyromatic Micro-Adjustor}, tu segunda herramienta fija. Con 200 de habilidad y nivel 30 ya puedes especializarte." },
        { r: "225–300", t: "@{Thorium Widget} de 260 a 285 y @{Thorium Shells} hasta 300: son los dos esquemas que debes comprar." }
      ],
      buy: [
        ["Schematic: Thorium Widget", 260, "Gearcutter Cogspinner, Forjaz (67.8, 43)", "Sovik, Orgrimmar (75, 24.4)", "1 g 26 s"],
        ["Schematic: Thorium Shells", 285, "Casa de subastas", "Casa de subastas", "Variable", "Si no aparece, aprende el @{Thorium Tube} con Xizzer Fizzbolt, en Vista Eterna (habilidad 275). Gasta 6 lingotes de torio por tubo."]
      ],
      fresh: [
        ["@{Floppy Goggles}, @{Bent Goggles}, @{Stuckbutton Goggles} y @{Dented Goggles}", "200", "180 de Favor", "Cascos de nivel 40 para tela, cuero, malla y placas, con efecto de catalejo."],
        ["@{Emergency Field Cloak}", "225", "270 de Favor", "Abalorio con 10 s de invisibilidad y 3 cargas."],
        ["@{Loot-A-Rang}", "275", "270 de Favor", "Recoge el botín de un cadáver cercano."],
        ["@{Gnomish Poultryizer}", "300", "360 de Favor", "Convierte al objetivo en gallina durante 15 s."],
        ["@{Dimensional Transporter - Mt. Hyjal}", "300", "Pexmit, 10 g", "Te lleva a Monte Hyjal. Reutilización: 4 horas."],
        ["@{Hyper Deluxe Sniper Rifle Mk XVII} y @{SAF-T Ultra Precision Scope}", "300", "Sin confirmar", "Arma épica y mira con 2 % de crítico. Piden @{Legionite Bar}."],
        ["@{Swiftstrike Shot} y @{Swiftfeather Arrow}", "300", "Aún no disponible", "Munición de nivel 60. Se espera con las bandas."]
      ],
      specs: {
        req: "Nivel 30 e Ingeniería 200. Cada una enseña 11 recetas propias. Para cambiar hay que olvidar la profesión.",
        rows: [
          ["Ingeniería gnómica", "Tinkmaster Overspark, Forjaz", "Oglethorpe Obnoticus, Bahía del Botín", "6 × @{Mithril Tube}, 1 × @{Accurate Scope} y 2 × @{Advanced Target Dummy}", "@{Gnomish Battle Chicken}, rayos y transportador. Para utilidad y diversión."],
          ["Ingeniería goblin", "Nixx Sprocketspring, Gadgetzan", "Nixx Sprocketspring, Gadgetzan", "20 × @{Big Iron Bomb}, 20 × @{Solid Dynamite} y 5 × @{Explosive Sheep}", "@{Goblin Sapper Charge} y mortero. La habitual para JcJ y daño."]
        ]
      },
      camp: [["Reagent Bot", 20, "Un vendedor de componentes en la hoguera.", "Instructor"],
        ["Repair Bot", 140, "Además, repara el equipo.", "Sneed, Minas de la Muerte"],
        ["Anarchist's Workbench", 300, "Para las recetas que piden ese banco de trabajo.", "Ezra Grimm, Stratholme (lado vivo)"]],
      tips: [
        "Compra el @{Blacksmith Hammer} y el @{Weak Flux} antes de empezar.",
        "Vende miras y munición a Cazadores, y papel de lija a Herreros.",
        "Los Gnomos tienen una racial que reduce un 20 % los fallos de los artilugios.",
        "La @{Iron Grenade} es para JcJ: en el vendedor solo dan 1 s 25 c."
      ]
    },

    peleteria: {
      n: "Peletería", en: "Leatherworking", i: "trade_leatherworking", type: "fabricacion",
      summary: "Armaduras de cuero y malla, complementos de armadura y tiendas de campaña.",
      who: "Pícaros, Druidas, Cazadores y Chamanes. Fabrica malla además de cuero.",
      pair: "Desuello: el cuero y los pellejos son casi todo el coste.",
      end: "Complementos de armadura y 36 piezas de conjunto para cuatro clases.",
      changes: [
        "La que más recetas gana: 271 nuevas, 80 por Favor del mercader.",
        "Seis piezas han venido de Herrería, como el @{Helm of the Great Chief} y la @{Invulnerable Mail}.",
        "Los pellejos curados se usan mucho más. El pellejo basto solo se cura en un @{Tanning Rack}.",
        "El @{Tanning Rack} pide ahora 125 de habilidad en lugar de 140."
      ],
      how: [
        { r: "1–75", t: "Capas cosidas a mano hasta 53 y pantalones en relieve hasta 95. Con Desuello, el cuero sale solo de tus misiones." },
        { r: "75–150", t: "Compra el patrón del @{Hillman's Belt} y enlaza con el @{Heavy Armor Kit}, que se vende muy bien." },
        { r: "150–225", t: "Hombreras, guantes y arnés hasta 195. Desde 210, los @{Nightscape Pants} solo los enseñan los instructores de Artesano." },
        { r: "225–300", t: "Todo son patrones de la casa de subastas. Cómpralos con tiempo: el de las @{Blue Suede Shoulders} cubre 30 puntos." }
      ],
      buy: [
        ["Pattern: Hillman's Belt", 95, "Casa de subastas", "Casa de subastas", "Variable"],
        ["Pattern: Big Voodoo Robe", 190, "Casa de subastas", "Casa de subastas", "Variable"],
        ["Pattern: Big Voodoo Pants", 215, "Casa de subastas", "Casa de subastas", "Variable"],
        ["Pattern: Tough Scorpid Leggings", 220, "Casa de subastas", "Casa de subastas", "Variable"],
        ["Pattern: Tooled Leather Boots", 240, "Casa de subastas", "Casa de subastas", "Variable"],
        ["Pattern: Blue Suede Shoulders", 260, "Casa de subastas", "Casa de subastas", "Variable"],
        ["Pattern: Tooled Leather Crown", 265, "Casa de subastas", "Casa de subastas", "Variable"],
        ["Pattern: Runic Leather Pants", 275, "Casa de subastas", "Casa de subastas", "Variable"]
      ],
      fresh: [
        ["@{Brawler's Leather Hood} y otras cinco caperuzas", "100", "30 de Favor", "Cascos azules de nivel 20. Es la primera opción de 7 ramas."],
        ["@{Mender's Leather Belt} y otros seis cinturones", "150", "Granny Finespindle, 21 s", "De los mejores cinturones de nivel 30, sin reputación."],
        ["@{Prowler's Leather Boots} y @{Skulker's Leather Boots}", "235", "90 de Favor", "Primera opción de nivel 50 para 3 ramas cada una."],
        ["@{Stalker's Mail Belt} y el resto de malla de acechador", "210–250", "60–90 de Favor", "Parte de los 24 patrones de malla nuevos."],
        ["@{Centaur Hoofwarmers}", "165", "Intendentes centauros de Desolace", "Botas de nivel 35: 4 de Agilidad y 10 de Aguante. Piden reputación y tótems."],
        ["36 piezas de conjunto para Druida, Chamán, Cazador y Pícaro", "300", "Aisarra Nightmeadow, Monte Hyjal", "Cada pieza pide 3 de @{Malleable Essence of Nature}."]
      ],
      specs: {
        req: "Nivel 40 y Peletería 225. Solo puedes tener una: para cambiar hay que olvidar la profesión.",
        rows: [
          ["Escamas de dragón", "Peter Galen, Azshara", "Thorkaf Dragoneye, Tierras Inhóspitas (62.5, 57.5)", "2 × @{Tough Scorpid Breastplate}, 2 × @{Tough Scorpid Gloves} y 10 × @{Worn Dragonscale}", "@{Black Dragonscale Breastplate} y @{Green Dragonscale Breastplate}. Para quien lleva malla."],
          ["Elemental", "Sarah Tanner, La Garganta de Fuego (63.4, 75.6)", "Brumn Winterhoof, Tierras Altas de Arathi (28.2, 45)", "2 de cada: @{Heart of Fire}, @{Globe of Water}, @{Core of Earth} y @{Breath of Wind}", "@{Stormshroud Armor}, @{Volcanic Breastplate} e @{Invulnerable Mail}."],
          ["Tribal", "Caryssia Moonhunter, Feralas (89.4, 46.4)", "Se'Jib, Vega de Tuercespina (36.5, 34.1)", "@{Wild Leather Vest} y @{Wild Leather Helmet}", "@{Devilsaur Gauntlets}, @{Devilsaur Leggings} y @{Warbear Harness}. La de daño físico en cuero."]
        ]
      },
      camp: [["Camp Tent", 20, "Descanso: hasta un 5 % de nivel, una vez por hora.", "Instructor"],
        ["Tanning Rack", 125, "Para los componentes que piden bastidor. También se vende hecho en la casa de subastas.", "Razorclaw the Butcher, Castillo de Colmillo Oscuro (1 de cada 13)"],
        ["Sewing Machine", 300, "Para las recetas avanzadas.", "Vectus, Scholomance"]],
      tips: [
        "Desuella todo lo que mates: el cuero del 1 al 40 cubre casi toda la ruta hasta 225.",
        "Compra ya hechos el cuero medio, el grueso y los pellejos curados. Fabricarlos da puntos que descuadran la ruta.",
        "Gasta tu primer Favor en los complementos de armadura nuevos (poder de ataque o con hechizos): valen para cualquier pieza.",
        "Pon la @{Camp Tent} antes de desconectar en campo abierto: suma experiencia de descanso."
      ]
    },

    sastreria: {
      n: "Sastrería", en: "Tailoring", i: "trade_tailoring", type: "fabricacion",
      summary: "Armaduras de tela y bolsas. No necesita profesión de recolección.",
      who: "Magos, Brujos y Sacerdotes.",
      pair: "Encantamiento: rompe lo que coses y aprovecha los materiales.",
      end: "Bolsas como la @{Red Mageweave Bag} y la @{Bottomless Reagent Bag}, y 16 piezas de conjunto para lanzadores.",
      changes: [
        "180 recetas nuevas, 67 por Favor del mercader.",
        "Ocho bolsas de componentes, de 5 a 300 de habilidad. Varias piden tintes de Alquimia.",
        "Los conjuntos baratos de lanzador cubren los niveles 20, 30, 40 y 50."
      ],
      how: [
        { r: "1–75", t: "@{Simple Linen Pants} hasta 56 y @{Simple Kilt} hasta 104. Son tan baratos que compensa seguir aunque se pongan verdes." },
        { r: "75–150", t: "Hombreras de lana, caperuza azur y camisa blanca. Todo lo enseña el instructor. Aprende Experto a 125." },
        { r: "150–225", t: "Jubón carmesí, leotardos negros y @{Mageweave Bag}, que además se vende. Aprende Artesano antes de 223." },
        { r: "225–300", t: "Paño rúnico hasta el final: necesitas tres patrones de la casa de subastas y 581 madejas." }
      ],
      buy: [
        ["Pattern: Red Mageweave Headband", 213, "Casa de subastas", "Casa de subastas", "Variable"],
        ["Pattern: Brightcloth Cloak", 234, "Casa de subastas", "Casa de subastas", "Variable"],
        ["Pattern: Runecloth Headband", 255, "Casa de subastas", "Casa de subastas", "Variable"],
        ["Pattern: Runecloth Shoulders", 277, "Casa de subastas", "Casa de subastas", "Variable"]
      ],
      buyNote: "La habilidad es la del paso de la ruta en que usas cada patrón.",
      fresh: [
        ["@{Pristine Circlet}, @{Pristine Sash} y cinco conjuntos más", "60–125", "30 de Favor", "Conjuntos de nivel 20: los mejores para lanzadores a 20 y 30."],
        ["@{Gilded Slippers}", "140", "Instructor", "Pies de nivel 30, de los mejores."],
        ["@{Earthen Silk Slippers}", "140–235", "Trols Secacorteza, Tierras Altas de Arathi (1 % aprox.)", "Pies de nivel 40."],
        ["@{Gilded Sandals}", "235", "90 de Favor", "Pies de nivel 50."],
        ["@{Linen Reagent Bag} a @{Bottomless Reagent Bag}", "5–300", "Vendedores, 60 de Favor y botín", "La última cae de Venom Belcher, en Stratholme (4 % aprox.)."],
        ["@{Swarmtender's Gloves}", "285–295", "Mishta, Silithus, 7 g 50 s", "Azul con resistencia a la Naturaleza que se liga al equipar."],
        ["@{Robes of Fiery Devastation} y @{Felblood Soul Bag}", "300", "Sin confirmar", "Épicos de nivel 60 que se ligan al equipar."],
        ["16 piezas de conjunto para Brujo, Mago y Sacerdote", "300", "Aisarra Nightmeadow, Monte Hyjal", "Cada pieza pide 3 de @{Malleable Essence of Nature}."]
      ],
      camp: [["Faction Banner", 20, "Espíritu. No se acumula con Espíritu divino.", "Instructor"],
        ["Spinning Wheel", 140, "Para los componentes que piden rueca.", "Unstable Sentinel, Ciudad de Dalaran"],
        ["Loom", 300, "Para las recetas que piden telar.", "Baroness Anastari, Stratholme (lado no-muerto)"]],
      tips: [
        "Compra madejas, no tela: tejerlas da puntos que te sacan de la ruta. La excepción es el paño rúnico, que a esas alturas ya no da habilidad (5 paños por madeja).",
        "Hilos y tintes, siempre del vendedor.",
        "Las bolsas son el negocio: la roja de paño mágico tiene 14 casillas y gasta 5 madejas.",
        "Guarda la tela de los humanoides: también la piden los Primeros auxilios."
      ]
    },

    /* ==================== RECOLECCIÓN ==================== */

    herboristeria: {
      n: "Herboristería", en: "Herbalism", i: "spell_nature_naturetouchgrow", type: "recoleccion",
      summary: "Hierbas, semillas y materiales escasos. De las mejores para ganar oro.",
      who: "Quien vaya a ser alquimista o quiera oro desde el primer día. Los Tauren le sacan más partido.",
      pair: "Alquimia. Para ganar oro, Desuello.",
      end: "Hierbas para frascos, incluidas tres nuevas: @{Marefoil}, @{Demonsage} y @{Death Lotus}.",
      changes: [
        "Los nodos pueden soltar semillas y materiales escasos: @{Frilled Lichen}, @{Rosecap} y @{Stranglevine}.",
        "Desde el 17 de diciembre, los nodos dan de media el doble de hierbas.",
        "Las hierbas sirven también para las pociones de curación de Primeros auxilios y para seis tés de Cocina.",
        "Las dos bolsas grandes crecen: @{Cenarion Herb Bag} a 26 casillas y @{Satchel of Cenarius} a 32."
      ],
      route: [
        [1, 50, "Mulgore, Claros de Tirisfal, Durotar", "Teldrassil, Bosque de Elwynn, Dun Morogh", "Zephras Isle", "@{Peacebloom}, @{Silverleaf} y, desde 15, @{Earthroot}"],
        [50, 100, "Bosque de Argénteos", "Costa Oscura, Loch Modan, Los Humedales, Páramos de Poniente", "Los Baldíos, Vallefresno", "@{Mageroyal} (50), @{Briarthorn} (70), @{Stranglekelp} (85, bajo el agua)"],
        [100, 150, "", "Los Humedales, Bosque del Ocaso", "Sierra Espolón, Laderas de Trabalomas, Vega de Tuercespina, Vallefresno", "@{Bruiseweed} (100), @{Wild Steelbloom} (115), @{Grave Moss} (120), @{Kingsblood} (125)"],
        [150, 205, "", "", "Vega de Tuercespina, Tierras Altas de Arathi, Marjal Revolcafango, Pantano de las Penas, Montañas de Alterac", "@{Liferoot} (150), @{Fadeleaf} (160), @{Goldthorn} (170), @{Khadgar's Whisker} (185), @{Wintersbite} (195)"],
        [205, 250, "", "", "Tierras del Interior, Feralas, Azshara, Tanaris, La Garganta de Fuego", "@{Firebloom} (205), @{Purple Lotus} (210), @{Arthas' Tears} (220), @{Sungrass} (230), @{Blindweed} (235), @{Ghost Mushroom} (245)"],
        [250, 300, "", "", "Tierras de la Peste del Este, Frondavil, Cuna del Invierno, Azshara, Cráter de Un'Goro", "@{Gromsblood} (250), @{Golden Sansam} (260), @{Dreamfoil} (270), @{Mountain Silversage} (280), @{Plaguebloom} (285), @{Icecap} (290), @{Black Lotus} (300)"]
      ],
      tables: [
        { t: "Todas las hierbas", lead: "Habilidad mínima para recogerlas y las zonas con más puntos de aparición, de más a menos.",
          cols: ["Hierba", "Habilidad", "Dónde abunda"], skill: 1,
          rows: [
            ["@{Peacebloom}", "1", "Zephras Isle, Mulgore, Claros de Tirisfal, Teldrassil"], ["@{Silverleaf}", "1", "Mulgore, Zephras Isle, Claros de Tirisfal, Bosque de Elwynn"],
            ["@{Earthroot}", "15", "Mulgore, Los Baldíos, Zephras Isle, Claros de Tirisfal"], ["@{Mageroyal}", "50", "Los Baldíos, Bosque de Argénteos, Loch Modan, Páramos de Poniente"],
            ["@{Briarthorn}", "70", "Los Baldíos, Bosque del Ocaso, Bosque de Argénteos, Montañas Crestagrana"], ["@{Stranglekelp}", "85", "Los Humedales, Vega de Tuercespina, Vallefresno, Desolace (bajo el agua)"],
            ["@{Bruiseweed}", "100", "Sierra Espolón, Los Baldíos, Vallefresno, Bosque del Ocaso"], ["@{Wild Steelbloom}", "115", "Vega de Tuercespina, Sierra Espolón, Tierras Altas de Arathi, Los Humedales"],
            ["@{Grave Moss}", "120", "Desolace, Bosque del Ocaso"], ["@{Kingsblood}", "125", "Vega de Tuercespina, Los Humedales, Laderas de Trabalomas, Vallefresno"],
            ["@{Liferoot}", "150", "Marjal Revolcafango, Vega de Tuercespina, Pantano de las Penas, Los Humedales"], ["@{Fadeleaf}", "160", "Marjal Revolcafango, Vega de Tuercespina, Tierras Altas de Arathi, Montañas de Alterac"],
            ["@{Goldthorn}", "170", "Vega de Tuercespina, Feralas, Tierras Altas de Arathi, Marjal Revolcafango"], ["@{Khadgar's Whisker}", "185", "Vega de Tuercespina, Feralas, Marjal Revolcafango, Tierras Altas de Arathi"],
            ["@{Wintersbite}", "195", "Montañas de Alterac (en la nieve)"], ["@{Firebloom}", "205", "Tanaris, La Garganta de Fuego, Las Tierras Devastadas, Tierras Inhóspitas"],
            ["@{Purple Lotus}", "210", "Azshara, Tierras del Interior, Feralas, Tanaris"], ["@{Arthas' Tears}", "220", "Tierras de la Peste del Este y del Oeste, Frondavil"],
            ["@{Sungrass}", "230", "Feralas, Azshara, Tierras del Interior, Cráter de Un'Goro"], ["@{Blindweed}", "235", "Pantano de las Penas, Cráter de Un'Goro"],
            ["@{Ghost Mushroom}", "245", "Tierras del Interior"], ["@{Gromsblood}", "250", "Frondavil, Las Tierras Devastadas, Desolace, Vallefresno"],
            ["@{Golden Sansam}", "260", "Azshara, Cráter de Un'Goro, Tierras de la Peste del Este, Frondavil"], ["@{Dreamfoil}", "270", "Azshara, Tierras de la Peste del Este, Cráter de Un'Goro, Frondavil"],
            ["@{Mountain Silversage}", "280", "Cuna del Invierno, Tierras de la Peste del Este, Azshara, Cráter de Un'Goro"], ["@{Plaguebloom}", "285", "Tierras de la Peste del Este y del Oeste, Frondavil"],
            ["@{Icecap}", "290", "Cuna del Invierno"], ["@{Black Lotus}", "300", "Las Estepas Ardientes, Silithus, Cuna del Invierno, Tierras de la Peste del Este"]
          ] },
        { t: "Semillas", lead: "Salen en torno al 1 % de los nodos. Se plantan en un invernadero y crecen en unos 8 minutos.",
          cols: ["Semilla", "Hierbas que la sueltan"],
          rows: [["@{Commonplace Herb Seeds}", "Flor de paz, hojaplata y raíz de tierra"], ["@{Uncommon Herb Seeds}", "De marregal a musgo de tumba, y alga estranguladora"],
            ["@{Unusual Herb Seeds}", "Vidarraíz, pálida, mostacho de Khadgar e invernalia"], ["@{Scarce Herb Seeds}", "De espina de oro a setelo. No entran en el hibridador."]] },
        { t: "Sube tu habilidad por encima de 300", lead: "Todo suma a la vez.",
          cols: ["Objeto", "Bonificación", "Cómo se consigue"],
          rows: [["@{Goldthorn Tea}", "+15 durante 15 min", "Cocina 175. Además, 5 % más de experiencia por muertes."], ["@{Herbalist's Gloves}", "+5", "Peletería 110. Guantes de cuero de nivel 22."],
            ["@{Enchant Gloves - Advanced Herbalism}", "+5", "Encantamiento 225"], ["@{Enchant Gloves - Herbalism}", "+2", "Encantamiento 145"]] }
      ],
      camp: [["Incense Candle", 20, "De 2 a 25 de Intelecto según tu nivel. No se acumula con Intelecto Arcano.", "Instructor"],
        ["Greenhouse", 140, "Planta semillas y recoge la hierba en la hoguera.", "Shadetooth, Excavación de los Humedales (7 % aprox.)"],
        ["Seed Hybridizer", 300, "Multiplica semillas o las combina en otras mejores.", "Tendris Warpwood, La Masacre este"]],
      tips: [
        "Aprende al lado de donde empiezas: hay un instructor de aprendiz en seis de las siete zonas iniciales.",
        "Una misión de tu zona inicial da a elegir un manual de recolección, que enseña la profesión sin instructor.",
        "Ten siempre activa la detección de hierbas. Solo rastrea una cosa a la vez: si también eres minero, tendrás que alternar.",
        "Con un Tauren, Cultivo duplica una hierba cercana y la recoges sin habilidad. Pide un nivel igual a la habilidad de la hierba entre 5.",
        "De 250 a 300, cualquier hierba tiene entre un 1 % y un 3 % de dar un @{Black Lotus}."
      ]
    },

    mineria: {
      n: "Minería", en: "Mining", i: "trade_mining", type: "recoleccion",
      summary: "Menas, piedra y gemas. También funde los lingotes.",
      who: "Quien vaya a ser herrero o ingeniero: Guerreros, Paladines y, a nivel 60, medio mundo.",
      pair: "Herrería mientras subes e Ingeniería a nivel 60.",
      end: "Lingotes de torio y de @{Heavy Thorium Bar}, que piden 42 recetas nuevas.",
      changes: [
        "Tres minerales escasos nuevos: @{Pyrite}, @{Bauxite} y @{Pitchblende}.",
        "Dos lingotes nuevos: @{Azerothium Bar} (275) y @{Heavy Thorium Bar} (300, en una fundición de magma).",
        "El hacha @{Rockslicer} de Rhahk'Zor (Minas de la Muerte) abre vetas de cobre a hierro sin saber Minería: 30 cargas."
      ],
      route: [
        [1, 65, "Durotar", "Bosque de Elwynn", "Los Baldíos, Zephras Isle", "@{Copper Ore}"],
        [65, 125, "", "Montañas Crestagrana", "Los Baldíos, Vallefresno, Las Mil Agujas, Laderas de Trabalomas", "@{Tin Ore} (65), @{Silver Ore} (75)"],
        [125, 175, "", "", "Tierras Altas de Arathi, Vega de Tuercespina, Desolace, Las Mil Agujas, Tierras Inhóspitas", "@{Iron Ore} (125), @{Gold Ore} (155)"],
        [175, 230, "", "", "Tierras del Interior, Tanaris, Azshara", "@{Mithril Ore} (175), @{Gold Ore} (155)"],
        [230, 275, "", "", "Las Estepas Ardientes, La Garganta de Fuego, Silithus, Cráter de Un'Goro, Cuna del Invierno", "@{Truesilver Ore} (230), @{Dark Iron Ore} (230), @{Thorium Ore} (245)"],
        [275, 300, "", "", "Silithus, Cuna del Invierno, Tierras de la Peste del Este, Azshara", "Veta de torio enriquecido (275)"]
      ],
      tables: [
        { t: "Vetas", lead: "Habilidad mínima, zonas con más vetas y qué más sueltan.",
          cols: ["Veta", "Habilidad", "Dónde abunda", "También da"], skill: 1,
          rows: [
            ["@{Copper Ore|Cobre}", "1", "Los Baldíos, Zephras Isle, Mulgore, Dun Morogh", "Piedra basta, malaquita, ojo de tigre, gema de las Sombras, pirita"],
            ["@{Tin Ore|Estaño}", "65", "Los Baldíos, Montañas Crestagrana, Vallefresno, Laderas de Trabalomas", "Piedra burda, ágata musgosa, jade, pirita"],
            ["@{Silver Ore|Plata}", "75", "Tierras Altas de Arathi, Las Mil Agujas, Los Baldíos, Laderas de Trabalomas", "Ágata musgosa, piedra lunar inferior, pirita"],
            ["@{Iron Ore|Hierro}", "125", "Tierras Altas de Arathi, Desolace, Vega de Tuercespina, Las Mil Agujas", "Piedra pesada, jade, citrino, aguamarina, pirita"],
            ["@{Gold Ore|Oro}", "155", "Tierras Altas de Arathi, Tierras Inhóspitas, Vega de Tuercespina, Tanaris", "Jade, citrino, aguamarina, rubí estrella, bauxita"],
            ["@{Mithril Ore|Mitril}", "175", "Tierras del Interior, Tanaris, Azshara, Desolace", "Piedra sólida, citrino, rubí estrella, bauxita"],
            ["@{Truesilver Ore|Veraplata}", "230", "Silithus, Cuna del Invierno, Tierras del Interior, Cráter de Un'Goro", "Citrino, aguamarina, rubí estrella"],
            ["@{Dark Iron Ore|Hierro Negro}", "230", "Las Estepas Ardientes, La Garganta de Fuego", "Sangre de la montaña, diamante negro"],
            ["@{Thorium Ore|Torio pequeño}", "245", "Cráter de Un'Goro, Silithus, Las Estepas Ardientes, Las Tierras Devastadas", "Piedra densa, zafiro azul, cristal Arcano"],
            ["@{Thorium Ore|Torio enriquecido}", "275", "Silithus, Cuna del Invierno, Tierras de la Peste del Este, Azshara", "Piedra densa, zafiro azul, cristal Arcano"],
            ["@{Heavy Thorium Ore}", "300", "Sin localizar en el mapa", ""]
          ] },
        { t: "Fundición", lead: "Fundir da habilidad hasta 185: aprovecha la plata desde 75, el hierro desde 125 y el oro desde 155. Después, solo suben las vetas.",
          cols: ["Lingote", "Habilidad", "Deja de subir", "Materiales", "Coste"], skill: 1,
          rows: [
            ["@{Copper Bar}", "1", "70", "1 × cobre", "Incluido"], ["@{Tin Bar}", "65", "75", "1 × estaño", "50 c"], ["@{Bronze Bar} (2)", "65", "115", "1 lingote de cobre y 1 de estaño", "2 s"],
            ["@{Silver Bar}", "75", "125", "1 × plata", "2 s"], ["@{Iron Bar}", "125", "140", "1 × hierro", "5 s"], ["@{Gold Bar}", "155", "185", "1 × oro", "25 s"],
            ["@{Steel Bar}", "165", "No sube", "1 lingote de hierro y 1 @{Coal}", "25 s"], ["@{Mithril Bar}", "175", "No sube", "1 × mitril", "50 s"],
            ["@{Truesilver Bar}", "230", "No sube", "1 × veraplata", "1 g"], ["@{Dark Iron Bar}", "230", "No sube", "8 × Hierro Negro, en la Forja Negra (Profundidades de Roca Negra)", "Misión"],
            ["@{Thorium Bar}", "250", "No sube", "1 × torio", "2 g"], ["@{Azerothium Bar}", "275", "No sube", "2 @{Pitchblende} y 1 @{Coal}", "5 g"],
            ["@{Heavy Thorium Bar}", "300", "315", "1 × mena de torio pesado, en una @{Molten Foundry}", "5 g"]
          ] },
        { t: "Herramientas y bonificaciones", lead: "El casco, la capa y el encantamiento avanzado se acumulan: +12.",
          cols: ["Objeto", "Bonificación", "Cómo se consigue"],
          rows: [["@{Mining Pick}", "Imprescindible", "Vendedores de suministros, 10 c"], ["@{Goblin Mining Helmet}", "+5", "Ingeniería 205"], ["@{Enchant Gloves - Advanced Mining}", "+5", "Encantamiento 215"],
            ["@{Miner's Cape}", "+2", "Miner Johnson, Minas de la Muerte"], ["@{Enchant Gloves - Mining}", "+2", "Encantamiento 145"], ["@{Apprentice's Mining Pack}", "4 casillas", "Vendedores de zonas iniciales y capitales, 26 c"]] }
      ],
      camp: [["Lodestone", 20, "De 12 a 90 de poder de ataque cuerpo a cuerpo según tu nivel. No se acumula con Bendición de poderío.", "Instructor"],
        ["Rock Garden", 140, "Va creando vetas comunes junto a la hoguera.", "Relic Guardian, Excavación de los Humedales (8 % aprox.)"],
        ["Molten Foundry", 300, "Única forma de fundir torio pesado.", "Ambassador Flamelash, Profundidades de Roca Negra"]],
      tips: [
        "Lleva siempre un @{Mining Pick}: ocupa un hueco, pero sin él no picas.",
        "Funde en las ventanas que suben habilidad y te ahorras horas de vetas.",
        "Los Enanos tienen Buscar tesoro, y la detección de minerales solo rastrea una cosa a la vez.",
        "Las cajas de suministros aceptan menas y lingotes: es Favor del mercader casi gratis mientras subes."
      ]
    },

    desuello: {
      n: "Desuello", en: "Skinning", i: "inv_misc_pelt_wolf_01", type: "recoleccion",
      summary: "Cuero, pellejos y escamas de las bestias que matas.",
      who: "Quien vaya a ser peletero y cualquiera que quiera oro sin desviarse de las misiones.",
      pair: "Peletería. Para ganar oro, Herboristería.",
      end: "Cuero de demosaurio, escamas de dragón, @{Fel Hide} y @{Pristine Scale}.",
      changes: [
        "Tres materiales escasos nuevos: @{Pristine Leather}, @{Pristine Hide} y @{Pristine Scale}.",
        "Los pellejos se usan muchísimo más: el ligero curado pasa de 10 recetas a 49.",
        "El @{Pristine Leather} entra en 126 recetas: guárdalo o véndelo bien."
      ],
      route: [
        [1, 50, "Durotar", "Bosque de Elwynn, Costa Oscura, Dun Morogh", "Los Baldíos, Zephras Isle", "Bestias de nivel 1 a 14"],
        [50, 100, "", "Montañas Crestagrana, Páramos de Poniente, Costa Oscura, Loch Modan", "Los Baldíos", "Bestias de nivel 15 a 19"],
        [100, 150, "", "Los Humedales, Bosque del Ocaso", "Laderas de Trabalomas, Las Mil Agujas, Vallefresno", "Bestias de nivel 20 a 29"],
        [150, 200, "", "", "Vega de Tuercespina, Laderas de Trabalomas, Las Mil Agujas, Montañas de Alterac, Tierras Altas de Arathi", "Bestias de nivel 30 a 39"],
        [200, 250, "", "", "Feralas, Vega de Tuercespina, Tanaris, Tierras del Interior", "Bestias de nivel 40 a 49"],
        [250, 300, "", "", "Cuna del Invierno, Silithus, Cráter de Un'Goro, Tierras de la Peste del Este", "Bestias de nivel 50 a 60"]
      ],
      tables: [
        { t: "Qué habilidad necesitas", lead: "Hasta nivel 20: (nivel de la bestia − 10) × 10. Desde 21: nivel × 5.",
          cols: ["Nivel de la bestia", "Habilidad"], skill: 1,
          rows: [["1–10", "1"], ["15", "50"], ["20", "100"], ["25", "125"], ["30", "150"], ["36", "180"], ["40", "200"], ["45", "225"], ["50", "250"], ["55", "275"], ["60", "300"], ["61", "305"]] },
        { t: "Cueros y pellejos", lead: "El pellejo es la mitad rara de cada pareja.",
          cols: ["Material", "Nivel de la bestia", "Habilidad", "Dónde abunda"], skill: 2,
          rows: [
            ["@{Ruined Leather Scraps}", "1–11", "1", "Durotar, Dun Morogh, Bosque de Elwynn"], ["@{Light Leather} y @{Light Hide}", "11–21", "10", "Los Baldíos, Costa Oscura, Páramos de Poniente"],
            ["@{Medium Leather} y @{Medium Hide}", "21–35", "105", "Laderas de Trabalomas, Vega de Tuercespina, Las Mil Agujas"], ["@{Heavy Leather} y @{Heavy Hide}", "31–44", "155", "Vega de Tuercespina, Tierras Inhóspitas, Las Mil Agujas"],
            ["@{Thick Leather} y @{Thick Hide}", "41–55", "205", "Feralas, Cráter de Un'Goro, Tierras del Interior"], ["@{Rugged Leather} y @{Rugged Hide}", "50–60", "250", "Cuna del Invierno, Cráter de Un'Goro, Tierras de la Peste del Este"]
          ] },
        { t: "Materiales especiales", lead: "Los que merece la pena ir a buscar.",
          cols: ["Material", "Habilidad", "Dónde", "Recetas"], skill: 1,
          rows: [
            ["@{Deviate Scale}", "100", "Cuevas de los Lamentos, Los Baldíos", "12"], ["@{Turtle Scale}", "160", "Tanaris, Tierras del Interior", "7"], ["@{Scorpid Scale}", "200", "Tanaris, Las Tierras Devastadas", "7"],
            ["@{Chimera Leather}", "245", "Cuna del Invierno, Azshara", "5"], ["@{Black Dragonscale}", "250", "Cumbre de Roca Negra, Las Estepas Ardientes", "13"], ["@{Warbear Leather}", "255", "Cuna del Invierno, Tierras de la Peste del Oeste", "3"],
            ["@{Heavy Scorpid Scale}", "260", "Silithus, Cumbre de Roca Negra", "46"], ["@{Devilsaur Leather}", "270", "Demosaurios del Cráter de Un'Goro", "5"], ["@{Frostsaber Leather}", "275", "Cuna del Invierno", "4"], ["@{Core Leather}", "305", "Núcleo de Magma", "9"]
          ] },
        { t: "Herramientas y bonificaciones", lead: "Con cualquiera de los encantamientos, un desollador de 300 llega a los 305 de las bestias de nivel 61.",
          cols: ["Objeto", "Bonificación", "Cómo se consigue"],
          rows: [["@{Skinning Knife}", "Imprescindible", "Vendedores de suministros, 10 c"], ["@{Keen Skinning Knife}", "+3", "Misión de la Horda «Unwelcome Guests», Los Baldíos (nivel 14)"],
            ["Guantes Cartilage Shapers", "+4", "Lyn the Ignored, élite raro de Montañas de Alterac (46 %)"], ["@{Enchant Gloves - Skinning}", "+5", "Encantamiento 200"], ["@{Enchant Gloves - Advanced Skinning}", "+10", "Encantamiento 250"]] }
      ],
      camp: [["Camp Chair", 20, "2 % de crítico con ataques y hechizos. No se acumula con Aura de lechúcico lunar.", "Instructor"],
        ["Field Guide", 140, "Quien la lee rastrea bestias durante 1 hora.", "Lady Anacondra, Cuevas de los Lamentos (6 % aprox.)"],
        ["Trapper's Workbench", 300, "Reparte una trampa que inmoviliza 10 s.", "The Beast, Cumbre de Roca Negra superior"]],
      tips: [
        "Es la recolección más cómoda: desuellas lo que ya ibas a matar.",
        "El pellejo de raptor es botín, no piel: los raptores desollados dan cuero normal.",
        "El cuero prístino aparece desde Loch Modan y Los Baldíos. No lo vendas al tendero.",
        "Si juegas en grupo, desuella también lo que dejen los demás cuando hayan recogido el botín."
      ]
    },

    /* ==================== SECUNDARIAS ==================== */

    cocina: {
      n: "Cocina", en: "Cooking", i: "inv_misc_food_15", type: "secundaria", ranks: "cocina",
      summary: "Comida con experiencia extra y las hogueras de acampada.",
      who: "Todo el mundo. No gasta hueco de profesión y cuesta muy poco.",
      pair: "Pesca: casi todos los pasos desde 100 son pescado.",
      end: "Comida con estadísticas y la hoguera de experto, con 10 huecos.",
      changes: [
        "44 recetas nuevas. 35 dan «Bien alimentado» con un 5 % más de experiencia por muertes durante 15 minutos.",
        "La hoguera es la base de la acampada: sube de 3 a 5 y a 10 huecos con tu Cocina.",
        "Desde el 1 de diciembre, la comida cura un 25 % más.",
        "Los vendedores de pesca venden pescado crudo en lotes de cinco."
      ],
      how: [
        { r: "1–150", t: "Huevos hasta 58 y almejas hasta 100. Luego compra la @{Recipe: Bristle Whisker Catfish} (12 s) en Cima del Trueno, Ventormenta, Entrañas, Costa Sur, Molino Tarren o Trinquete." },
        { r: "150–225", t: "Experto no lo enseña ningún instructor: a 125 compra el @{Expert Cookbook}. También se vende en la casa de subastas." },
        { r: "225–300", t: "Haz «Clamlette Surprise» y compra la @{Recipe: Spotted Yellowtail} a Gikkix, en Tanaris (1 g 68 s). Una sola receta te lleva a 300." }
      ],
      fresh: [
        ["@{Wicked Smoothie} y otros cinco batidos", "25–250", "30, 60 o 90 de Favor", "La única comida que se compra con Favor. Este da 20 de Espíritu."],
        ["@{Sage's Tea}", "250", "Deadwind Ogre Mage, Paso de la Muerte (4 % aprox.)", "44 de sanación: la mejor comida nueva para sanadores."],
        ["@{Plated Armorfish}", "225", "Sin confirmar", "150 de armadura, la única comida para tanques."],
        ["@{Flank au Poivre} y @{Swiftstrike Steak}", "275", "Monte Hyjal (9 % aprox.) y Cuna del Invierno (7 % aprox.)", "20 de Agilidad, desde nivel 45."],
        ["@{Sweetpaw Jam}", "275", "Dala Fairmaw, Monte Hyjal", "15 % más de velocidad dentro de Monte Hyjal."],
        ["@{Goldthorn Tea}", "175", "Receta nueva", "+15 de Herboristería durante 15 min y 5 % de experiencia."]
      ],
      tables: [
        { t: "Sube con tu propia pesca", lead: "Si pescas a la vez, puedes llegar a 300 hacia nivel 35 sin pisar la casa de subastas.",
          cols: ["Cocina", "Receta", "Dónde se compra", "Dónde pescas"], range: 0,
          rows: [
            ["1–50", "@{Brilliant Smallfish}", "Tharynn Bouden (Villadorada) o Harn Longcast (Poblado Pezuña de Sangre)", "Zonas iniciales"],
            ["50–100", "@{Longjaw Mud Snapper}", "Los mismos vendedores", "Estanque de Cima del Trueno o canales de Ventormenta"],
            ["100–175", "@{Bristle Whisker Catfish}", "Naal Mistrunner (Cima del Trueno) o Catherine Leland (Ventormenta)", "Sierra Espolón o lago Mystral, en Vallefresno"],
            ["175–225", "@{Mithril Head Trout}", "Kelsey Yance, Bahía del Botín", "Aguas interiores de Marjal Revolcafango"],
            ["225–300", "@{Filet of Redgill}, @{Spotted Yellowtail} y, desde 250, @{Nightfin Soup}", "Kelsey Yance (Bahía del Botín) y Gikkix (Tanaris)", "Aguas interiores de Feralas"]
          ] },
        { t: "Cómo desbloquear Artesano", lead: "Misión «Clamlette Surprise» de Dirge Quikcleave, en la posada de Gadgetzan (52.6, 28). Pide Cocina 225 y nivel 35.",
          cols: ["Lleva", "Cantidad", "De dónde sale"],
          rows: [["@{Giant Egg}", "12", "Rocs de Tanaris y lechúcicos de Tierras del Interior"], ["@{Zesty Clam Meat}", "10", "Almejas de los Steeljaw Snapper de Tanaris y de Azshara"], ["@{Alterac Swiss}", "20", "Posaderos y tenderos: Ben Trias (Ventormenta) o Innkeeper Sikewa (Desolace)"]] }
      ],
      camp: [["Basic Campfire Kit", 1, "La hoguera: 3 objetos de acampada.", "Se aprende con Cocina"],
        ["Journeyman Campfire Kit", 90, "5 objetos.", "Lord Serpentis, Cuevas de los Lamentos"],
        ["Expert Campfire Kit", 200, "10 objetos.", "Sin confirmar"],
        ["Cookie's Feast", 140, "Comida de Aguante para todo el campamento.", "Cookie, Minas de la Muerte"],
        ["Iron Oven", 300, "Horno para las recetas que lo piden.", "Quartermaster Zigris, Cumbre de Roca Negra inferior (4 % aprox.)"]],
      tips: [
        "Cómete lo que cocinas: un 5 % más de experiencia por muertes se nota mucho al subir.",
        "Siéntate 10 segundos para que cuente «Bien alimentado».",
        "Guarda huevos pequeños y carne de almeja: cubren los primeros 100 puntos.",
        "Evita @{Poached Sunscale Salmon} y la langosta para subir: en Forever piden un @{Iron Oven}."
      ]
    },

    auxilios: {
      n: "Primeros auxilios", en: "First Aid", i: "spell_holy_sealofsacrifice", type: "secundaria", ranks: "auxilios",
      summary: "Vendas, pociones de curación, antídotos y remedios.",
      who: "Todo el mundo, y más si tu clase no se cura sola.",
      pair: "Sastrería, porque las dos usan tela. Y Herboristería, por las pociones.",
      end: "Vendas de paño rúnico pesado y @{Major Healing Potion}.",
      changes: [
        "Ahora fabrica las seis pociones de curación, con la mitad de hierbas que antes en Alquimia.",
        "Cuatro remedios nuevos contra hemorragias, venenos y enfermedades en cada tramo de nivel.",
        "Desde el 1 de diciembre, vendas y pociones curan un 25 % más que en Classic."
      ],
      how: [
        { r: "1–150", t: "Vendas de lino y de lana. Todo lo enseña cualquier instructor, también los dos nuevos de Zephras Isle." },
        { r: "150–225", t: "Experto es un libro. En el mismo vendedor compra los manuales de seda pesada (22 s) y de paño mágico (50 s)." },
        { r: "225–300", t: "Haz la misión «Triage» con 225 de habilidad y nivel 35. Los mismos doctores enseñan las tres últimas vendas a 240, 260 y 290." }
      ],
      buy: [
        ["Expert First Aid - Under Wraps", 125, "Deneb Walker, Castillo de Stromgarde (27, 58.8)", "Balai Lok'Wein, Poblado Murohelecho (36.4, 30.4)", "Casa de subastas a precio parecido"],
        ["Manual: Heavy Silk Bandage", 180, "Deneb Walker, Castillo de Stromgarde (27, 58.8)", "Balai Lok'Wein, Poblado Murohelecho (36.4, 30.4)", "22 s"],
        ["Manual: Mageweave Bandage", 210, "Deneb Walker, Castillo de Stromgarde (27, 58.8)", "Balai Lok'Wein, Poblado Murohelecho (36.4, 30.4)", "50 s"]
      ],
      fresh: [
        ["@{Minor Healing Potion}, @{Lesser Healing Potion} y @{Healing Potion}", "Según rango", "Instructor", "Alternativa a las vendas para subir hasta 150 si te sobran hierbas."],
        ["@{Greater Healing Potion}", "155", "Syndicate Mercenary, Tierras Altas de Arathi", "Cura de 569 a 731."],
        ["@{Superior Healing Potion}", "215", "Gordunni Shaman, Feralas (15 % aprox.)", "Cura de 875 a 1125."],
        ["@{Major Healing Potion}", "275", "Pexmit, Monte Hyjal, 8 g", "Cura de 1313 a 2188."],
        ["@{Simple Poultice} y @{Woolen Tourniquet}", "Según rango", "Instructor", "Curan enfermedades hasta nivel 25 y hemorragias hasta nivel 30."],
        ["@{Clever Poultice} y @{Potent Anti-Venom}", "140 y 215", "Defias Enchanter y Lost One Muckdweller", "Enfermedades hasta nivel 35 y venenos hasta nivel 45."],
        ["@{Leather Tourniquet} y @{Surgical Tourniquet}", "200 y 265", "Shadowforge Tunneler (11 %) y Scarlet Trainee (5 %)", "Hemorragias de nivel alto."],
        ["@{Superior Poultice} y @{Powerful Poultice}", "210 y 280", "Syndicate Sentry (13 %) y misión «Transmuted Tincture», Azshara", "Enfermedades de nivel alto."]
      ],
      tables: [{
        t: "La misión Triage, paso a paso", lead: "Salva a 15 pacientes antes de que mueran 6. Da 4000 de experiencia.",
        cols: ["Paso", "Qué hacer"],
        rows: [["1", "Enseña las barras de vida con Ctrl + V y aleja la cámara todo lo que puedas."], ["2", "Pon en la barra las vendas que te da el doctor. Las tuyas no sirven."],
          ["3", "Colócate en el centro. Primero los críticos, luego los graves y al final los heridos."], ["4", "Al llegar a 15, entrega la misión enseguida."]]
      }],
      camp: [["First Aid Kit", 20, "De 3 a 56 de Aguante según tu nivel. No se acumula con Palabra de poder: entereza.", "Instructor"],
        ["Toxin Study", 140, "Reparte pociones de curación y antídotos.", "Commander Springvale, Castillo de Colmillo Oscuro"],
        ["Plague Doctor's Laboratory", 300, "Más pociones y cataplasmas.", "Doctor Theolen Krastinov, Scholomance"]],
      tips: [
        "Guarda toda la tela: la ruta pide 164 de lino, 156 de lana, 132 de seda, 97 de paño mágico y 68 de paño rúnico.",
        "Puedes subir en la ciudad de una sentada: fabricar vendas no tiene tiempo de espera.",
        "Entre venda y venda sobre la misma persona pasa 1 minuto.",
        "Beber pociones de curación no exige saber Primeros auxilios: véndelas."
      ]
    },

    pesca: {
      n: "Pesca", en: "Fishing", i: "trade_fishing", type: "secundaria", ranks: "pesca",
      summary: "Pescado para Cocina, cofres y peces que se venden a 60.",
      who: "Quien tenga paciencia: es la más lenta, un punto por lance.",
      pair: "Cocina: todo lo que pescas sube la otra.",
      end: "@{Stonescale Eel}, pescado crudo y cofres. Nat Pagle enseña el rango de Artesano.",
      changes: [
        "Objetos de acampada propios: el @{Fish Bowl} da un 8 % a todas las estadísticas.",
        "El Expositor de pesca permite sacar peces poco comunes y reparte señuelos.",
        "Los vendedores de pesca venden pescado crudo si solo te faltan unos pocos."
      ],
      route: [
        [1, 75, "Mulgore: lago junto a Poblado Pezuña de Sangre", "Bosque de Elwynn: lago al este de Villadorada", "", "@{Raw Brilliant Smallfish} y @{Raw Longjaw Mud Snapper}"],
        [75, 130, "Cima del Trueno: estanque junto a la casa de subastas", "Ventormenta: los canales", "", "Más pargos y los primeros @{Raw Bristle Whisker Catfish}"],
        [130, 205, "Sierra Espolón: aguas abiertas cerca de Refugio Roca del Sol", "Vallefresno: lago Mystral", "", "Unos 95 pargos y 145 siluros: Cocina hasta 175"],
        [205, 255, "", "", "Marjal Revolcafango: lagos y ríos interiores, no el mar", "@{Raw Mithril Head Trout}. A 225, para y haz la misión de Nat Pagle"],
        [255, 300, "", "", "Feralas: aguas interiores, menos el lago Jademir", "@{Raw Redgill}, @{Raw Nightfin Snapper} y @{Raw Sunscale Salmon}"]
      ],
      tables: [
        { t: "Qué comprar antes de empezar", lead: "",
          cols: ["Objeto", "Para qué", "Dónde"],
          rows: [["@{Fishing Pole}", "Imprescindible", "Tharynn Bouden (Villadorada) o Harn Longcast (Poblado Pezuña de Sangre)"], ["@{Strong Fishing Pole}", "Desde Pesca 10 y nivel 5", "Catherine Leland (Ventormenta) o Harn Longcast"],
            ["@{Shiny Bauble}", "+25 durante 10 min", "Los mismos vendedores"], ["@{Bright Baubles}", "+75 durante 10 min, desde Pesca 100", "Vendedores de pesca"], ["@{Aquadynamic Fish Attractor}", "+100 durante 5 min, desde Pesca 100", "Vendedores de pesca, existencias limitadas"],
            ["@{Expert Fishing - The Bass and You}", "Abre Experto (habilidad 125 y nivel 20)", "Old Man Heming, Bahía del Botín (27.4, 77)"]] },
        { t: "Nat Pagle, Angler Extreme", lead: "Con Pesca 225 y nivel 35, busca a Nat Pagle en Tidefury Cove, al suroeste de Theramore (58.4, 60). Coge la misión antes de viajar: los cuatro peces solo pican si la tienes.",
          cols: ["Pez", "Zona"],
          rows: [["@{Feralas Ahi}", "Feralas"], ["@{Misty Reed Mahi Mahi}", "Pantano de las Penas"], ["@{Sar'theris Striker}", "Desolace"], ["@{Savage Coast Blue Sailfin}", "Vega de Tuercespina"]] }
      ],
      camp: [["Fish Bowl", 20, "8 % a todas las estadísticas. No se acumula con Bendición de reyes.", "Instructor"],
        ["Fishing Rack", 140, "Señuelos y peces poco comunes durante 1 hora.", "Gelihast, Cavernas de Brazanegra (7 % aprox.)"],
        ["Fishing Hut", 300, "Mejores señuelos y peces raros.", "Jammal'an the Prophet, El Templo de Atal'Hakkar"]],
      tips: [
        "Desde 150, pesca siempre con señuelo: si el agua te queda grande, los peces se escapan y no subes.",
        "Pesca también en aguas abiertas: en Páramos de Poniente, Bosque de Argénteos y Los Baldíos, entre un 3 % y un 8 % de los lances sacan un cofre con telas, cuero y pociones.",
        "Compra el libro de Experto la primera vez que pases por Bahía del Botín, aunque aún no llegues a 125.",
        "En el concurso semanal de Tuercespina pueden ganar muchos más jugadores que en Classic."
      ]
    }
  },

  /* ==================== QUÉ ELEGIR ==================== */

  /* why: motivo; end: pareja a nivel 60 (una sola, o una por rama); alt: alternativas. */
  classes: {
    guerrero: { level: ["herreria", "mineria"], why: "Es la clase que más depende del equipo, y muchas placas nuevas solo las puede llevar quien las fabrica.", end: ["ingenieria", "mineria"],
      endWhy: "Las bombas te dan control, huida y amenaza en área, justo lo que te falta.", alt: ["Herboristería y Alquimia desde nivel 35, si prefieres elixires y pociones de protección."] },
    paladin: { level: ["herreria", "mineria"], why: "Las placas y mallas nuevas llevan también daño con hechizos y sanación, como las @{Crusader's Boots}.",
      end: { holy: ["alquimia", "herboristeria"], prot: ["ingenieria", "mineria"], ret: ["ingenieria", "mineria"] },
      endWhy: { holy: "Sagrado se queda sin maná en los combates largos: fabrica tus pociones y frascos.", prot: "La Ingeniería aporta bombas y velocidad, que no tienes.", ret: "La Ingeniería te da formas de acercarte, tu punto débil." },
      alt: ["Encantamiento a 300 fabrica el @{Libram of Holy Alacrity}."] },
    cazador: { level: ["peleteria", "desuello"], why: "Desuellas cada bestia que matas y te fabricas la malla, los carcajes y las cartucheras.", end: ["ingenieria", "mineria"],
      endWhy: "Miras, munición de nivel 60 y trucos de JcJ.", alt: ["Desuello y Herboristería si solo buscas oro mientras subes."] },
    picaro: { level: ["peleteria", "desuello"], why: "Cuero propio en cada tramo, con un casco de nivel 20 que es de los mejores: la @{Brawler's Leather Hood}.", end: ["ingenieria", "mineria"],
      endWhy: "Granadas y @{Emergency Field Cloak} para JcJ y escapadas.", alt: ["Minería e Ingeniería desde el principio si lo tuyo es el JcJ."] },
    sacerdote: { level: ["sastreria", "encantamiento"], why: "Ropa de sanación barata y varitas desde el principio, sin gastar hueco en recolección.", end: ["sastreria", "encantamiento"],
      endWhy: "El oro más estable a 60 y tus propias piezas de conjunto.", alt: ["Sastrería e Ingeniería para JcJ.", "Dos profesiones de recolección mientras subes y fabricación a 60, si prefieres oro."] },
    chaman: { level: ["peleteria", "desuello"], why: "Malla con Fuerza o Intelecto para las tres ramas.",
      end: { elemental: ["alquimia", "herboristeria"], restauracion: ["alquimia", "herboristeria"], mejora: ["ingenieria", "mineria"] },
      endWhy: { elemental: "Pociones de maná y frascos para combates largos.", restauracion: "Pociones de maná y frascos para combates largos.", mejora: "Bombas y artilugios que suman daño y utilidad." },
      alt: ["Encantamiento a 300 fabrica el @{Totem of Thunder}."] },
    mago: { level: ["sastreria", "encantamiento"], why: "Conjuntos con daño de tu escuela y bastones como el @{Glimmering Staff} a nivel 25.", end: ["sastreria", "encantamiento"],
      endWhy: "Piezas de conjunto, reliquias y el oro más estable.", alt: ["Ingeniería y Minería si haces mazmorras en área."] },
    brujo: { level: ["sastreria", "encantamiento"], why: "Togas para tu rama, bastones y orbes de mano izquierda.", end: ["sastreria", "encantamiento"],
      endWhy: "Piezas de conjunto y bolsas de almas.", alt: ["Herboristería y Alquimia para preparar bandas."] },
    druida: { level: ["peleteria", "desuello"], why: "Cuero para las tres ramas, también de sanación.", end: ["alquimia", "herboristeria"],
      endWhy: "Frascos y pociones de maná. Recoges hierbas sin salir de la forma de viaje.", alt: ["Encantamiento a 300 fabrica el @{Idol of the Dream}.", "Equilibrio y Restauración pueden empezar directamente con Herboristería y Alquimia."] }
  },

  /* Clasificación general por utilidad y oro (criterio de ConquestCapped, resumido). */
  tier: [
    ["S", "encantamiento", "El oro más estable a 60, y bastones, varitas y reliquias nuevas."],
    ["S", "herboristeria", "La mejor recolección para ganar oro: abastece a Alquimia, Primeros auxilios y Cocina."],
    ["A", "alquimia", "Frascos y elixires son el mayor mercado de consumibles de las bandas. Blizzard ha avisado de que puede recortarlos."],
    ["A", "desuello", "El oro más rápido mientras subes, sin desviarte."],
    ["A", "sastreria", "Bolsas para todos y equipo de lanzador muy fuerte."],
    ["A", "herreria", "Placas y malla que se ligan al recoger, y piedras de afilar que se venden."],
    ["B", "mineria", "Hace falta para Herrería e Ingeniería, pero la mena se paga peor que la hierba."],
    ["B", "peleteria", "Excelente para ti, floja para vender: lo mejor se liga al recoger."],
    ["B", "ingenieria", "La mejor en JcJ y utilidad, con pocos compradores hasta que abran las bandas."]
  ],

  pairs: [
    [["herboristeria", "alquimia"], "Consumibles y oro constante a 60, con cualquier clase."],
    [["mineria", "herreria"], "Guerreros y Paladines: placas y piedras."],
    [["mineria", "ingenieria"], "JcJ y utilidad."],
    [["desuello", "peleteria"], "Cazadores, Pícaros, Chamanes y Druidas."],
    [["sastreria", "encantamiento"], "Magos, Sacerdotes y Brujos. La mejor pareja de oro a 60."],
    [["desuello", "herboristeria"], "Oro puro mientras subes. A 60 cambia una por fabricación."]
  ],

  /* ==================== ACAMPADA ==================== */

  camp: {
    steps: [
      ["Enciende la hoguera", "La enseña Cocina. Hacia nivel 5, la misión «The Great Outdoors» te lo explica todo."],
      ["Añade objetos", "Cada persona pone uno de su profesión. Caben 3, 5 o 10 según la Cocina de quien enciende."],
      ["Siéntate un minuto", "Al acabar «Hoguera acogedora» recibes todas las ventajas durante 1 hora."],
      ["Sigue tu camino", "Tus objetos de acampada comparten 1 hora de reutilización; la hoguera, 5 minutos."]
    ],
    rules: [
      "Las ventajas no se acumulan con la mejora de clase equivalente: si te echan Bendición de poderío, sustituye a la magnetita.",
      "Los objetos de 140 y 300 conservan la ventaja del de 20 y añaden una estación de trabajo.",
      "Cualquiera puede usar la hoguera, también sin profesiones. Y los objetos se venden hechos en la casa de subastas, aunque para colocarlos hace falta la habilidad.",
      "No se puede acampar en las capitales, y hay una distancia mínima entre hogueras.",
      "Los objetos de 20 de habilidad se aprenden con el instructor o con la misión «Camping 101», desde nivel 4."
    ],
    combos: [
      ["Cuerpo a cuerpo", ["Fish Bowl", "Sharpening Wheel", "Lodestone", "Camp Chair"], "Estadísticas, Fuerza, poder de ataque y crítico."],
      ["Lanzadores", ["Fish Bowl", "Incense Candle", "Camp Chair", "Mana Well"], "Estadísticas, Intelecto, crítico y maná."],
      ["Sanadores", ["Mana Well", "Incense Candle", "Faction Banner", "Fish Bowl"], "Todo para el maná."],
      ["Tanques", ["First Aid Kit", "Enchanted Lute", "Fish Bowl", "Sharpening Wheel"], "Aguante, armadura, estadísticas y Fuerza."]
    ]
  },

  /* ==================== LEGADO, FAVOR Y ENCARGOS ==================== */

  legacy: {
    lead: "Ganas 1 punto de Legado la primera vez que un personaje de tu cuenta llega a 150, 225 y 300 en cada profesión de fabricación. Las de recolección no dan puntos.",
    perks: [
      ["Working Overtime", "Profesiones", 5, "4 % por rango de ganar un punto de habilidad extra (hasta 20 %).", "La mejor si vas a subir varias profesiones o un segundo personaje."],
      ["Bountiful Harvest", "Profesiones", 5, "20 % por rango de encontrar más materiales escasos (hasta 100 %).", "Para recolectores: en el último rango los duplica."],
      ["Master Chef", "Profesiones", 5, "Probabilidad de cocinar un plato extra.", "Compensa con pescado caro."],
      ["Performance Bonus", "Profesiones", 3, "5, 10 o 15 % de recibir el doble de Favor por una caja.", "Pide 5 puntos en el árbol."],
      ["Luremaster", "Profesiones", 2, "Con un señuelo puesto, 25 % de pescar una pieza extra.", "Para quien vende pescado."],
      ["Bartering", "Profesiones", 2, "5 % de descuento en todos los vendedores. No incluye entrenar ni reparar.", "Útil en cualquier personaje."],
      ["Dedicated Study", "Profesiones", 1, "Cada 23 horas, +1 a tu profesión más baja.", "Pide 10 puntos. Ideal para la Pesca."],
      ["Field Guide", "Aventura", 3, "Reduce la reutilización de los objetos de acampada (8 % el primer rango).", "Si acampas mucho."],
      ["Field Medicine", "Aventura", 2, "Acorta 5 s la espera entre vendas. No funciona en mazmorras, bandas ni campos de batalla.", "Para subir en solitario."],
      ["Gourmand", "Ingenio", 3, "La comida dura un 33 % más.", "Más tiempo con el 5 % de experiencia."],
      ["Reagent Economy", "Ingenio", 1, "Los objetos de acampada de 20 no gastan materiales, ni tus hechizos componentes de vendedor.", "Barata y cómoda."],
      ["Permanence", "Ingenio", 2, "Las ventajas de la hoguera duran un 50 % más.", "Muy buena con la acampada."]
    ]
  },

  favor: {
    lead: "El Favor del mercader es la moneda con la que se compran 304 de las 938 recetas nuevas. Se gana entregando cajas, y los encargos suben la reputación que piden los vendedores.",
    camps: {
      alianza: ["Azeroth Commerce Authority", "Tres Esquinas, Montañas Crestagrana", "Marcy Baker"],
      horda: ["Durotar Supply and Logistics", "Junto a El Cruce, Los Baldíos", "Dokimi"]
    },
    vendors: [["herreria", "Stondry Darkhammer", "Gor'mak"], ["sastreria", "Mivin Shadowweave", "Jim'bek"], ["encantamiento", "Alynsia", "Beneris"], ["cocina", "Kalsey Sanden", "Aza'bek"]],
    steps: [
      ["Consigue una caja", "Las cajas extraviadas («Waylaid Crate») caen de los enemigos, también en mazmorras."],
      ["Llénala", "Cada caja acepta un solo lote de los que indica su etiqueta. Basta con el más barato."],
      ["Entrégala", "Las cajas blancas dan entre 5 y 15 de Favor según el rango. Las verdes, el doble."],
      ["Compra recetas", "Cuestan entre 30 y 360 de Favor, y las mejores piden reputación."]
    ],
    /* Rango, nivel y lotes que acepta cada tipo de caja. */
    crates: [
      ["Hierbas", "Aprendiz", 10, "20 @{Peacebloom}, 20 @{Silverleaf}, 10 @{Earthroot}, 10 @{Mageroyal} o 10 @{Briarthorn}"],
      ["Hierbas", "Oficial", 10, "10 @{Stranglekelp}, 10 @{Bruiseweed}, 10 @{Wild Steelbloom}, 10 @{Grave Moss} o 10 @{Kingsblood}"],
      ["Hierbas", "Experto", 20, "20 @{Liferoot}, 10 @{Fadeleaf}, 10 @{Goldthorn} o 10 @{Khadgar's Whisker}"],
      ["Hierbas", "Artesano", 35, "10 @{Golden Sansam}, 20 @{Sungrass}, 10 @{Blindweed}, 10 @{Ghost Mushroom} o 10 @{Gromsblood}"],
      ["Menas", "Aprendiz", 10, "20 @{Copper Ore} o 20 @{Tin Ore}"],
      ["Menas", "Oficial", 10, "10 @{Silver Ore} o 20 @{Iron Ore}"],
      ["Menas", "Experto", 20, "10 @{Gold Ore} o 20 @{Mithril Ore}"],
      ["Menas", "Artesano", 35, "10 @{Truesilver Ore}, 20 @{Thorium Ore} o 20 @{Dark Iron Ore}"],
      ["Lingotes", "Aprendiz", 10, "20 @{Copper Bar}, 20 @{Tin Bar} o 10 @{Bronze Bar}"],
      ["Lingotes", "Oficial", 10, "10 @{Silver Bar} o 20 @{Iron Bar}"],
      ["Lingotes", "Experto", 20, "20 @{Mithril Bar}, 15 @{Steel Bar} o 10 @{Gold Bar}"],
      ["Lingotes", "Artesano", 35, "2 @{Dark Iron Bar}, 10 @{Truesilver Bar} o 20 @{Thorium Bar}"],
      ["Textiles", "Aprendiz", 10, "40 @{Linen Cloth} o 20 @{Light Leather}"],
      ["Textiles", "Oficial", 10, "20 @{Wool Cloth}, 40 @{Silk Cloth} o 20 @{Medium Leather}"],
      ["Textiles", "Experto", 20, "40 @{Mageweave Cloth} o 20 @{Heavy Leather}"],
      ["Textiles", "Artesano", 35, "40 @{Runecloth}, 20 @{Thick Leather} o 20 @{Rugged Leather}"],
      ["Tejidos", "Aprendiz", 10, "2 @{Cured Light Hide} o 20 @{Bolt of Linen Cloth}"],
      ["Tejidos", "Oficial", 10, "6 @{Bolt of Woolen Cloth}, 10 @{Bolt of Silk Cloth} o 2 @{Cured Medium Hide}"],
      ["Tejidos", "Experto", 20, "8 @{Bolt of Mageweave} o 2 @{Cured Heavy Hide}"],
      ["Tejidos", "Artesano", 35, "8 @{Bolt of Runecloth} o 2 @{Cured Thick Hide|pellejos gruesos curados}"]
    ],
    writs: {
      lead: "Los encargos de artesanos («Craftsman's Writ») son objetos raros que inician una misión: entrega el objeto fabricado que piden, sin haberlo equipado. Cada encargo se hace una sola vez y se puede vender.",
      rows: [["Oficial", "Sin mínimo", "175"], ["Experto", "Nivel 20", "225"], ["Artesano", "Nivel 35", "300"]],
      quests: [["You're Hired!", "Entrega 3 cajas llenas más", "3000 de reputación y un encargo de oficial"], ["Special Deliveries", "Completa 3 encargos", "4000 de reputación y un encargo a elegir"]],
      note: "Con las dos misiones, cuatro cajas y tres encargos llegas a Honorable."
    }
  },

  /* Cifras de recetas nuevas por profesión: total, por Favor y sin fuente conocida (ConquestCapped, diciembre de 2026). */
  counts: { peleteria: [271, 80, 92], herreria: [197, 61, 55], sastreria: [180, 67, 39], ingenieria: [77, 28, 40], alquimia: [72, 29, 15], encantamiento: [63, 33, 21], cocina: [44, 6, 20], auxilios: [17, 0, 6] },

  faq: [
    { q: "¿Cuántas profesiones puedo tener?", a: "Dos principales, de fabricación o recolección, y las tres secundarias: Cocina, Primeros auxilios y Pesca. Coge siempre las secundarias: no ocupan hueco." },
    { q: "¿Qué pasa si cambio de profesión?", a: "Pierdes toda la habilidad y las recetas, y empiezas de 1. Recolectar mientras subes y cambiar a fabricación a nivel 60 es un plan habitual." },
    { q: "¿Merece la pena fabricar mientras subo?", a: "Más que en Classic. Hay equipo azul fabricado desde nivel 17 o 20, la comida da un 5 % de experiencia y la acampada reparte mejoras de una hora." },
    { q: "¿Cuándo puedo llegar a 300?", a: "A nivel 35, que es cuando puedes aprender Artesano en las de fabricación y en las secundarias. En las de recolección, a nivel 25." },
    { q: "¿Para qué sirve la esencia maleable de la Naturaleza?", a: "Es el material de las piezas de conjunto fabricadas: 3 por pieza. Sale al desencantar objetos de Cima Hyjal y Barrow Deeps, abiertas desde el 9 de diciembre." },
    { q: "¿Las rutas tienen en cuenta los precios de mi reino?", a: "No. Parten de precios generales de la casa de subastas. Si un material está disparado en tu reino, usa la alternativa que indica el paso." }
  ]
};
