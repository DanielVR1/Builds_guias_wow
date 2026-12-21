/*
 * Árboles de talentos de WoW: Forever.
 * Cuadrícula de 4 columnas (c: 0–3) por 7 filas (r: 0–6). La fila r pide 5·r puntos en su árbol.
 * `req`: id del talento que hay que tener al máximo (la flecha del árbol; puede ser vertical u horizontal).
 * `en`: nombre en inglés, para buscarlo. `i`: icono del juego (CDN de Wowhead).
 * `fv`: "nuevo" si no existía en Classic; "cambia" si existía con otro efecto o en otro sitio.
 * Estructura según las calculadoras de Forever de guiahunterbm.com (Cazador) y wowtbc.gg
 * (Cazador y Paladín), contrastada con la de Wowhead en diciembre de 2026. Descripciones resumidas para esta guía.
 */
window.WF = window.WF || {};

WF.iconUrl = function (name, size) {
  return "https://wow.zamimg.com/images/wow/icons/" + (size || "large") + "/" + name + ".jpg";
};

WF.talentTrees = {
  cazador: [
    { id: "bm", name: "Dominio de bestias", talents: [
      { id: "bm1", n: "Aspectos letales", en: "Deadly Aspects", r: 0, c: 1, max: 5, i: "spell_nature_ravenform", fv: "cambia", d: "Con Aspecto del halcón, tu Disparo automático puede acelerar tus disparos un 30 % durante 12 s. Con Aspecto de la bestia, pasa lo mismo con tus golpes cuerpo a cuerpo." },
      { id: "bm2", n: "Entrenamiento en aguante", en: "Endurance Training", r: 0, c: 2, max: 5, i: "spell_nature_reincarnation", d: "Más salud y armadura para tus mascotas: hasta un 15 % con 5 puntos." },
      { id: "bm3", n: "Fuego enfocado", en: "Focused Fire", r: 1, c: 0, max: 2, i: "inv_weapon_crossbow_10", fv: "nuevo", d: "Mientras tu mascota está fuera, tú y ella hacéis más daño." },
      { id: "bm4", n: "Aspecto del mono mejorado", en: "Improved Aspect of the Monkey", r: 1, c: 1, max: 3, i: "ability_hunter_aspectofthemonkey", fv: "cambia", d: "Más esquiva con Aspecto del mono, y tu mascota recibe la mitad del efecto." },
      { id: "bm5", n: "Revivir mascota mejorado", en: "Improved Revive Pet", r: 1, c: 2, max: 2, i: "ability_hunter_beastsoothe", d: "Revivir mascota es más rápido y barato, y tu mascota vuelve con más salud." },
      { id: "bm6", n: "Encontrar camino", en: "Pathfinding", r: 2, c: 0, max: 2, i: "ability_mount_jungletiger", d: "Aspecto del guepardo y Aspecto de la manada te dan más velocidad." },
      { id: "bm7", n: "Rapidez de bestias", en: "Bestial Swiftness", r: 2, c: 1, max: 1, i: "ability_druid_dash", d: "Tus mascotas corren un 30 % más rápido." },
      { id: "bm8", n: "Furia desatada", en: "Unleashed Fury", r: 2, c: 2, max: 5, i: "ability_bullrush", d: "Tus mascotas y halcones hacen hasta un 15 % más de daño." },
      { id: "bm9", n: "Sanar mascota mejorado", en: "Improved Mend Pet", r: 3, c: 0, max: 2, i: "ability_hunter_mendpet", d: "Aliviar mascota cuesta menos y puede quitarle a tu mascota una maldición, enfermedad, magia o veneno." },
      { id: "bm10", n: "Ferocidad", en: "Ferocity", r: 3, c: 2, max: 5, i: "inv_misc_monsterclaw_04", d: "Hasta un 10 % más de crítico para tus mascotas y halcones." },
      { id: "bm11", n: "Invocar halcón", en: "Summon Hawk", r: 3, c: 3, max: 1, i: "ability_hunter_animalhandler", fv: "nuevo", d: "Lanza un halcón contra tu objetivo durante 18 s; puede haber dos a la vez. Comparte reutilización con Disparo Arcano. Su daño bajó un 25 % en diciembre." },
      { id: "bm12", n: "Vínculo de espíritu", en: "Spirit Bond", r: 4, c: 0, max: 2, i: "ability_druid_demoralizingroar", d: "Mientras tu mascota está fuera, tú y ella recuperáis salud cada 10 s." },
      { id: "bm13", n: "Intimidación", en: "Intimidation", r: 4, c: 1, max: 1, i: "ability_devour", req: "bm7", fv: "cambia", d: "El siguiente golpe de tu mascota aturde 3 s, tiene mucho más crítico y genera mucha amenaza. 1 min de reutilización." },
      { id: "bm14", n: "Disciplina de bestias", en: "Bestial Discipline", r: 4, c: 3, max: 2, i: "spell_nature_abolishmagic", fv: "cambia", d: "Más regeneración de foco para tu mascota, y parte de tu regeneración de maná sigue mientras lanzas." },
      { id: "bm15", n: "Frenesí", en: "Frenzy", r: 5, c: 2, max: 5, i: "inv_misc_monsterclaw_03", req: "bm10", d: "Tras un golpe crítico, tu mascota ataca más rápido durante 8 s." },
      { id: "bm16", n: "Ira de bestias", en: "Bestial Wrath", r: 6, c: 1, max: 1, i: "ability_druid_ferociousbite", req: "bm13", d: "Tu mascota hace un 50 % más de daño durante 18 s y nada la detiene salvo la muerte. 2 min de reutilización." }
    ]},
    { id: "mm", name: "Puntería", talents: [
      { id: "mm1", n: "Ojo de águila", en: "Hawk Eye", r: 0, c: 0, max: 3, i: "ability_townwatch", d: "Más alcance con armas a distancia: hasta 6 m con 3 puntos." },
      { id: "mm2", n: "Disparo de concusión mejorado", en: "Improved Concussive Shot", r: 0, c: 1, max: 5, i: "spell_frost_stun", d: "Disparo de concusión puede aturdir al objetivo 3 s." },
      { id: "mm3", n: "Ataques letales", en: "Lethal Attacks", r: 0, c: 2, max: 5, i: "ability_searingarrow", fv: "cambia", d: "Hasta un 5 % más de crítico con todos los ataques. Tu mascota escala con tu crítico." },
      { id: "mm4", n: "Picaduras mejoradas", en: "Improved Stings", r: 1, c: 0, max: 3, i: "ability_hunter_quickshot", fv: "nuevo", d: "Picadura de serpiente hace más daño, Picadura de víbora se reutiliza antes y Picadura de escórpido dura más." },
      { id: "mm5", n: "Eficacia", en: "Efficiency", r: 1, c: 1, max: 5, i: "spell_frost_wizardmark", d: "Disparos, picaduras y golpes cuerpo a cuerpo cuestan menos maná." },
      { id: "mm6", n: "Afinar la puntería", en: "Careful Aim", r: 1, c: 2, max: 5, i: "ability_hunter_zenarchery", fv: "nuevo", d: "Tu Intelecto se suma a tu poder de ataque: el 100 % con 5 puntos." },
      { id: "mm7", n: "Matanza rápida", en: "Rapid Killing", r: 2, c: 0, max: 2, i: "ability_hunter_rapidkilling", fv: "nuevo", d: "Fuego rápido se reutiliza antes, y al matar un enemigo tu siguiente disparo hace más daño." },
      { id: "mm8", n: "Disparo Arcano mejorado", en: "Improved Arcane Shot", r: 2, c: 1, max: 5, i: "ability_impalingbolt", d: "Disparo Arcano se reutiliza antes." },
      { id: "mm9", n: "Lobo solitario", en: "Lone Wolf", r: 2, c: 3, max: 1, i: "ability_mount_whitedirewolf", fv: "nuevo", d: "Haces más daño mientras no tienes mascota (15 % tras el ajuste de diciembre)." },
      { id: "mm10", n: "Aura de disparo certero", en: "Trueshot Aura", r: 3, c: 1, max: 1, i: "ability_trueshot", fv: "cambia", d: "Más poder de ataque a distancia para tu grupo o banda." },
      { id: "mm11", n: "Disparos mortales", en: "Mortal Shots", r: 3, c: 2, max: 5, i: "ability_piercedamage", req: "mm6", d: "Los críticos a distancia hacen más daño: hasta un 30 % más con 5 puntos." },
      { id: "mm12", n: "Recuperación rápida", en: "Rapid Recuperation", r: 4, c: 0, max: 2, i: "ability_hunter_rapidregeneration", req: "mm7", fv: "nuevo", d: "Al aplicar Picadura de serpiente, parte de tu regeneración de maná sigue mientras lanzas." },
      { id: "mm13", n: "Aluvión", en: "Barrage", r: 4, c: 2, max: 3, i: "ability_upgrademoonglaive", fv: "cambia", d: "Disparo múltiple, Disparo de puntería y Descarga hacen más daño." },
      { id: "mm14", n: "Disparo disperso", en: "Scatter Shot", r: 4, c: 3, max: 1, i: "ability_golemstormbolt", d: "Disparo corto que desorienta al objetivo 4 s." },
      { id: "mm15", n: "Especialización en armas a distancia", en: "Ranged Weapon Specialization", r: 5, c: 2, max: 5, i: "inv_weapon_rifle_06", d: "Más daño con armas a distancia." },
      { id: "mm16", n: "Disparo de francotirador", en: "Sniper Shot", r: 6, c: 1, max: 1, i: "hunter_pvp_snipershot", req: "mm10", fv: "nuevo", d: "Disparo de largo alcance con tiempo de lanzamiento que amplía el alcance de tus siguientes disparos." }
    ]},
    { id: "sv", name: "Supervivencia", talents: [
      { id: "sv1", n: "Rastreo mejorado", en: "Improved Tracking", r: 0, c: 1, max: 5, i: "inv_misc_head_dragon_black", fv: "nuevo", d: "Haces más daño al tipo de criatura que estás rastreando." },
      { id: "sv2", n: "Desvío", en: "Deflection", r: 0, c: 2, max: 5, i: "ability_parry", d: "Más probabilidad de parar." },
      { id: "sv3", n: "Atrapamiento", en: "Entrapment", r: 1, c: 0, max: 5, i: "spell_nature_stranglevines", fv: "cambia", d: "Tus trampas inmovilizan un momento a los enemigos que las activan." },
      { id: "sv4", n: "Golpes salvajes", en: "Savage Strikes", r: 1, c: 1, max: 2, i: "ability_racial_bloodrage", d: "Más crítico con tus ataques cuerpo a cuerpo." },
      { id: "sv5", n: "Sobrevividor", en: "Survivalist", r: 1, c: 2, max: 5, i: "spell_shadow_twilight", d: "Más salud total: hasta un 10 % con 5 puntos." },
      { id: "sv6", n: "Cortar alas mejorado", en: "Improved Wing Clip", r: 1, c: 3, max: 3, i: "ability_rogue_trip", d: "Cortar alas puede inmovilizar al objetivo 5 s." },
      { id: "sv7", n: "Trampas inteligentes", en: "Clever Traps", r: 2, c: 0, max: 2, i: "spell_nature_timestop", d: "Las trampas de control duran más y las de daño hacen más daño." },
      { id: "sv8", n: "Pies de plomo", en: "Surefooted", r: 2, c: 1, max: 3, i: "ability_kick", d: "Más probabilidad de golpe y menos tiempo ralentizado." },
      { id: "sv9", n: "Disuasión", en: "Deterrence", r: 2, c: 2, max: 1, i: "ability_whirlwind", d: "Mucha más esquiva y parada durante 10 s." },
      { id: "sv10", n: "Tácticas de supervivencia", en: "Survival Tactics", r: 3, c: 0, max: 2, i: "ability_ensnare", fv: "nuevo", d: "Tus trampas y Fingir muerte fallan menos." },
      { id: "sv11", n: "Filo de depredador", en: "Predator's Edge", r: 3, c: 1, max: 5, i: "ability_dualwield", fv: "nuevo", d: "Críticos cuerpo a cuerpo más fuertes y más daño con la mano izquierda." },
      { id: "sv12", n: "Contraataque", en: "Counterattack", r: 3, c: 2, max: 1, i: "ability_warrior_challange", req: "sv9", d: "Golpe tras parar un ataque: inmoviliza 5 s y no se puede evitar." },
      { id: "sv13", n: "Ingenio", en: "Resourcefulness", r: 4, c: 0, max: 2, i: "ability_hunter_resourcefulness", fv: "nuevo", d: "Trampas y golpes cuerpo a cuerpo cuestan menos; tus críticos pueden dejarte recuperar maná mientras lanzas." },
      { id: "sv14", n: "Exponer presa", en: "Expose Prey", r: 4, c: 1, max: 2, i: "ability_hunter_swiftstrike", fv: "nuevo", d: "Contra objetivos con tu Marca del cazador, tus ataques pueden activar Mordedura de mangosta." },
      { id: "sv15", n: "Disciplina de superviviente", en: "Survivalist's Discipline", r: 4, c: 2, max: 2, i: "ability_hunter_mastertactitian", fv: "nuevo", d: "Tus trampas y Disuasión se reutilizan antes." },
      { id: "sv16", n: "Patada de zancudo", en: "Strider Kick", r: 4, c: 3, max: 1, i: "ability_hunter_pet_tallstrider", fv: "nuevo", d: "Patada con todo el daño de tu arma que te da velocidad 3 s. Comparte reutilización con Disparo de puntería y Disparo múltiple." },
      { id: "sv17", n: "Reflejos de relámpago", en: "Lightning Reflexes", r: 5, c: 2, max: 5, i: "spell_nature_invisibilty", d: "Más Agilidad: hasta un 15 % con 5 puntos." },
      { id: "sv18", n: "Golpes lacerantes", en: "Lacerating Strikes", r: 6, c: 1, max: 1, i: "ability_gouge", req: "sv14", fv: "nuevo", d: "Mordedura de mangosta también provoca una hemorragia." }
    ]}
  ],

  paladin: [
    { id: "holy", name: "Sagrado", talents: [
      { id: "h1", n: "Concentración espiritual", en: "Spiritual Focus", r: 0, c: 1, max: 5, i: "spell_arcane_blink", d: "Destello de Luz, Luz Sagrada y Vigilia de la Luz pueden no perder tiempo de lanzamiento al recibir daño (hasta un 70 %)." },
      { id: "h2", n: "Fuerza divina", en: "Divine Strength", r: 0, c: 2, max: 5, i: "ability_golemthunderclap", d: "Hasta un 10 % más de Fuerza." },
      { id: "h3", n: "Luz sanadora", en: "Healing Light", r: 1, c: 0, max: 3, i: "spell_holy_holybolt", d: "Luz Sagrada, Destello de Luz y Choque Sagrado curan hasta un 12 % más." },
      { id: "h4", n: "Reverencia", en: "Reverence", r: 1, c: 1, max: 2, i: "spell_holy_divineillumination", fv: "nuevo", d: "Parte de tu regeneración de maná (hasta un 30 %) sigue mientras lanzas." },
      { id: "h5", n: "Sellos mejorados", en: "Improved Seals", r: 1, c: 2, max: 5, i: "ability_thunderbolt", fv: "cambia", d: "Tus sellos y Sentencias hacen hasta un 15 % más de daño." },
      { id: "h6", n: "Poder purificador", en: "Purifying Power", r: 1, c: 3, max: 2, i: "spell_holy_purifyingpower", fv: "nuevo", d: "Limpiar y Purificar cuestan menos; Exorcismo y Cólera sagrada se reutilizan antes." },
      { id: "h7", n: "Favor divino", en: "Divine Favor", r: 2, c: 0, max: 1, i: "spell_holy_heal", d: "Tu siguiente Destello de Luz, Luz Sagrada o Choque Sagrado es crítico seguro. 2 min de reutilización." },
      { id: "h8", n: "Iluminación", en: "Illumination", r: 2, c: 1, max: 5, i: "spell_holy_greaterheal", req: "h4", d: "Tus sanaciones críticas te devuelven maná: el 70 % del coste base con 5 puntos." },
      { id: "h9", n: "Conducto sagrado", en: "Holy Conduit", r: 2, c: 2, max: 2, i: "spell_holy_devineaegis", fv: "nuevo", d: "Consagración, Cólera sagrada, Exorcismo y Martillo de cólera cuestan hasta un 40 % menos de maná." },
      { id: "h10", n: "Precisión divina", en: "Divine Precision", r: 3, c: 0, max: 2, i: "spell_holy_mindsooth", fv: "nuevo", d: "Más probabilidad de golpe con hechizos Sagrados y silencios más cortos sobre ti." },
      { id: "h11", n: "Infusión de Luz", en: "Infusion of Light", r: 3, c: 1, max: 2, i: "ability_paladin_infusionoflight", fv: "nuevo", d: "Los críticos de Choque Sagrado y Destello de Luz hacen que tus Luces Sagradas se lancen 1 s más rápido durante 15 s." },
      { id: "h12", n: "Juramento de la Luz", en: "Oath of Light", r: 3, c: 2, max: 1, i: "spell_holy_greaterblessingoflight", fv: "nuevo", d: "Juras proteger a un aliado durante 1 h: tus sanaciones sobre él curan bastante más. No cuesta maná. Solo un juramento a la vez." },
      { id: "h13", n: "Tierra consagrada", en: "Consecrated Ground", r: 4, c: 0, max: 2, i: "spell_holy_innerfire", fv: "nuevo", d: "Tus hechizos Sagrados hacen más daño a los 4 primeros enemigos que entran en tu Consagración." },
      { id: "h14", n: "Choque Sagrado", en: "Holy Shock", r: 4, c: 1, max: 1, i: "spell_holy_searinglight", fv: "cambia", d: "Daña a un enemigo o sana a un aliado al instante. 10 s de reutilización." },
      { id: "h15", n: "Luz sin límites", en: "Boundless Light", r: 4, c: 2, max: 2, i: "ability_paladin_sacredcleansing", req: "h14", fv: "nuevo", d: "Choque Sagrado tiene más crítico sobre aliados que no llevan tu Juramento de la Luz." },
      { id: "h16", n: "Poder sagrado", en: "Holy Power", r: 5, c: 2, max: 5, i: "spell_holy_power", fv: "cambia", d: "Los críticos de tus hechizos Sagrados curan más: hasta un 50 % extra." },
      { id: "h17", n: "Vigilia de la Luz", en: "Light's Vigil", r: 6, c: 1, max: 1, i: "ability_paladin_judgementofthepure", req: "h14", fv: "nuevo", d: "Marca a un aliado 30 s: tu siguiente Choque Sagrado sobre él no tiene reutilización y sana a todo su grupo." }
    ]},
    { id: "prot", name: "Protección", talents: [
      { id: "p1", n: "Intelecto divino", en: "Divine Intellect", r: 0, c: 1, max: 5, i: "spell_nature_sleep", fv: "cambia", d: "Hasta un 10 % más de Intelecto." },
      { id: "p2", n: "Reducto", en: "Redoubt", r: 0, c: 2, max: 5, i: "ability_defend", d: "Al recibir golpes cuerpo a cuerpo puedes ganar un 30 % de bloqueo durante 10 s." },
      { id: "p3", n: "Precisión", en: "Precision", r: 1, c: 0, max: 3, i: "ability_rogue_ambush", d: "Hasta un 3 % más de probabilidad de golpe." },
      { id: "p4", n: "Favor del guardián", en: "Guardian's Favor", r: 1, c: 1, max: 2, i: "spell_holy_sealofprotection", d: "Bendición de protección se reutiliza antes y Bendición de libertad dura más." },
      { id: "p5", n: "Deber sagrado", en: "Sacred Duty", r: 1, c: 3, max: 2, i: "spell_holy_divineintervention", fv: "nuevo", d: "Escudo divino, Protección divina y Baluarte del templario se reutilizan antes; Abstinencia dura menos." },
      { id: "p6", n: "Baluarte del templario", en: "Templar's Bulwark", r: 2, c: 0, max: 1, i: "ability_paladin_shieldofthetemplar", fv: "nuevo", d: "Escudo que absorbe tanto daño como tu salud máxima durante 8 s. Aplica Abstinencia. 5 min de reutilización." },
      { id: "p7", n: "Martillo de justicia mejorado", en: "Improved Hammer of Justice", r: 2, c: 1, max: 3, i: "spell_holy_sealofmight", d: "Martillo de justicia se reutiliza hasta 15 s antes." },
      { id: "p8", n: "Especialización en escudos", en: "Shield Specialization", r: 2, c: 2, max: 2, i: "inv_shield_06", req: "p2", fv: "cambia", d: "Tu escudo absorbe más daño y, al bloquear, recuperas maná." },
      { id: "p9", n: "Dureza", en: "Toughness", r: 2, c: 3, max: 5, i: "spell_holy_devotion", d: "Hasta un 10 % más de armadura del equipo." },
      { id: "p10", n: "Sentencia veloz", en: "Swift Judgement", r: 3, c: 0, max: 1, i: "ability_paladin_judgementred", req: "p6", fv: "nuevo", d: "Una segunda Sentencia de corto alcance que no gasta el sello ni comparte reutilización con la normal. 1 min de reutilización." },
      { id: "p11", n: "Furia recta mejorada", en: "Improved Righteous Fury", r: 3, c: 1, max: 3, i: "spell_holy_sealoffury", fv: "cambia", d: "Con Furia recta activa recibes hasta un 12 % menos de daño." },
      { id: "p12", n: "Anticipación", en: "Anticipation", r: 3, c: 2, max: 5, i: "spell_magic_lesserinvisibilty", d: "Hasta 20 puntos más de defensa." },
      { id: "p13", n: "Estoicismo", en: "Stoicism", r: 4, c: 0, max: 2, i: "spell_holy_stoicism", fv: "nuevo", d: "Aturdimientos y encantamientos sobre ti duran menos." },
      { id: "p14", n: "Escudo Sagrado", en: "Holy Shield", r: 4, c: 1, max: 1, i: "spell_holy_blessingofprotection", fv: "cambia", d: "Un 30 % más de bloqueo durante 10 s y daño Sagrado con amenaza extra por cada bloqueo. Necesita escudo." },
      { id: "p15", n: "Ajuste de cuentas", en: "Reckoning", r: 4, c: 2, max: 5, i: "spell_holy_blessingofstrength", d: "Tras bloquear o recibir un crítico puedes ganar ataques adicionales (guarda hasta 4)." },
      { id: "p16", n: "Credo de hierro", en: "Iron Creed", r: 5, c: 2, max: 3, i: "spell_holy_improvedresistanceauras", fv: "nuevo", d: "Golpe sagrado genera más amenaza y, con Furia recta, reduce el daño que recibes." },
      { id: "p17", n: "Juramentado del escudo", en: "Shieldsworn", r: 6, c: 1, max: 1, i: "spell_holy_greaterblessingofsanctuary", req: "p14", fv: "nuevo", d: "Golpe sagrado se reutiliza antes y golpea con el escudo: activa Escudo Sagrado y te deja bloquear hechizos 6 s." }
    ]},
    { id: "ret", name: "Reprensión", talents: [
      { id: "r1", n: "Desvío", en: "Deflection", r: 0, c: 1, max: 5, i: "ability_parry", fv: "cambia", d: "Hasta un 5 % más de probabilidad de parar." },
      { id: "r2", n: "Bendición", en: "Benediction", r: 0, c: 2, max: 5, i: "spell_frost_windwalkon", fv: "cambia", d: "Tus hechizos y habilidades instantáneos cuestan hasta un 10 % menos de maná." },
      { id: "r3", n: "Sentencia mejorada", en: "Improved Judgement", r: 1, c: 0, max: 2, i: "spell_holy_righteousfury", d: "Sentencia se reutiliza hasta 2 s antes." },
      { id: "r4", n: "Convicción", en: "Conviction", r: 1, c: 1, max: 3, i: "spell_holy_retributionaura", fv: "cambia", d: "Hasta un 6 % más de crítico con hechizos y ataques." },
      { id: "r5", n: "Sentencia santificada", en: "Sanctified Judgement", r: 1, c: 2, max: 3, i: "ability_paladin_judgementblue", fv: "nuevo", d: "Sentencia te devuelve parte del maná del sello juzgado." },
      { id: "r6", n: "Vindicación", en: "Vindication", r: 2, c: 0, max: 3, i: "spell_holy_vindication", d: "Tus golpes pueden reducir el poder de ataque del objetivo." },
      { id: "r7", n: "Fe inquebrantable", en: "Unyielding Faith", r: 2, c: 1, max: 2, i: "spell_holy_unyieldingfaith", fv: "cambia", d: "Miedo y desorientación sobre ti duran menos." },
      { id: "r8", n: "Sello de orden", en: "Seal of Command", r: 2, c: 2, max: 1, i: "ability_warrior_innerrage", d: "Sello que puede infligir daño Sagrado adicional con tus golpes. Rinde más con armas lentas." },
      { id: "r9", n: "Búsqueda de la justicia", en: "Pursuit of Justice", r: 2, c: 3, max: 2, i: "spell_holy_persuitofjustice", d: "Hasta un 15 % más de velocidad, también con montura." },
      { id: "r10", n: "Ojo por ojo", en: "Eye for an Eye", r: 3, c: 0, max: 2, i: "spell_holy_eyeforaneye", d: "Los críticos que recibes devuelven parte del daño al atacante." },
      { id: "r11", n: "Árbitro sagrado", en: "Sacred Arbiter", r: 3, c: 1, max: 1, i: "inv_sword_08", fv: "nuevo", d: "Golpe sagrado hace un 20 % más de daño y renueva tus Sentencias en el objetivo." },
      { id: "r12", n: "Especialización en armas de dos manos", en: "Two-Handed Weapon Specialization", r: 3, c: 3, max: 3, i: "inv_hammer_04", fv: "cambia", d: "Con un arma a dos manos, hasta un 6 % más de daño Físico y Sagrado y menos amenaza." },
      { id: "r13", n: "Expulsar el mal", en: "Turn Evil", r: 4, c: 0, max: 2, i: "spell_holy_turnundead", fv: "nuevo", d: "Expulsar no-muertos es más rápido, se reutiliza antes y también afecta a demonios." },
      { id: "r14", n: "Arrepentimiento", en: "Repentance", r: 4, c: 1, max: 1, i: "spell_holy_prayerofhealing", fv: "cambia", d: "Incapacita a un humanoide hasta 6 s; el daño lo despierta. 1 min de reutilización." },
      { id: "r15", n: "Venganza", en: "Vengeance", r: 4, c: 2, max: 3, i: "ability_racial_avatar", req: "r8", fv: "cambia", d: "Tras un crítico, más daño Físico y Sagrado durante 30 s; se acumula hasta 5 veces." },
      { id: "r16", n: "Campeón de la Luz", en: "Champion of the Light", r: 5, c: 2, max: 5, i: "ability_paladin_enlightenedjudgements", fv: "nuevo", d: "Tu daño con hechizos aumenta según tu Intelecto, y Martillo de cólera se lanza más rápido." },
      { id: "r17", n: "Ira sin sello", en: "Unsealed Wrath", r: 6, c: 1, max: 1, i: "spell_holy_blessedresillience", req: "r14", fv: "nuevo", d: "Tus golpes guardan copias de tu sello; al cambiar de sello se gastan y cada copia puede activarse." }
    ]}
  ]
};
