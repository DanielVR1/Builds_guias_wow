/*
 * Sacerdote en WoW: Forever: datos de clase, árboles de talentos y habilidades del instructor.
 * Talentos: filas, columnas, rangos y requisitos de la calculadora de Wowhead (cliente 1.60.1, diciembre de 2026); las
 * descripciones, resumidas de metabot.gg y zockify.com.
 * Repartos (revisados el 19 de diciembre de 2026 con Icy Veins, Wowhead, Forever Hispano, ConquestCapped y WoW Forever Tools):
 *   - Disciplina (33/13/5), Icy Veins, 16 de noviembre.
 *   - Sagrado (19/32/0), Wowhead, 9 de diciembre.
 *   - Sombras (13/3/35), Icy Veins, 17 de noviembre.
 * Instructor: lista de hechizos de Forever de method.gg. Los hechizos raciales llevan `race`.
 * Cambios de clase: artículo de Blizzard del 30 de septiembre (beta) y zockify.
 */
(function () {
  "use strict";
  var WF = window.WF;
  WF.classes = WF.classes || {}; WF.talentTrees = WF.talentTrees || {}; WF.trainer = WF.trainer || {};

  WF.classes.sacerdote = {
    name: "Sacerdote",
    icon: "classicon_priest",
    races: ["humano", "enano", "elfo", "gnomo", "nomuerto", "trol"],
    defaultChar: { faction: "horda", race: "nomuerto" },
    defaultSpec: "sombras",
    talentSource: "Árboles de Forever (cliente 1.60.1, diciembre de 2026), contrastados con la calculadora de Wowhead: filas, columnas, rangos y requisitos coinciden.",
    changes: [
      { t: "Peste devoradora y Resguardo de miedo para todos", d: "A nivel 20, todas las razas aprenden los dos; antes eran raciales." },
      { t: "Espíritu divino de base", d: "Ya no es talento: lo aprendes a nivel 30." },
      { t: "Palabra de las Sombras: muerte", d: "Nueva a nivel 32. Si no mata al objetivo, te devuelve parte del daño (10 % de tu salud según Blizzard; 30 % según zockify)." },
      { t: "Hechizos raciales nuevos", d: "Cada raza tiene dos: el Gnomo, Destello desconcertante y Plan de contingencia; el Humano, Gracia divina y Retroalimentación; el No-muerto, Sacrificio oscuro, entre otros." },
      { t: "Renovar y Rezo de sanación", d: "Varios sacerdotes pueden tener Renovar en el mismo objetivo; Rezo de sanación cura al grupo del objetivo y a sus mascotas." },
      { t: "Regeneración de maná continua", d: "El maná ya no vuelve a golpes cada 2 s." },
      { t: "Talentos nuevos", d: "Penitencia, Égida divina, Rezo de alivio, Disciplinas gemelas, Poder de la Luz, Tortura mental mejorada, Contagio devorador y Muerte prematura, entre otros." }
    ],
    faq: [
      { q: "¿Qué rama uso para subir de nivel con el Sacerdote?", a: "Sombras: Aprovechamiento de espíritu desde 12, Tortura mental a 22 y Forma de las Sombras a 42." },
      { q: "¿Qué hechizos raciales tengo?", a: "Dos por raza, con misiones de nivel 10 y 20. Esta guía solo te enseña los de tu raza en la página de habilidades." },
      { q: "¿Uso varita?", a: "Sí: remata con la varita para ahorrar maná. Especialización en varitas sube su daño un 13 % con 2 puntos." },
      { q: "¿Cuántos puntos de talento tengo a nivel 60?", a: "51: el primero a nivel 10 y luego uno por nivel. Cada fila pide 5 puntos más en ese árbol." }
    ],
    milestones: [
      { lvl: 10, t: "Primer hechizo racial", d: "Misión de clase de nivel 10: aprendes el primer hechizo de tu raza." },
      { lvl: 20, t: "Peste devoradora y Resguardo de miedo", d: "Ahora los aprenden todas las razas. También llega tu segundo racial." },
      { lvl: 30, t: "Espíritu divino", d: "Ya no es talento: más Espíritu para ti y tu grupo." },
      { lvl: 32, t: "Palabra de las Sombras: muerte", d: "Remate instantáneo nuevo en Forever. Cuidado con el daño que te devuelve si no mata." },
      { lvl: 40, t: "Sanación superior", d: "Tu curación grande para mazmorras." },
      { lvl: 60, t: "Equipo previo a banda", d: "Set de mazmorra Devoto y piezas de Scholomance y Stratholme." }
    ],
    gear: [
      { from: 1, to: 10, items: [
        { n: "Varita mágica inferior", q: "u", en: "Lesser Magic Wand", s: "Varita", src: "Encantamiento o subasta", note: "Remata con la varita para ahorrar maná." },
        { n: "Tela con Intelecto y Espíritu", s: "Tela", src: "Vendedor, subasta o misiones", note: "El Espíritu te devuelve maná entre combates." }
      ]},
      { from: 10, to: 20, items: [
        { n: "Varita mágica superior", q: "u", en: "Greater Magic Wand", s: "Varita", src: "Encantamiento o subasta", note: "La varita sigue siendo buena parte de tu daño." },
        { n: "Tela «del Búho»", s: "Tela", src: "Subasta", note: "Intelecto y Espíritu." }
      ]},
      { from: 20, to: 30, items: [
        { n: "Togas de Arugal", q: "r", en: "Robes of Arugal", s: "Tela", src: "Castillo de Colmillo Oscuro (Arugal)", note: "Curación y daño con hechizos, Espíritu y Aguante." },
        { n: "Cinturón de Arugal", q: "r", en: "Belt of Arugal", s: "Cinturón de tela", src: "Castillo de Colmillo Oscuro (Arugal)", note: "Daño y curación con hechizos, Espíritu e Intelecto; cae del mismo jefe que las togas." }
      ]},
      { from: 30, to: 40, items: [
        { n: "Vara ilusoria", q: "r", en: "Illusionary Rod", s: "Bastón", src: "Monasterio Escarlata: Biblioteca (Arcanista Doan)", note: "Mucho daño y curación con hechizos, crítico y Aguante." },
        { n: "Túnica y manto de Doan", q: "r", en: "Robe of Doan / Mantle of Doan", s: "Tela", src: "Monasterio Escarlata: Biblioteca (Arcanista Doan)", note: "Del mismo jefe." },
        { n: "Sombrero de Melenablanca", q: "r", en: "Whitemane's Chapeau", s: "Cabeza de tela", src: "Monasterio Escarlata: Catedral (Alta Inquisidora Melenablanca)", note: "Espíritu, Intelecto y algo de curación con hechizos." },
        { specs: ["disciplina", "sagrado"], n: "Mano de la Rectitud", q: "r", en: "Hand of Righteousness", s: "Maza de una mano", src: "Monasterio Escarlata: Catedral (Alta Inquisidora Melenablanca)", note: "Maza con curación: para sanar con escudo o con objeto de mano izquierda." }
      ]},
      { from: 40, to: 50, items: [
        { n: "La varita con más daño por segundo", s: "Varita", src: "Subasta o mazmorras", note: "La Varita mística superior de Classic no aparece en la base de datos de Forever: compara el daño por segundo." },
        { n: "Tela «de Sanación» o «de Poder de las Sombras»", s: "Tela", src: "Subasta y mazmorras", note: "Según tu rama: curación o daño de Sombras." },
        { n: "Bastón vejatorio de Zum'rah", q: "r", en: "Zum'rah's Vexing Cane", s: "Bastón", src: "Zul'Farrak (Médico brujo Zum'rah)", note: "Daño y curación con hechizos, Intelecto y Aguante; a veces invoca un trol zombi que te ayuda." }
      ]},
      { from: 50, to: 60, items: [
        { n: "Set Devoto", q: "r", en: "Vestments of the Devout", s: "Set de mazmorra", src: "Roca Negra, Scholomance, Stratholme", note: "Tu set de mazmorra." },
        { n: "Piezas con daño de Sombras", specs: ["sombras"], s: "Varias", src: "Scholomance y Stratholme", note: "Para Sombras, el daño de Sombras por delante del Espíritu." },
        { specs: ["disciplina", "sagrado"], n: "Vestimentas de fe verdadera", q: "e", en: "Truefaith Vestments", s: "Tela", src: "Sastrería (receta rara de nivel 57) o subasta", note: "Pechera de sanador previa a banda." },
        { specs: ["sombras"], n: "Toga de Noche invernal", q: "r", en: "Robe of Winter Night", s: "Tela", src: "Sastrería (receta de nivel 57) o subasta", note: "Daño de Escarcha y Sombras: de lo mejor antes de banda." }
      ]}
    ],
    specs: {
      disciplina: {
        name: "Disciplina", tree: 0, icon: "spell_holy_powerwordshield", summary: "Escudos, Penitencia e Infusión de poder",
        intro: "Escudos, Castigar y hechizos baratos: Especialización en varitas y Aprovechamiento de espíritu primero, Poder de la Luz a 24, Meditación a 30, Palabra de poder: escudo mejorada, Penitencia a 38 e Infusión de poder a 48. Después, Sagrado para Especialización sagrada y Furia divina. Muy segura para subir y buena sanadora en mazmorras.",
        source: { n: "Icy Veins", d: "16 de noviembre de 2026" },
        keys: ["Poder de la Luz", "Meditación", "Penitencia", "Infusión de poder"],
        talents: [
          [10, 11, "Especialización en varitas", "2/2", "Disciplina"],
          [12, 16, "Aprovechamiento de espíritu", "5/5", "Sombras"],
          [17, 19, "Enfoque crepuscular", "3/3", "Sagrado"],
          [20, 24, "Poder de la Luz", "5/5", "Disciplina"],
          [25, 27, "Fuerza mental", "3/5", "Disciplina"],
          [28, 30, "Meditación", "3/3", "Disciplina"],
          [31, 32, "Fuerza mental", "5/5", "Disciplina"],
          [33, 35, "Palabra de poder: escudo mejorada", "3/3", "Disciplina"],
          [36, 36, "Protección del alma", "1/1", "Disciplina"],
          [37, 37, "Agilidad mental", "1/3", "Disciplina"],
          [38, 38, "Penitencia", "1/1", "Disciplina"],
          [39, 42, "Esperanza renovada", "4/5", "Disciplina"],
          [43, 43, "Égida divina", "1/3", "Disciplina"],
          [44, 44, "Esperanza renovada", "5/5", "Disciplina"],
          [45, 46, "Égida divina", "3/3", "Disciplina"],
          [47, 47, "Agilidad mental", "2/3", "Disciplina"],
          [48, 48, "Infusión de poder", "1/1", "Disciplina"],
          [49, 53, "Especialización sagrada", "5/5", "Sagrado"],
          [54, 58, "Furia divina", "5/5", "Sagrado"],
          [59, 59, "Agilidad mental", "3/3", "Disciplina"],
          [60, 60, "Enfoque interno", "1/1", "Disciplina"]
        ],
        keyTalents: [
          { tree: "Sombras", t: "Aprovechamiento de espíritu", d: "Tras matar a un enemigo tu Espíritu se duplica 15 s: casi no paras a beber." },
          { tree: "Disciplina", t: "Poder de la Luz", d: "Talento nuevo: Castigar y Penitencia pegan hasta un 10 % más si el objetivo tiene tu Fuego sagrado o tu dolor." },
          { tree: "Disciplina", t: "Palabra de poder: escudo mejorada y Protección del alma", d: "Escudos más grandes, más baratos y más frecuentes." },
          { tree: "Disciplina", t: "Penitencia", d: "Talento nuevo: canalización que daña a un enemigo o cura a un aliado. 12 s de reutilización." },
          { tree: "Disciplina", t: "Esperanza renovada y Égida divina", d: "Más crítico al curar a quien escudaste, y los críticos dejan otro escudo." },
          { tree: "Disciplina", t: "Infusión de poder", d: "Un 20 % más de daño y curación con hechizos durante 15 s." }
        ],
        flexTalents: [
          { t: "Cambiar talentos a 35", when: "Wowhead lo propone para tener Penitencia en cuanto se puede, dejando las otras ramas para más tarde." },
          { t: "Disciplinas gemelas", when: "Si usas sobre todo hechizos instantáneos: dolor, Renovar y escudo." },
          { t: "Martirio", when: "Si te interrumpen mucho al recibir golpes." }
        ],
        stats: [
          { stat: "Intelecto", note: "Más maná y más crítico con hechizos." },
          { stat: "Espíritu", note: "Regeneración de maná entre combates." },
          { stat: "Daño y curación con hechizos", note: "Escudos y Penitencia escalan con ella." },
          { stat: "Aguante", note: "Para no caer cuando se rompe el escudo." }
        ],
        route: [
          { from: 1, to: 24, text: "Palabra de las Sombras: dolor, Castigar o Explosión mental, y varita para rematar. Escúdate antes de cada tirón." },
          { from: 25, to: 37, text: "Dolor o Fuego sagrado primero y luego Castigar: Poder de la Luz sube su daño. Peste devoradora para enemigos duros." },
          { from: 38, to: 60, text: "Penitencia en cada reutilización: daño a enemigos o curación de emergencia. Infusión de poder desde 48 para élites." }
        ],
        tips: [
          { from: 1, to: 29, list: ["Con escudo no te interrumpen al lanzar: escúdate y lanza con calma.", "Rematar con la varita ahorra mucho maná y aprovecha la regeneración de Aprovechamiento de espíritu."] },
          { from: 30, to: 60, list: ["Penitencia cura o daña según el objetivo: tenla en una tecla cómoda.", "Fuego interno siempre activo."] }
        ]
      },
      sagrado: {
        name: "Sagrado", tree: 1, icon: "spell_holy_guardianspirit", summary: "Sanador de mazmorra con Rezo de alivio",
        intro: "La rama de sanación: Especialización sagrada y Furia divina primero, Nova Sagrada a 25, Sanación mejorada, Espíritu de redención a 32, Guía espiritual a 37 y Rezo de alivio a 43. Después, Disciplina para Fuerza mental, Meditación y Enfoque interno. Es lenta para misiones en solitario: úsala si haces muchas mazmorras.",
        source: { n: "Wowhead", d: "9 de diciembre de 2026" },
        keys: ["Furia divina", "Nova Sagrada", "Guía espiritual", "Rezo de alivio"],
        talents: [
          [10, 11, "Especialización en varitas", "2/2", "Disciplina"],
          [12, 16, "Especialización sagrada", "5/5", "Sagrado"],
          [17, 21, "Furia divina", "5/5", "Sagrado"],
          [22, 24, "Inspiración", "3/3", "Sagrado"],
          [25, 25, "Nova Sagrada", "1/1", "Sagrado"],
          [26, 26, "Enfoque crepuscular", "1/3", "Sagrado"],
          [27, 29, "Sanación mejorada", "3/3", "Sagrado"],
          [30, 31, "Alcance sagrado", "2/2", "Sagrado"],
          [32, 32, "Espíritu de redención", "1/1", "Sagrado"],
          [33, 37, "Guía espiritual", "5/5", "Sagrado"],
          [38, 40, "Sanación espiritual", "3/3", "Sagrado"],
          [41, 42, "Letanía de luz", "2/2", "Sagrado"],
          [43, 43, "Rezo de alivio", "1/1", "Sagrado"],
          [44, 46, "Disciplinas gemelas", "3/5", "Disciplina"],
          [47, 51, "Fuerza mental", "5/5", "Disciplina"],
          [52, 52, "Enfoque interno", "1/1", "Disciplina"],
          [53, 55, "Meditación", "3/3", "Disciplina"],
          [56, 57, "Disciplinas gemelas", "5/5", "Disciplina"],
          [58, 60, "Palabra de poder: escudo mejorada", "3/3", "Disciplina"]
        ],
        keyTalents: [
          { tree: "Sagrado", t: "Especialización sagrada y Furia divina", d: "Más crítico y Castigar, Fuego sagrado y Sanar más rápidos." },
          { tree: "Sagrado", t: "Nova Sagrada", d: "Daño y curación alrededor tuyo sin generar amenaza." },
          { tree: "Sagrado", t: "Sanación mejorada e Inspiración", d: "Curaciones hasta un 15 % más baratas, y los críticos dan armadura al tanque." },
          { tree: "Sagrado", t: "Guía espiritual y Sanación espiritual", d: "Tu Espíritu se suma a tu curación, y todo cura hasta un 9 % más." },
          { tree: "Sagrado", t: "Letanía de luz y Rezo de alivio", d: "Talentos nuevos: maná al alternar curaciones y una curación que salta entre el grupo." },
          { tree: "Disciplina", t: "Fuerza mental, Meditación y Enfoque interno", d: "Más Intelecto, regeneración mientras lanzas y una curación grande gratis." }
        ],
        flexTalents: [
          { t: "Aprovechamiento de espíritu", when: "Si subes mucho en misiones: 5 puntos en Sombras y casi no paras a beber." },
          { t: "Vínculo sagrado", when: "Si sueles recibir daño a la vez que el tanque: Sanación relámpago en otro también te cura." },
          { t: "Recuperación bendita", when: "Si recibes golpes fuertes mientras haces misiones." }
        ],
        stats: [
          { stat: "Curación con hechizos", note: "Todo lo que curas escala con ella." },
          { stat: "Espíritu", note: "Regeneración y, con Guía espiritual, más curación." },
          { stat: "Intelecto", note: "Maná para combates largos." },
          { stat: "Maná cada 5 s", note: "Regeneración mientras lanzas." }
        ],
        route: [
          { from: 1, to: 24, text: "Castigar y Palabra de las Sombras: dolor; varita para rematar. Busca grupo para las mazmorras del tramo." },
          { from: 25, to: 42, text: "Nova Sagrada para grupos de enemigos débiles. En mazmorras, Renovar al tanque y Sanación para los golpes grandes." },
          { from: 43, to: 60, text: "Rezo de alivio antes de cada tirón en grupo y Sanación superior para los jefes." }
        ],
        tips: [
          { from: 1, to: 29, list: ["Sagrado sube despacio en solitario: aprovecha cada grupo que encuentres.", "Espíritu y varita: tu forma de no parar a beber."] },
          { from: 30, to: 60, list: ["Espíritu de redención, desde 32, te deja curar gratis 15 s tras morir.", "Rezo de alivio salta solo: ponlo y sigue curando."] }
        ]
      },
      sombras: {
        name: "Sombras", tree: 2, icon: "spell_shadow_shadowwordpain", summary: "Tortura mental y Forma de las Sombras: la más rápida",
        intro: "Daño de Sombras y regeneración: Aprovechamiento de espíritu completo a 16, Palabra de las Sombras: dolor y Explosión mental mejoradas, Tortura mental a 22, Abrazo vampírico a 27, Contagio devorador a 34 y Forma de las Sombras a 42. Después, Disciplina para Disciplinas gemelas y Meditación, y Silencio a 58.",
        source: { n: "Icy Veins", d: "17 de noviembre de 2026" },
        keys: ["Aprovechamiento de espíritu", "Tortura mental", "Abrazo vampírico", "Forma de las Sombras"],
        talents: [
          [10, 11, "Especialización en varitas", "2/2", "Disciplina"],
          [12, 16, "Aprovechamiento de espíritu", "5/5", "Sombras"],
          [17, 18, "Palabra de las Sombras: dolor mejorada", "2/2", "Sombras"],
          [19, 21, "Explosión mental mejorada", "3/5", "Sombras"],
          [22, 22, "Tortura mental", "1/1", "Sombras"],
          [23, 24, "Tortura mental mejorada", "2/2", "Sombras"],
          [25, 25, "Explosión mental mejorada", "4/5", "Sombras"],
          [26, 26, "Enfoque de las Sombras", "1/5", "Sombras"],
          [27, 27, "Abrazo vampírico", "1/1", "Sombras"],
          [28, 32, "Inspiración oscura", "5/5", "Sombras"],
          [33, 34, "Contagio devorador", "2/2", "Sombras"],
          [35, 36, "Tejido de las Sombras", "2/3", "Sombras"],
          [37, 41, "Oscuridad", "5/5", "Sombras"],
          [42, 42, "Forma de las Sombras", "1/1", "Sombras"],
          [43, 47, "Disciplinas gemelas", "5/5", "Disciplina"],
          [48, 50, "Fuerza mental", "3/5", "Disciplina"],
          [51, 53, "Meditación", "3/3", "Disciplina"],
          [54, 56, "Enfoque crepuscular", "3/3", "Sagrado"],
          [57, 57, "Tejido de las Sombras", "3/3", "Sombras"],
          [58, 58, "Silencio", "1/1", "Sombras"],
          [59, 60, "Enfoque de las Sombras", "3/5", "Sombras"]
        ],
        keyTalents: [
          { tree: "Sombras", t: "Aprovechamiento de espíritu", d: "Tras matar a un enemigo, tu Espíritu se duplica 15 s: regeneras maná sin parar." },
          { tree: "Sombras", t: "Tortura mental y Tortura mental mejorada", d: "Canalización barata que ralentiza y que, mejorada, pega más con cada tick." },
          { tree: "Sombras", t: "Abrazo vampírico e Inspiración oscura", d: "Tu daño de Sombras te cura y tus hechizos te dan más Espíritu." },
          { tree: "Sombras", t: "Contagio devorador", d: "Talento nuevo: Peste devoradora cuesta menos y salta a dos enemigos al morir el objetivo." },
          { tree: "Sombras", t: "Oscuridad y Forma de las Sombras", d: "Más daño de Sombras, la mitad de maná y menos daño Físico recibido; no puedes curar." },
          { tree: "Disciplina", t: "Disciplinas gemelas y Meditación", d: "Más daño con Palabra de las Sombras: dolor y regeneración mientras lanzas." }
        ],
        flexTalents: [
          { t: "Forma de las Sombras a 40", when: "Si la quieres cuanto antes: deja para después los 2 puntos de Especialización en varitas." },
          { t: "Alarido psíquico mejorado", when: "Para tirones malos o JcJ." },
          { t: "Muerte prematura", when: "Si rematas mucho con Palabra de las Sombras: muerte." }
        ],
        stats: [
          { stat: "Daño de Sombras", note: "Todo tu daño escala con él." },
          { stat: "Espíritu", note: "Con Aprovechamiento de espíritu, tu regeneración entre combates." },
          { stat: "Intelecto", note: "Maná y crítico con hechizos." },
          { stat: "Golpe con hechizos", note: "A nivel 60, contra jefes." },
          { stat: "Aguante", note: "Para aguantar mientras canalizas." }
        ],
        route: [
          { from: 1, to: 9, text: "Palabra de las Sombras: dolor, escudo y varita." },
          { from: 10, to: 21, text: "Explosión mental para abrir y varita para rematar: Aprovechamiento de espíritu salta tras cada muerte y casi no pararás a beber." },
          { from: 22, to: 41, text: "Tortura mental como relleno. Abrazo vampírico desde 27 y Peste devoradora para enemigos duros." },
          { from: 42, to: 60, text: "Forma de las Sombras siempre activa; sal de ella solo para curarte en un apuro." }
        ],
        tips: [
          { from: 1, to: 21, list: ["Escudo antes de cada tirón: no te interrumpen al lanzar.", "Abre con Explosión mental y deja que el dolor haga el resto."] },
          { from: 22, to: 60, list: ["Tortura mental ralentiza: los enemigos casi no te alcanzan.", "Palabra de las Sombras: muerte solo para rematar: si no mata, te hace daño."] }
        ]
      }
    }
  };

  WF.talentTrees.sacerdote = [
    { id: "disc", name: "Disciplina", talents: [
      { id: "d1", n: "Poder de la Luz", en: "Power in Light", r: 0, c: 0, max: 5, i: "spell_holy_searinglight", fv: "nuevo", d: "Castigar y Penitencia hacen hasta un 10 % más de daño a objetivos con tu Fuego sagrado o Palabra de las Sombras: dolor." },
      { id: "d2", n: "Especialización en varitas", en: "Wand Specialization", r: 0, c: 1, max: 2, i: "inv_wand_01", fv: "cambia", d: "Tu varita hace un 13 % más de daño (antes pedía 5 puntos)." },
      { id: "d3", n: "Disciplinas gemelas", en: "Twin Disciplines", r: 0, c: 2, max: 5, i: "spell_holy_sealofvengeance", fv: "nuevo", d: "Tus hechizos instantáneos hacen y curan hasta un 5 % más." },
      { id: "d4", n: "Resolución silenciosa", en: "Silent Resolve", r: 1, c: 0, max: 3, i: "spell_nature_manaregentotem", fv: "cambia", d: "Generas menos amenaza con tus hechizos, y aturdimientos, miedos y silencios sobre ti duran menos." },
      { id: "d5", n: "Precisión sagrada", en: "Holy Precision", r: 1, c: 1, max: 3, i: "spell_holy_divineillumination", fv: "nuevo", d: "Hasta un 6 % más de golpe con hechizos Sagrados." },
      { id: "d6", n: "Fuerza mental", en: "Mental Strength", r: 1, c: 2, max: 5, i: "spell_nature_enchantarmor", fv: "cambia", d: "Hasta un 10 % más de Intelecto." },
      { id: "d7", n: "Martirio", en: "Martyrdom", r: 1, c: 3, max: 2, i: "spell_nature_tranquility", d: "Tras recibir un crítico, puedes ganar Enfoque: no pierdes tiempo de lanzamiento al recibir golpes." },
      { id: "d8", n: "Agilidad mental", en: "Mental Agility", r: 2, c: 0, max: 3, i: "ability_hibernation", fv: "cambia", d: "Castigar, Fuego sagrado y tus instantáneos cuestan hasta un 9 % menos de maná." },
      { id: "d9", n: "Enfoque interno", en: "Inner Focus", r: 2, c: 1, max: 1, i: "spell_frost_windwalkon", d: "Tu siguiente hechizo no cuesta maná y tiene un 25 % más de crítico." },
      { id: "d10", n: "Palabra de poder: escudo mejorada", en: "Improved Power Word: Shield", r: 2, c: 2, max: 3, i: "spell_holy_powerwordshield", fv: "cambia", d: "Palabra de poder: escudo absorbe hasta un 21 % más." },
      { id: "d11", n: "Meditación", en: "Meditation", r: 2, c: 3, max: 3, i: "spell_nature_sleep", fv: "cambia", d: "Parte de tu regeneración de maná sigue mientras lanzas (17 % según metabot; 50 % según zockify)." },
      { id: "d12", n: "Fuego interno mejorado", en: "Improved Inner Fire", r: 3, c: 0, max: 3, i: "spell_holy_innerfire", d: "Fuego interno da más armadura y más cargas." },
      { id: "d13", n: "Quemadura de maná mejorada", en: "Improved Mana Burn", r: 3, c: 1, max: 2, i: "spell_shadow_manaburn", fv: "cambia", d: "Quemadura de maná se lanza 0,5 s más rápido." },
      { id: "d14", n: "Protección del alma", en: "Soul Warding", r: 3, c: 2, max: 1, i: "spell_holy_pureofheart", req: "d10", fv: "nuevo", d: "Palabra de poder: escudo se reutiliza 4 s antes y cuesta un 60 % menos de maná." },
      { id: "d15", n: "Penitencia", en: "Penance", r: 4, c: 1, max: 1, i: "spell_holy_penance", fv: "nuevo", d: "Canalización de 2 s que daña a un enemigo o cura a un aliado cada segundo. 12 s de reutilización." },
      { id: "d16", n: "Esperanza renovada", en: "Renewed Hope", r: 4, c: 2, max: 5, i: "spell_holy_holyprotection", req: "d14", fv: "nuevo", d: "Tus curaciones sobre objetivos con Alma debilitada tienen más crítico y acortan el efecto." },
      { id: "d17", n: "Égida divina", en: "Divine Aegis", r: 5, c: 2, max: 3, i: "spell_holy_devineaegis", fv: "nuevo", d: "Tus críticos de curación dejan un escudo en el objetivo durante 12 s." },
      { id: "d18", n: "Infusión de poder", en: "Power Infusion", r: 6, c: 1, max: 1, i: "spell_holy_powerinfusion", req: "d15", fv: "cambia", d: "El objetivo y tú hacéis y curáis un 20 % más con hechizos durante 15 s. También refuerza Palabra de poder: escudo." }
    ]},
    { id: "holy", name: "Sagrado", talents: [
      { id: "h1", n: "Enfoque crepuscular", en: "Twilight Focus", r: 0, c: 0, max: 3, i: "spell_holy_healingfocus", fv: "cambia", d: "Tus hechizos pierden menos tiempo de lanzamiento al recibir golpes." },
      { id: "h2", n: "Renovar mejorado", en: "Improved Renew", r: 0, c: 1, max: 3, i: "spell_holy_renew", d: "Renovar cura hasta un 15 % más." },
      { id: "h3", n: "Especialización sagrada", en: "Holy Specialization", r: 0, c: 2, max: 5, i: "spell_holy_sealofsalvation", d: "Hasta un 5 % más de crítico con hechizos Sagrados." },
      { id: "h4", n: "Guarda de hechizos", en: "Spell Warding", r: 1, c: 1, max: 5, i: "spell_holy_spellwarding", d: "Recibes hasta un 10 % menos de daño de hechizos." },
      { id: "h5", n: "Furia divina", en: "Divine Fury", r: 1, c: 2, max: 5, i: "spell_holy_sealofwrath", d: "Castigar, Fuego sagrado, Sanar y Sanación superior se lanzan hasta 0,5 s más rápido." },
      { id: "h6", n: "Nova Sagrada", en: "Holy Nova", r: 2, c: 0, max: 1, i: "spell_holy_holynova", d: "Daño Sagrado a los enemigos cercanos y curación a tu grupo, sin generar amenaza." },
      { id: "h7", n: "Recuperación bendita", en: "Blessed Recovery", r: 2, c: 1, max: 3, i: "spell_holy_blessedrecovery", d: "Tras un golpe fuerte o crítico, recuperas parte del daño en 6 s." },
      { id: "h8", n: "Inspiración", en: "Inspiration", r: 2, c: 3, max: 3, i: "spell_holy_layonhands", d: "Tus críticos de curación suben la armadura del objetivo durante 15 s." },
      { id: "h9", n: "Alcance sagrado", en: "Holy Reach", r: 3, c: 0, max: 2, i: "spell_holy_purify", d: "Más alcance para Castigar y Fuego sagrado, y más radio para Rezo de sanación y Nova Sagrada." },
      { id: "h10", n: "Sanación mejorada", en: "Improved Healing", r: 3, c: 1, max: 3, i: "spell_holy_heal02", d: "Tus curaciones principales y Penitencia cuestan hasta un 15 % menos de maná." },
      { id: "h11", n: "Luz abrasadora", en: "Searing Light", r: 3, c: 2, max: 2, i: "spell_holy_searinglightpriest", req: "h5", d: "Más daño Sagrado; Fuego sagrado puede dejar gratis tu siguiente Nova Sagrada." },
      { id: "h12", n: "Vínculo sagrado", en: "Holy Binding", r: 3, c: 3, max: 1, i: "spell_holy_blindingheal", fv: "nuevo", d: "Sanación relámpago sobre otro también te cura a ti la mitad." },
      { id: "h13", n: "Letanía de luz", en: "Litany of Light", r: 4, c: 0, max: 2, i: "inv_scroll_07", fv: "nuevo", d: "Te devuelve maná al lanzar una curación distinta de la anterior." },
      { id: "h14", n: "Espíritu de redención", en: "Spirit of Redemption", r: 4, c: 1, max: 1, i: "inv_enchant_essenceeternallarge", d: "Al morir, te conviertes en espíritu 15 s y curas gratis." },
      { id: "h15", n: "Guía espiritual", en: "Spiritual Guidance", r: 4, c: 2, max: 5, i: "spell_holy_spiritualguidence", d: "Tu Espíritu se suma a tu curación (y un poco a tu daño)." },
      { id: "h16", n: "Sanación espiritual", en: "Spiritual Healing", r: 5, c: 2, max: 3, i: "spell_nature_moonglow", fv: "cambia", d: "Tus curaciones curan hasta un 9 % más." },
      { id: "h17", n: "Rezo de alivio", en: "Prayer of Mending", r: 6, c: 1, max: 1, i: "spell_holy_prayerofmendingtga", req: "h14", fv: "nuevo", d: "Curación que salta al siguiente aliado herido al recibir daño, hasta 5 veces." }
    ]},
    { id: "shadow", name: "Sombras", talents: [
      { id: "s1", n: "Enfoque de las Sombras", en: "Shadow Focus", r: 0, c: 0, max: 5, i: "spell_shadow_burningspirit", fv: "cambia", d: "Hasta un 5 % más de golpe con hechizos de Sombras." },
      { id: "s2", n: "Apagón", en: "Blackout", r: 0, c: 1, max: 5, i: "spell_shadow_gathershadows", fv: "cambia", d: "Tus hechizos de Sombras pueden aturdir al objetivo 3 s." },
      { id: "s3", n: "Aprovechamiento de espíritu", en: "Spirit Tap", r: 0, c: 2, max: 5, i: "spell_shadow_requiem", fv: "cambia", d: "Al matar a un enemigo que da experiencia, tu Espíritu se duplica durante 15 s." },
      { id: "s4", n: "Explosión mental mejorada", en: "Improved Mind Blast", r: 1, c: 0, max: 5, i: "spell_shadow_unholyfrenzy", fv: "cambia", d: "Explosión mental se reutiliza hasta 2,5 s antes." },
      { id: "s5", n: "Palabra de las Sombras: dolor mejorada", en: "Improved Shadow Word: Pain", r: 1, c: 2, max: 2, i: "spell_shadow_shadowwordpain", fv: "cambia", d: "Palabra de las Sombras: dolor dura hasta 6 s más." },
      { id: "s6", n: "Alcance de las Sombras", en: "Shadow Reach", r: 1, c: 3, max: 2, i: "spell_shadow_chilltouch", fv: "cambia", d: "Hasta un 20 % más de alcance para tus hechizos de Sombras." },
      { id: "s7", n: "Tortura mental", en: "Mind Flay", r: 2, c: 2, max: 1, i: "spell_shadow_siphonmana", d: "Canalización de daño de Sombras que ralentiza un 50 %." },
      { id: "s8", n: "Alarido psíquico mejorado", en: "Improved Psychic Scream", r: 2, c: 1, max: 2, i: "spell_shadow_psychicscream", req: "s2", fv: "cambia", d: "Alarido psíquico se reutiliza hasta 4 s antes." },
      { id: "s9", n: "Tortura mental mejorada", en: "Improved Mind Flay", r: 2, c: 3, max: 2, i: "spell_shadow_soulleech_2", fv: "nuevo", req: "s7", d: "Cada tick de Tortura mental hace hasta un 25 % más de daño que el anterior." },
      { id: "s10", n: "Inspiración oscura", en: "Dark Inspiration", r: 3, c: 0, max: 5, i: "spell_warlock_demonsoul", fv: "nuevo", d: "Explosión mental y Tortura mental completa os dan a ti y a tu grupo más Espíritu durante 10 s." },
      { id: "s11", n: "Abrazo vampírico", en: "Vampiric Embrace", r: 3, c: 1, max: 1, i: "spell_shadow_unsummonbuilding", fv: "cambia", d: "Tu grupo se cura un 10 % de tu daño de Sombras durante 30 s." },
      { id: "s12", n: "Tejido de las Sombras", en: "Shadow Weaving", r: 3, c: 2, max: 3, i: "spell_shadow_blackplague", fv: "cambia", d: "Tus hechizos de Sombras hacen que el objetivo reciba un 3 % más de daño de Sombras; se acumula hasta 5 veces." },
      { id: "s13", n: "Silencio", en: "Silence", r: 4, c: 0, max: 1, i: "spell_shadow_impphaseshift", fv: "cambia", d: "Silencia al objetivo 5 s." },
      { id: "s14", n: "Contagio devorador", en: "Devouring Contagion", r: 4, c: 2, max: 2, i: "spell_shadow_devouringplague", fv: "nuevo", d: "Peste devoradora cuesta menos y, al morir el objetivo, salta a dos enemigos cercanos." },
      { id: "s15", n: "Muerte prematura", en: "Early Demise", r: 5, c: 0, max: 2, i: "spell_shadow_demonicfortitude", fv: "nuevo", d: "Palabra de las Sombras: muerte tiene hasta un 30 % más de crítico contra objetivos con poca salud." },
      { id: "s16", n: "Oscuridad", en: "Darkness", r: 5, c: 2, max: 5, i: "spell_shadow_twilight", d: "Hasta un 10 % más de daño de Sombras." },
      { id: "s17", n: "Forma de las Sombras", en: "Shadowform", r: 6, c: 1, max: 1, i: "spell_shadow_shadowform", req: "s11", d: "Más daño de Sombras, la mitad de maná en ellos y menos daño Físico recibido. No puedes curar." }
    ]}
  ];

  WF.trainer.sacerdote = {
    info: {
      lheal: { n: "Sanación inferior", en: "Lesser Heal", i: "spell_holy_lesserheal", p: "clave", d: "Curación pequeña y lenta para los primeros niveles." },
      pwf: { n: "Palabra de poder: entereza", en: "Power Word: Fortitude", i: "spell_holy_wordfortitude", p: "clave", d: "Más Aguante para el objetivo durante 30 min." },
      smite: { n: "Castigar", en: "Smite", i: "spell_holy_holysmite", p: "clave", sp: { sombras: "clave:1" }, d: "Daño Sagrado con tiempo de lanzamiento." },
      swp: { n: "Palabra de las Sombras: dolor", en: "Shadow Word: Pain", i: "spell_shadow_shadowwordpain", p: "clave", d: "Daño de Sombras durante 18 s." },
      pws: { n: "Palabra de poder: escudo", en: "Power Word: Shield", i: "spell_holy_powerwordshield", p: "clave", d: "Escudo que absorbe daño. En Forever se puede renovar." },
      renew: { n: "Renovar", en: "Renew", i: "spell_holy_renew", p: "clave", sp: { sombras: "clave:26" }, d: "Curación en el tiempo. Varios sacerdotes pueden tenerlo en el mismo objetivo." },
      fade: { n: "Desvanecerse", en: "Fade", i: "spell_magic_lesserinvisibilty", p: "opcional", d: "Reduces tu amenaza unos segundos. En Forever, el doble." },
      mb: { n: "Explosión mental", en: "Mind Blast", i: "spell_shadow_unholyfrenzy", p: "util", sp: { disciplina: "clave:24", sombras: "clave" }, d: "Daño de Sombras fuerte. Buena apertura." },
      rez: { n: "Resurrección", en: "Resurrection", i: "spell_holy_resurrection", p: "clave", sp: { sombras: "util" }, d: "Resucita a un aliado muerto." },
      ifire: { n: "Fuego interno", en: "Inner Fire", i: "spell_holy_innerfire", p: "clave", d: "Más armadura y poder de ataque durante 10 min." },
      scream: { n: "Alarido psíquico", en: "Psychic Scream", i: "spell_shadow_psychicscream", p: "clave", d: "Los enemigos cercanos huyen de miedo." },
      cdisease: { n: "Curar enfermedad", en: "Cure Disease", i: "spell_holy_nullifydisease", p: "opcional", d: "Quita una enfermedad." },
      heal: { n: "Sanar", en: "Heal", i: "spell_holy_heal", p: "clave", sp: { sombras: "util" }, d: "Curación mediana." },
      dispel: { n: "Disipar magia", en: "Dispel Magic", i: "spell_holy_dispelmagic", p: "clave", sp: { sombras: "util" }, d: "Quita magia de un aliado o de un enemigo." },
      dplague: { n: "Peste devoradora", en: "Devouring Plague", i: "spell_shadow_devouringplague", p: "clave", sp: { sagrado: "util" }, fv: true, d: "Daño de Sombras en el tiempo que te cura. En Forever la aprenden todas las razas." },
      fward: { n: "Resguardo de miedo", en: "Fear Ward", i: "spell_holy_excorcism", p: "util", fv: true, d: "El objetivo resiste el siguiente efecto de miedo. En Forever para todas las razas." },
      shackle: { n: "Grilletes de no-muerto", en: "Shackle Undead", i: "spell_nature_slow", p: "opcional", d: "Inmoviliza a un no-muerto." },
      fheal: { n: "Sanación relámpago", en: "Flash Heal", i: "spell_holy_flashheal", p: "clave", d: "Curación rápida y cara." },
      hfire: { n: "Fuego sagrado", en: "Holy Fire", i: "spell_holy_searinglight", p: "util", sp: { sagrado: "clave", disciplina: "clave" }, d: "Daño Sagrado fuerte más quemadura." },
      holynova: { n: "Nova Sagrada", en: "Holy Nova", i: "spell_holy_holynova", p: "util", tal: "Nova Sagrada" },
      ifocus: { n: "Enfoque interno", en: "Inner Focus", i: "spell_frost_windwalkon", p: "util", tal: "Enfoque interno" },
      flay: { n: "Tortura mental", en: "Mind Flay", i: "spell_shadow_siphonmana", p: "clave", tal: "Tortura mental" },
      soothe: { n: "Calmar mente", en: "Mind Soothe", i: "spell_holy_mindsooth", p: "opcional", d: "Reduce la distancia a la que te detecta un humanoide." },
      vision: { n: "Visión mental", en: "Mind Vision", i: "spell_holy_mindvision", p: "opcional", d: "Ves a través de los ojos del objetivo." },
      manaburn: { n: "Quemadura de maná", en: "Mana Burn", i: "spell_shadow_manaburn", p: "opcional", d: "Quema maná del objetivo y le hace daño." },
      ve: { n: "Abrazo vampírico", en: "Vampiric Embrace", i: "spell_shadow_unsummonbuilding", p: "clave", tal: "Abrazo vampírico" },
      dspirit: { n: "Espíritu divino", en: "Divine Spirit", i: "spell_holy_divinespirit", p: "clave", fv: true, d: "Más Espíritu para el objetivo. En Forever ya no es talento." },
      mc: { n: "Control mental", en: "Mind Control", i: "spell_shadow_shadowworddominate", p: "opcional", d: "Controlas a un humanoide mientras canalizas." },
      penance: { n: "Penitencia", en: "Penance", i: "spell_holy_penance", p: "clave", tal: "Penitencia" },
      poh: { n: "Rezo de sanación", en: "Prayer of Healing", i: "spell_holy_prayerofhealing02", p: "util", sp: { sagrado: "clave" }, d: "Cura al grupo del objetivo y a sus mascotas." },
      sprot: { n: "Protección contra las Sombras", en: "Shadow Protection", i: "spell_shadow_antishadow", p: "opcional", d: "Más resistencia a las Sombras para el objetivo." },
      silence: { n: "Silencio", en: "Silence", i: "spell_shadow_impphaseshift", p: "util", tal: "Silencio" },
      adisease: { n: "Suprimir enfermedad", en: "Abolish Disease", i: "spell_nature_nullifydisease", p: "opcional", d: "Quita enfermedades durante unos segundos." },
      swd: { n: "Palabra de las Sombras: muerte", en: "Shadow Word: Death", i: "spell_shadow_demonicfortitude", p: "util", sp: { sombras: "clave" }, fv: true, d: "Remate instantáneo de Sombras. Si no mata, te devuelve parte del daño. 15 s de reutilización." },
      levitate: { n: "Levitar", en: "Levitate", i: "spell_holy_layonhands", p: "opcional", d: "Caes despacio y caminas sobre el agua." },
      shadowform: { n: "Forma de las Sombras", en: "Shadowform", i: "spell_shadow_shadowform", p: "clave", tal: "Forma de las Sombras" },
      gheal: { n: "Sanación superior", en: "Greater Heal", i: "spell_holy_greaterheal", p: "util", sp: { sagrado: "clave", disciplina: "clave" }, d: "Curación grande y lenta." },
      lightwell: { n: "Pozo de luz", en: "Lightwell", i: "spell_holy_summonlightwell", p: "opcional", d: "Pozo del que tus aliados pueden tomar curación." },
      pi: { n: "Infusión de poder", en: "Power Infusion", i: "spell_holy_powerinfusion", p: "clave", tal: "Infusión de poder" },
      pom: { n: "Rezo de alivio", en: "Prayer of Mending", i: "spell_holy_prayerofmendingtga", p: "clave", tal: "Rezo de alivio" },
      pfort: { n: "Rezo de entereza", en: "Prayer of Fortitude", i: "spell_holy_prayeroffortitude", p: "opcional", d: "Entereza para todo el grupo. Se aprende con un libro." },
      psprot: { n: "Rezo de protección contra las Sombras", en: "Prayer of Shadow Protection", i: "spell_holy_prayerofshadowprotection", p: "opcional", d: "Protección contra las Sombras para el grupo. Libro." },
      pspirit: { n: "Rezo de espíritu", en: "Prayer of Spirit", i: "spell_holy_prayerofspirit", p: "opcional", d: "Espíritu divino para todo el grupo." },
      dprayer: { n: "Rezo desesperado", en: "Desperate Prayer", i: "spell_holy_restoration", p: "clave", race: ["enano"], d: "Racial de Enano: curación instantánea sin coste de maná." },
      chastise: { n: "Escarmiento", en: "Chastise", i: "spell_holy_chastise", p: "util", race: ["enano"], d: "Racial de Enano: daño Sagrado que enraíza a algunos enemigos." },
      cflash: { n: "Destello desconcertante", en: "Confounding Flash", i: "ability_paladin_blindinglight2", p: "util", race: ["gnomo"], fv: true, d: "Racial de Gnomo: control en área." },
      cplan: { n: "Plan de contingencia", en: "Contingency Plan", i: "ability_priest_soulwarding", p: "util", race: ["gnomo"], fv: true, d: "Racial de Gnomo: te salva de un golpe mortal." },
      dgrace: { n: "Gracia divina", en: "Divine Grace", i: "ability_priest_savinggrace", p: "util", race: ["humano"], fv: true, d: "Racial de Humano." },
      feedback: { n: "Retroalimentación", en: "Feedback", i: "spell_shadow_ritualofsacrifice", p: "opcional", race: ["humano"], d: "Racial de Humano: quema el maná de quien te lance hechizos." },
      starshards: { n: "Astillas estelares", en: "Starshards", i: "spell_arcane_starfire", p: "util", race: ["elfo"], d: "Racial de Elfo de la noche: daño Arcano en el tiempo. 30 s de reutilización en Forever." },
      egrace: { n: "Gracia de Elune", en: "Elune's Grace", i: "spell_holy_elunesgrace", p: "opcional", race: ["elfo"], d: "Racial de Elfo de la noche: menos daño a distancia recibido." },
      hex: { n: "Maleficio de debilidad", en: "Hex of Weakness", i: "spell_shadow_fingerofdeath", p: "util", race: ["trol"], d: "Racial de Trol: el objetivo hace menos daño y recibe menos curación." },
      sguard: { n: "Guardia de las Sombras", en: "Shadowguard", i: "spell_nature_lightningshield", p: "util", race: ["trol"], d: "Racial de Trol: escudo que daña a quien te golpea." },
      tweak: { n: "Toque de debilidad", en: "Touch of Weakness", i: "spell_shadow_deadofnight", p: "util", race: ["nomuerto"], d: "Racial de No-muerto: el primer atacante cuerpo a cuerpo recibe daño y pega menos." },
      dsac: { n: "Sacrificio oscuro", en: "Dark Sacrifice", i: "spell_holy_powerinfusion_shadow", p: "util", race: ["nomuerto"], fv: true, d: "Racial de No-muerto nueva en Forever." }
    },
    train: [
      [1, "lheal", 1, ""], [1, "pwf", 1, "10c"], [1, "smite", 1, ""],
      [4, "lheal", 2, "1s"], [4, "swp", 1, "1s"],
      [6, "pws", 1, "1s"], [6, "smite", 2, "1s"],
      [8, "renew", 1, "2s"], [8, "fade", 1, "2s"],
      [10, "cflash", 1, "", "m"], [10, "dprayer", 1, "", "m"], [10, "dgrace", 1, "", "m"], [10, "hex", 1, "", "m"], [10, "starshards", 1, "", "m"], [10, "tweak", 1, "", "m"],
      [10, "mb", 1, "3s"], [10, "rez", 1, "3s"], [10, "swp", 2, "3s"], [10, "lheal", 3, "3s"],
      [12, "ifire", 1, "8s"], [12, "pwf", 2, "8s"], [12, "pws", 2, "8s"],
      [14, "scream", 1, "9s"], [14, "renew", 2, "9s"], [14, "cdisease", 1, "9s"], [14, "smite", 3, "9s"],
      [16, "mb", 2, "14s"], [16, "heal", 1, "14s"],
      [18, "dgrace", 2, "15s"], [18, "pws", 3, "15s"], [18, "swp", 3, "15s"], [18, "dispel", 1, "15s"], [18, "dprayer", 2, ""], [18, "starshards", 2, ""],
      [20, "chastise", 1, "", "m"], [20, "cplan", 1, "", "m"], [20, "dsac", 1, "", "m"], [20, "egrace", 1, "", "m"], [20, "feedback", 1, "", "m"], [20, "sguard", 1, "", "m"],
      [20, "dplague", 1, "21s"], [20, "fward", 1, "21s"], [20, "ifire", 2, "21s"], [20, "renew", 3, "21s"], [20, "shackle", 1, "21s"],
      [20, "tweak", 2, ""], [20, "fheal", 1, "21s"], [20, "hfire", 1, "21s"], [20, "holynova", 1, "", "t"], [20, "ifocus", 1, "", "t"], [20, "flay", 1, "", "t"],
      [20, "soothe", 1, "21s"], [20, "fade", 2, "21s"], [20, "hex", 2, ""],
      [22, "mb", 3, "33s"], [22, "vision", 1, "33s"], [22, "heal", 2, "33s"], [22, "rez", 2, "33s"], [22, "smite", 4, "33s"],
      [24, "pwf", 3, "50s"], [24, "pws", 4, "50s"], [24, "manaburn", 1, "50s"], [24, "hfire", 2, "50s"],
      [25, "ve", 1, "", "t"],
      [26, "renew", 4, "52s"], [26, "swp", 4, "52s"], [26, "dprayer", 3, ""], [26, "dgrace", 3, "52s"], [26, "fheal", 2, "52s"], [26, "starshards", 3, ""],
      [28, "dplague", 2, "53s"], [28, "mb", 4, "53s"], [28, "sguard", 2, ""], [28, "heal", 3, "53s"], [28, "holynova", 2, "53s", "t"], [28, "flay", 2, "53s", "t"], [28, "scream", 2, "53s"],
      [30, "dsac", 2, ""], [30, "dspirit", 1, "56s"], [30, "ifire", 3, "56s"], [30, "pws", 5, "56s"], [30, "tweak", 3, ""], [30, "mc", 1, "56s"],
      [30, "penance", 1, "", "t"], [30, "poh", 1, "56s"], [30, "sprot", 1, "56s"], [30, "silence", 1, "", "t"], [30, "chastise", 2, ""], [30, "cplan", 2, ""],
      [30, "fade", 3, "56s"], [30, "feedback", 2, "56s"], [30, "hex", 3, ""], [30, "hfire", 3, "56s"], [30, "smite", 5, "56s"],
      [32, "adisease", 1, "80s"], [32, "renew", 5, "80s"], [32, "swd", 1, "80s"], [32, "fheal", 3, "80s"], [32, "manaburn", 2, "80s"],
      [34, "dprayer", 4, ""], [34, "mb", 5, "90s"], [34, "swp", 5, "90s"], [34, "levitate", 1, "90s"], [34, "dgrace", 4, "90s"], [34, "heal", 4, "90s"],
      [34, "rez", 3, "90s"], [34, "starshards", 4, ""],
      [36, "dplague", 3, "1g"], [36, "dispel", 2, "1g"], [36, "pwf", 4, "1g"], [36, "pws", 6, "1g"], [36, "sguard", 3, ""], [36, "hfire", 4, "1g"],
      [36, "holynova", 3, "1g", "t"], [36, "flay", 3, "1g", "t"], [36, "soothe", 2, "1g"],
      [38, "renew", 6, "1g20s"], [38, "fheal", 4, "1g20s"], [38, "smite", 6, "1g20s"],
      [40, "dsac", 3, ""], [40, "dspirit", 2, "1g30s"], [40, "ifire", 4, "1g30s"], [40, "mb", 6, "1g30s"], [40, "swd", 2, "1g30s"], [40, "shadowform", 1, "", "t"],
      [40, "tweak", 4, ""], [40, "gheal", 1, "1g30s"], [40, "lightwell", 1, "1g30s"], [40, "pi", 1, "", "t"], [40, "pom", 1, "", "t"], [40, "chastise", 3, ""],
      [40, "cplan", 3, ""], [40, "fade", 4, "1g30s"], [40, "feedback", 3, "1g30s"], [40, "hex", 4, ""], [40, "manaburn", 3, "1g30s"], [40, "penance", 2, "1g30s", "t"],
      [40, "poh", 2, "1g30s"], [40, "shackle", 2, "1g30s"],
      [42, "pws", 7, "1g40s"], [42, "swp", 6, "1g40s"], [42, "dprayer", 5, ""], [42, "dgrace", 5, "1g40s"], [42, "hfire", 5, "1g40s"], [42, "scream", 3, "1g40s"],
      [42, "sprot", 2, "1g40s"], [42, "starshards", 5, ""],
      [44, "dplague", 4, "1g60s"], [44, "flay", 4, "1g60s", "t"], [44, "sguard", 4, ""], [44, "fheal", 5, "1g60s"], [44, "holynova", 4, "1g60s", "t"], [44, "mc", 2, "1g60s"],
      [44, "vision", 2, "1g60s"], [44, "renew", 7, "1g60s"],
      [46, "mb", 7, "1g70s"], [46, "gheal", 2, "1g70s"], [46, "rez", 4, "1g70s"], [46, "smite", 7, "1g70s"],
      [48, "pws", 8, "1g80s"], [48, "swd", 3, "1g80s"], [48, "pfort", 1, "", "l"], [48, "hfire", 6, "1g80s"], [48, "manaburn", 4, "1g80s"], [48, "pwf", 5, "1g80s"],
      [50, "dsac", 4, ""], [50, "dspirit", 3, "2g"], [50, "ifire", 5, "2g"], [50, "renew", 8, "2g"], [50, "swp", 7, "2g"], [50, "tweak", 5, ""], [50, "chastise", 4, ""],
      [50, "cplan", 4, ""], [50, "dprayer", 6, ""], [50, "dgrace", 6, "2g"], [50, "fade", 5, "2g"], [50, "feedback", 4, "2g"], [50, "fheal", 6, "2g"], [50, "hex", 5, ""],
      [50, "lightwell", 2, "2g"], [50, "penance", 3, "2g", "t"], [50, "poh", 3, "2g"], [50, "pom", 2, "2g", "t"], [50, "starshards", 6, ""],
      [52, "dplague", 5, "2g40s"], [52, "mb", 8, "2g40s"], [52, "flay", 5, "2g40s", "t"], [52, "sguard", 5, ""], [52, "gheal", 3, "2g40s"], [52, "holynova", 5, "2g40s", "t"],
      [52, "soothe", 3, "2g40s"],
      [54, "pws", 9, "2g50s"], [54, "hfire", 7, "2g50s"], [54, "smite", 8, "2g50s"],
      [56, "renew", 9, "2g60s"], [56, "swd", 4, "2g60s"], [56, "psprot", 1, "", "l"], [56, "fheal", 7, "2g60s"], [56, "manaburn", 5, "2g60s"], [56, "scream", 4, "2g60s"],
      [56, "sprot", 3, "2g60s"],
      [58, "mb", 9, "2g70s"], [58, "swp", 8, "2g70s"], [58, "dprayer", 7, ""], [58, "dgrace", 7, "2g70s"], [58, "gheal", 4, "2g70s"], [58, "mc", 3, "2g70s"],
      [58, "rez", 5, "2g70s"], [58, "starshards", 7, ""],
      [60, "dplague", 6, "2g80s"], [60, "dspirit", 4, "2g80s"], [60, "ifire", 6, "2g80s"], [60, "flay", 6, "2g80s", "t"], [60, "pwf", 6, "2g80s"], [60, "pws", 10, "2g80s"],
      [60, "sguard", 6, ""], [60, "pspirit", 1, "2g80s"], [60, "chastise", 5, ""], [60, "cplan", 5, ""], [60, "dsac", 5, ""], [60, "fade", 6, "2g80s"],
      [60, "feedback", 5, "2g80s"], [60, "gheal", 5, "", "l"], [60, "hex", 6, ""], [60, "hfire", 8, "2g80s"], [60, "holynova", 6, "2g80s", "t"], [60, "lightwell", 3, ""],
      [60, "penance", 4, "2g80s", "t"], [60, "pfort", 2, "", "l"], [60, "poh", 4, "2g80s"], [60, "poh", 5, "", "l"], [60, "pom", 3, "2g80s", "t"], [60, "renew", 10, "", "l"],
      [60, "shackle", 3, "2g80s"], [60, "tweak", 6, ""]
    ]
  };
})();
