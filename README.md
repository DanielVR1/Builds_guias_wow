# Bitácora de Leveo

**Guía de leveo del 1 al 60 para World of Warcraft: Forever.** Cubre las 9 clases y sus 27 ramas, con Combate feral separado en DPS y tanque: 28 repartos. Eliges tu personaje una vez y cada página te dice qué hacer a tu nivel.

Web estática en español, pensada para escritorio. Se puede instalar y usar sin conexión. No tiene servidor propio, ni compilación, ni dependencias que instalar.

---

## Contenido

- [Qué ofrece](#qué-ofrece)
- [Empezar](#empezar)
- [Páginas](#páginas)
- [Cómo está hecha](#cómo-está-hecha)
- [Estructura del proyecto](#estructura-del-proyecto)
- [Modificar y ampliar](#modificar-y-ampliar)
- [Comprobar los cambios](#comprobar-los-cambios)
- [Publicar](#publicar)
- [Fiabilidad de los datos](#fiabilidad-de-los-datos)
- [Créditos y avisos legales](#créditos-y-avisos-legales)

---

## Qué ofrece

- **Un personaje, toda la guía.** La barra superior fija clase, rama, facción, raza y nivel, y todas las páginas se adaptan. Cada clase recuerda su propio personaje.
- **Plan del nivel.** Muestra la zona recomendada, los pasos de la ruta, qué entrenar, qué talento poner y las mazmorras que se abren.
- **Mapa real de Azeroth.** Señala las zonas según tu nivel, numeradas en el orden de tu ruta, con el mapa de cada zona.
- **Calculadora de talentos.**
  - Reparto nivel a nivel para tu rama, reparto final a 60 y modo libre.
  - El Druida de Combate feral elige entre DPS (gato) y tanque (oso): cada papel tiene su reparto, su equipo, sus habilidades y sus consejos.
  - Exporta el árbol como imagen.
  - Lista los talentos clave y los puntos flexibles.
- **Habilidades del instructor por nivel.**
  - De entrada, solo las mejores para tu rama; un botón enseña todas.
  - Cada habilidad trae icono, rango, coste y prioridad para tu rama.
  - Casillas para marcar lo que ya has comprado.
  - Filtra por tu facción y muestra solo los hechizos raciales de tu raza.
- **Equipo por tramo** filtrado por rama y facción, con estadísticas prioritarias y dónde farmear.
- **Mazmorras y bandas**, con el botín que te interesa.
- **Mascotas del Cazador:** la mejor para tu nivel, las 18 familias y dónde domesticar cada habilidad.
- **Profesiones:** las 12, del 1 al 300, con materiales, lista de la compra según tu habilidad, instructores, recetas nuevas, acampada, Favor del mercader y qué elegir con tu clase.
- **Bocadillo de objeto:** pasa el ratón por cualquier objeto y verás su ficha de Forever (armadura, atributos, daño, efectos, precio) junto a dónde sale y por qué te interesa.
- **Enlaces a Wowhead:** objetos, habilidades, talentos clave, zonas, mazmorras, bandas, mascotas e instructores llevan a su página de Wowhead (Forever, en español), de donde sale la información. Las misiones de cada zona y mazmorra están en la página de esa zona o mazmorra.
- **Buscador (Ctrl + K):** habilidades y talentos de las 9 clases, zonas, mazmorras, equipo, profesiones, mascotas y niveles. No hace falta poner tildes y vale el nombre en inglés.
- **Copiar enlace:** comparte la página con tu personaje y, en el modo libre de Talentos, con tu reparto.
- **Tu progreso:** guarda una copia de tus datos, restáurala en otro ordenador o borra una clase.
- **Cambios de Forever:** talentos nuevos o cambiados, novedades de Blizzard por clase y las razas Gnomo y Skyborne.

## Empezar

No hay nada que instalar. Elige una de estas formas:

```bash
# Opción 1: abrir directamente
#   doble clic en index.html

# Opción 2: servirla en local (recomendado)
python -m http.server 8765
#   y abre http://localhost:8765
```

Necesita conexión a internet para cargar:

| Recurso | Origen |
| --- | --- |
| Fuentes Alegreya, Alegreya SC y Alegreya Sans | Google Fonts |
| Iconos de la interfaz (Lucide 0.460) | unpkg |
| Iconos y mapas del juego | CDN de Wowhead (`wow.zamimg.com`) |
| Fichas de objetos | Servicio de bocadillos de Wowhead (`nether.wowhead.com`) |

Servida por HTTP, tras la primera visita funciona sin conexión: las 9 páginas quedan guardadas, y también los iconos, mapas y fichas que ya hayas visto. Abierta con doble clic también funciona sin conexión, pero sin esas imágenes ni fuentes. Si Wowhead no responde, el bocadillo enseña una ficha guardada de WoW Classic y lo avisa.

**Privacidad:** no hay cuentas, cookies ni seguimiento. Todo se guarda en tu navegador.

**Navegadores:** Chrome, Edge o Firefox recientes. El diseño es de ancho fijo (1280 px), solo para escritorio.

## Páginas

| Página | Para qué sirve |
| --- | --- |
| `index.html` — Plan | Qué hacer a tu nivel: zona, pasos, entrenador, talento y mazmorras |
| `mapa.html` — Mapa | Zonas según tu nivel y el orden de tu ruta sobre el mapa real |
| `talentos.html` — Talentos | Calculadora, imagen del árbol, talentos clave, puntos flexibles, rangos entrenables y talentos de Legado |
| `habilidades.html` — Habilidades | Qué comprar al instructor en cada nivel, con casillas de «comprada» |
| `mascotas.html` — Mascotas | Solo Cazador: mascotas, familias y doma de habilidades |
| `profesiones.html` — Profesiones | Guía 1–300 de cada profesión, qué elegir, acampada, Favor del mercader y Legado |
| `equipo.html` — Equipo | Mejores objetos por tramo, estadísticas y farmeo |
| `mazmorras.html` — Mazmorras | Mazmorras del 1 al 60, botín para tu rama y bandas |
| `clase.html` — Clase | Las ramas de la clase, consejos por nivel, hitos, cambios de Forever y preguntas frecuentes |

Toda la selección viaja en la URL, así que puedes compartir un enlace exacto:

```
talentos.html?clase=brujo&rama=afliccion&faccion=horda&raza=orco&nivel=40
```

También hay enlaces directos a un elemento: `habilidades.html#habilidad:<clave>`, `talentos.html#talento:<id>`, `mapa.html#zona:<nombre>`, `equipo.html#objeto:<nombre>`, `mazmorras.html#<id>` y `mascotas.html#familia:<nombre>`. El buscador los usa.

En Profesiones, además, `#alquimia` (o cualquier otra), `#elegir`, `#acampada` y `#favor` abren ese apartado.

## Cómo está hecha

| Pieza | Elección | Motivo |
| --- | --- | --- |
| Lenguaje | HTML, CSS y JavaScript sin frameworks | Abre con doble clic y no envejece por dependencias |
| Módulos | Funciones autoejecutables sobre un objeto global `window.WF` | Funciona también desde `file://`, sin servidor ni bundler |
| Estado | `localStorage` y parámetros de URL | Recuerda tu personaje y permite enlaces directos |
| Estilo | Un único `css/styles.css` con variables CSS | El color de acento cambia con la clase (`body[data-class]`) |
| Transiciones | View Transitions entre páginas y pintado bloqueado hasta que la página está montada | Cambiar de página no parpadea |
| Datos | Archivos JS con objetos literales | Se editan a mano, sin base de datos |

## Estructura del proyecto

```
├── index.html, mapa.html, talentos.html, habilidades.html,
│   mascotas.html, profesiones.html, equipo.html, mazmorras.html, clase.html
├── 404.html                  Página no encontrada
├── sw.js                     Uso sin conexión (lista de archivos y estrategia de caché)
├── manifest.webmanifest      Datos para instalar la web como aplicación
├── img/                      Iconos de la aplicación e imagen que sale al compartir
├── css/
│   └── styles.css            Todo el estilo; variables de diseño al principio
├── js/
│   ├── core/
│   │   ├── core.js           Estado del personaje, cabecera, barra de personaje y consultas comunes
│   │   ├── ui.js             Buscador, copiar enlace, Tu progreso, ayuda, atajos y avisos
│   │   └── bocadillo.js      Bocadillo con los detalles de un objeto
│   ├── pages/                Un archivo por página (plan.js es index.html; entrenador.js y legado.js van en talentos.html)
│   └── data/
│       ├── mundo/            world.js (razas, curva de XP, rutas, farmeo, mazmorras, bandas, novedades), map.js (zonas sobre el mapa) y legado.js (talentos de Legado)
│       ├── cazador-paladin/  classes.js (ramas, repartos, consejos y equipo), talents.js, spells.js y pets.js (mascotas)
│       ├── clases/           Las otras siete clases, cada una en un archivo autocontenido
│       │   └── guerrero.js, picaro.js, sacerdote.js, chaman.js, mago.js, brujo.js, druida.js
│       ├── profesiones/      professions.js (fichas, recomendaciones, acampada, Favor y Legado) y prof-rutas.js (rutas, compra, instructores)
│       └── objetos.js        Identificadores y fichas de respaldo de los objetos (generado)
├── tools/
│   ├── comprobar.mjs         Pasa todas las comprobaciones a la vez
│   ├── versiones.mjs         Pone la versión de cada archivo en las páginas (?v=…); ejecútalo tras cambiar css/ o js/
│   ├── datos/                validar-datos.js (coherencia de los datos), contrastar-wowhead.mjs (nombres y calidades) y objetos.mjs (genera js/data/objetos.js)
│   ├── pruebas/              repaso-navegador.mjs, pruebas-funciones.mjs y navegador.mjs (servidor y Chrome sin ventana que usan los dos primeros)
│   └── publicar.mjs          Prepara la web para una dirección: canonical, sitemap y robots
├── .github/workflows/        Comprobaciones automáticas al subir cambios
├── CLAUDE.md                 Guía técnica detallada para asistentes de IA (y personas)
└── README.md
```

## Modificar y ampliar

La mayoría de las mejoras son **cambios de datos**: no hace falta tocar la lógica. Antes de cambiar código, lee [`CLAUDE.md`](CLAUDE.md), que explica la arquitectura, los formatos de datos y las decisiones de diseño.

| Quiero… | Dónde |
| --- | --- |
| Corregir un reparto de talentos | `specs.<rama>.talents` de la clase: filas `[desde, hasta, "Talento", "rango/máx", "Árbol"]` |
| Cambiar un talento del árbol | `WF.talentTrees.<clase>`. Si cambias el nombre, cámbialo también en los repartos y en los `tal:` del instructor |
| Añadir o corregir una habilidad del instructor | `WF.trainer.<clase>`: `info` describe la habilidad y `train` dice a qué nivel se aprende cada rango |
| Cambiar qué habilidades son las mejores de una rama | `p` y `sp` de la habilidad en `WF.trainer.<clase>.info`: salen de entrada las que son `clave` para esa rama |
| Limitar una habilidad a una raza o a una facción | `race: ["enano"]` en `info`, o `"a"` / `"h"` en la quinta columna de `train` |
| Añadir un objeto | `gear` de la clase. Admite `specs: [...]` y `faction: "horda"` para limitarlo. Para que su bocadillo tenga ficha, pon su nombre en inglés en `en` y ejecuta `tools/datos/objetos.mjs` |
| Cambiar la ruta de leveo | `WF.routes` en `world.js`. Los tramos pueden ser de una raza (`races`) |
| Cambiar un texto o consejo de una profesión | `WF.profs` en `professions.js`. Los objetos se citan como `@{Nombre en inglés}` |
| Corregir la ruta de una profesión | `WF.profRoutes.<profesión>.steps` en `prof-rutas.js`, y su `shop` si cambian los materiales |
| Poner una zona en el mapa | `js/data/mundo/map.js`: coordenadas en píxeles sobre el mapa de 1022 × 668 |
| Añadir una novedad de Blizzard | `WF.news` en `world.js`, con `cls` para una sola clase |

**Para escribir textos:** van en español de España, con todas sus tildes, tuteando al jugador y con frases cortas. Los nombres del juego van en su traducción oficial al español, y el nombre en inglés se guarda en el campo `en`.

## Comprobar los cambios

Requisitos: Node 22 o posterior y, para los que abren la web, Chrome o Edge instalado.

```bash
node tools/comprobar.mjs                   # todo, en paralelo (menos de un minuto)
```

O cada una por separado:

```bash
node tools/datos/validar-datos.js          # coherencia de los datos (todas las clases)
node tools/datos/validar-datos.js druida   # solo una clase
node tools/pruebas/repaso-navegador.mjs      # todas las clases y ramas en un navegador sin ventana
node tools/pruebas/pruebas-funciones.mjs     # cada función de la web
```

- **`validar-datos.js`** revisa cada reparto nivel a nivel: puntos por fila, requisitos, rangos máximos y que vaya del 10 al 60 sin huecos. También revisa las celdas y flechas de los árboles, las razas, el equipo (que la clase pueda llevarlo y que ninguna rama se quede sin nada en un tramo), los consejos, las novedades, el instructor y las profesiones (rutas sin huecos y lista de la compra igual a la suma de materiales).
- **`repaso-navegador.mjs`** detecta errores de JavaScript, archivos que no cargan, textos `undefined` o `NaN`, páginas vacías y la barra de personaje partida en dos filas.
- **`pruebas-funciones.mjs`** usa la web como un jugador: busca, comparte, restaura una copia, abre bocadillos, imprime y apaga el servidor para comprobar el uso sin conexión.

Los tres salen con código 1 si encuentran algún problema. Ejecútalos antes de dar un cambio por bueno. GitHub los repite al subir cambios.

Aparte, `node tools/datos/contrastar-wowhead.mjs` compara los nombres y calidades de los objetos con las fichas actuales de Wowhead. Solo informa y necesita conexión: pásalo cuando salga un parche.

## Publicar

La web es estática: basta con subir la carpeta a cualquier alojamiento. Antes, indica la dirección final para que los buscadores y las vistas previas al compartir la usen:

```bash
node tools/publicar.mjs https://ejemplo.com/bitacora/
```

## Fiabilidad de los datos

WoW: Forever cambia con frecuencia y no todo está publicado. Esto es lo que se sabe de cada fuente:

| Dato | Estado |
| --- | --- |
| Niveles de zona y curva de XP | Confirmados para Forever |
| Cambios de clase | Notas de Blizzard de septiembre a diciembre de 2026, hasta los ajustes del 18 de diciembre |
| Árboles de talentos | Filas, columnas, rangos y requisitos contrastados con la calculadora de Wowhead en diciembre de 2026. Origen: guiahunterbm.com y wowtbc.gg (Cazador y Paladín), metabot.gg y zockify.com (las demás) |
| Repartos de leveo | Revisados el 19 de diciembre de 2026 (el del Druida tanque, el 21) con las guías de Wowhead e Icy Veins, y comparados con ConquestCapped, Forever Hispano y WoW Forever Tools. El del Druida tanque sigue la guía de tanque de Wowhead y se ha comparado con Method, Timesaver y Classic WoW Forever. Es anterior a parte de los ajustes de diciembre: si tanqueas bandas a 60, mira sus puntos flexibles. Cada rama muestra su fuente y su fecha en Talentos. Las de WoW Forever Tools son provisionales y no deciden ningún reparto |
| Mejores habilidades por rama | Selección propia: las que usan la ruta, los consejos y el reparto de cada rama |
| Instructor | Lista de Forever de method.gg. Sin verificar: Paladín del nivel 50 al 60 y Druida del 43 al 60. Algunos precios de esa fuente van desplazados un nivel |
| Objetos | Base Classic. Nombres y calidades contrastados con Wowhead (Forever) el 21 de diciembre de 2026. Los que Forever aún no ha traducido llevan traducción propia: busca por el nombre en inglés que aparece debajo |
| Fichas de objetos | Wowhead, con datos de Forever. Sin respuesta, wow-classic-items 2.0.1: datos de WoW Classic traducidos, sin los efectos que no valen para Forever. 162 objetos no tienen ficha (nuevos de Forever, estaciones de acampada y encantamientos) |
| Talentos nuevos de Forever | Nombres en español propios hasta que haya traducción oficial |
| Razas y clases | Combinaciones de Warcraft Tavern. No está confirmado adónde lleva el barco de los Skyborne al salir de Zephras Isle |
| Mazmorras nuevas | Las 9 llevan rango de nivel y ubicación estimados |
| Rutas de profesiones | ConquestCapped (diciembre de 2026). Las cantidades incluyen un margen. La habilidad a la que cada receta se pone verde y gris sale de Forever Hispano; donde contradice la ruta se muestra un guion |
| Recetas nuevas de profesiones | Las que aún no tienen fuente conocida se marcan como «Sin confirmar». Los porcentajes de botín son aproximados |
| Nombres de profesiones | Objetos en su traducción de Wowhead y Forever Hispano. Algunos topónimos menores llevan su traducción habitual; los personajes van en inglés |
| Talentos de Legado | Árboles, rangos, requisitos y retos de la calculadora de Wowhead en español (28 de diciembre de 2026). «Diplomático» es traducción propia: el cliente español repite ahí «Estudio dedicado». Faltan los huecos que Blizzard aún tiene bloqueados |
| Reparto de Legado por rama | Los talentos salen de la guía de leveo de Wowhead de cada rama, con su fecha a la vista. Casi ninguna da los 16 puntos: la página dice qué parte completa esta web. Los de mazmorras, profesiones y JcJ son de allthings.how, comparados con Method, y no distinguen por rama; solo cambian si tu clase no gasta componentes |
| Nivel al que llega cada punto de Legado | 25, 45 y 60 son seguros. Los de profesión son el nivel mínimo del instructor, y los de mazmorras, una estimación por su rango de nivel |

¿Has visto un dato incorrecto? Corrígelo en su archivo, ejecuta las comprobaciones y deja la fuente en el comentario de cabecera.

## Créditos y avisos legales

- Iconos y mapas del juego © Blizzard Entertainment, servidos desde Wowhead. World of Warcraft es una marca de Blizzard Entertainment. Este es un proyecto de fans, sin ánimo de lucro y sin relación con Blizzard.
- Datos de referencia: Wowhead, Icy Veins, ConquestCapped, Forever Hispano, WoW Forever Tools, allthings.how, method.gg, Timesaver, Classic WoW Forever, metabot.gg, zockify.com, guiahunterbm.com, wowtbc.gg, gamer-guides.com y Warcraft Tavern.
- Fichas de respaldo de los objetos: [wow-classic-items](https://github.com/Nakroma/wow-classic-items), de Nakroma (licencia MIT).
- Tipografías Alegreya (SIL Open Font License) e iconos Lucide (licencia ISC).
