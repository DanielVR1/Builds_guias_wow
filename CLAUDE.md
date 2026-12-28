# CLAUDE.md

Guía para asistentes de IA (y personas) que trabajen en **Bitácora de Leveo**. Explica cómo está montado el proyecto, qué formato tienen los datos, qué convenciones seguir y por qué se tomaron ciertas decisiones, para no deshacerlas sin querer. Para la visión general, lee también `README.md`.

## Resumen

- **Qué es:** una guía web estática de leveo del 1 al 60 para **World of Warcraft: Forever**. Cubre 9 clases y 27 ramas, en 28 repartos: Combate feral tiene uno de DPS y otro de tanque. Forever es una versión de WoW Classic con cambios de clase, talentos nuevos, la raza Skyborne, Zephras Isle y mazmorras nuevas.
- **Idioma:** todo el contenido visible está en español de España. El código y los comentarios también.
- **Sin compilación y sin dependencias.** Se abre con doble clic en `index.html` o se sirve con `python -m http.server 8765`. `.claude/launch.json` ya define ese servidor con el nombre `bitacora`.
- **Solo escritorio.** El viewport es fijo (`width=1280`). No hay diseño móvil, y no se debe añadir sin que lo pidan.
- Es un repositorio git con `origin` en GitHub (rama `main`). Antes de cambios grandes, el usuario ha preferido hacer una copia de la carpeta (por ejemplo `Build_Cazardor_Paladin_copia_AAAA-MM-DD`).

## Reglas que no se negocian

1. **Español correcto, con todas sus tildes**, en la interfaz, los comentarios y las respuestas al usuario. Nunca «Paladin» por «Paladín» en un texto visible. Las claves internas sí van sin tildes: `paladin`, `picaro`, `chaman`.
2. **Sin frameworks ni bundlers.** JavaScript de navegador en funciones autoejecutables (`(function () { "use strict"; … })();`) con estilo ES5: `var`, `function` y concatenación de cadenas. La única excepción es `tools/`, que se ejecuta con Node y puede usar sintaxis moderna.
3. **Todo pasa por `window.WF`.** No hay `import` ni `export` en el código de la web, porque tiene que funcionar desde `file://`.
4. **Escapar siempre los textos de datos** al construir HTML: `C.esc(texto)`. Las páginas generan HTML con cadenas e `innerHTML`.
5. **Comprobar antes de dar algo por terminado:**
   ```bash
   node tools/comprobar.mjs     # sintaxis, datos, páginas y funciones, en paralelo: tiene que acabar en «Todo correcto.»
   ```
   Si has tocado algo de `css/` o `js/`, ejecuta antes `node tools/versiones.mjs`: pone en las páginas la versión de cada archivo (`?v=…`). No la escribas a mano.
   Para una sola parte: `validar-datos.js [clase]`, `repaso-navegador.mjs [clase]` o `pruebas-funciones.mjs [texto del nombre | 1/3]`.
   Si cambias o añades una función, cambia o añade su prueba.
   Para cambios visuales, mira además una captura o el navegador de verdad.

## Dónde va cada cosa

| Carpeta | Contenido |
| --- | --- |
| Raíz | Las 9 páginas HTML, `404.html`, `sw.js`, `manifest.webmanifest`, `README.md` y este archivo |
| `css/` | `styles.css` |
| `img/` | Iconos de la aplicación e imagen para compartir |
| `js/core/` | `core.js`, `ui.js` y `bocadillo.js`: lo que comparten todas las páginas |
| `js/pages/` | Un archivo por página |
| `js/data/mundo/` | `world.js`, `map.js` y `legado.js` |
| `js/data/cazador-paladin/` | `classes.js`, `talents.js`, `spells.js` y `pets.js` |
| `js/data/clases/` | Las otras siete clases |
| `js/data/profesiones/` | `professions.js` y `prof-rutas.js` |
| `js/data/objetos.js` | Generado con `tools/datos/objetos.mjs` |
| `tools/comprobar.mjs` | Pasa todas las comprobaciones a la vez. Es lo que ejecuta GitHub |
| `tools/datos/` | `validar-datos.js`, `contrastar-wowhead.mjs` y `objetos.mjs` |
| `tools/pruebas/` | `repaso-navegador.mjs`, `pruebas-funciones.mjs` y `navegador.mjs` |
| `tools/versiones.mjs` | Pone `?v=…` a los archivos que cargan las páginas |
| `tools/publicar.mjs` | Prepara la web para una dirección |

**Las páginas HTML y `sw.js` se quedan en la raíz a propósito.** Las direcciones que la gente ya ha compartido (`talentos.html?clase=…`) no deben cambiar, y un *service worker* solo controla las páginas de su carpeta y de las de debajo. Si mueves un archivo, actualiza sus `<script>`, `FILES` de `sw.js`, las herramientas de `tools/` y este documento, y pasa las comprobaciones.

## Arquitectura

### Orden de carga (igual en las 9 páginas HTML)

```html
<script src="https://unpkg.com/lucide@0.460.0/dist/umd/lucide.min.js"></script>  <!-- iconos de interfaz -->
<script src="js/data/mundo/world.js"></script>      <!-- crea window.WF; razas, rutas, mazmorras… -->
<script src="js/data/cazador-paladin/classes.js"></script>    <!-- WF.classes = { cazador, paladin } -->
<script src="js/data/cazador-paladin/talents.js"></script>    <!-- WF.iconUrl, WF.talentTrees = { cazador, paladin } -->
<script src="js/data/mundo/map.js"></script>
<script src="js/data/cazador-paladin/spells.js"></script>     <!-- WF.trainer.cazador / .paladin -->
<script src="js/data/clases/guerrero.js"></script>  <!-- … y picaro, sacerdote, chaman, mago, brujo, druida -->
<script src="js/core/core.js"></script>            <!-- WF.core -->
<script src="js/core/ui.js"></script>              <!-- buscador, progreso, ayuda; necesita core.js y va antes de la página -->
<script src="js/pages/<página>.js"></script>  <!-- registra su pintado y llama a C.start() -->
<div id="ready" hidden></div>
```

`talentos.html` carga además `js/pages/entrenador.js` (pestaña «Rangos entrenables») y `js/pages/legado.js` (vista «Talentos de Legado»). `js/data/mundo/legado.js` va en `index.html`, `talentos.html` y `profesiones.html`, antes de `core.js`; en las demás lo pide el buscador al abrirse. También, `mascotas.html` carga `js/data/cazador-paladin/pets.js`, y `profesiones.html`, `js/data/profesiones/professions.js` y `js/data/profesiones/prof-rutas.js`. Los datos que usa una sola página se cargan solo en ella. `equipo.html`, `mazmorras.html` y `profesiones.html` cargan `js/data/objetos.js` y `js/core/bocadillo.js` justo después de `ui.js`.

**Todo archivo nuevo de la web va también en `FILES` de `sw.js`**, o no funcionará sin conexión. Lo comprueba `pruebas-funciones.mjs`.

`classes.js` **asigna** `WF.classes = {…}`. Los archivos de `clases/` **añaden** su clase (`WF.classes = WF.classes || {}`). Por eso `classes.js` tiene que ir antes. Si añades un archivo de datos que usen todas, añade su `<script>` a las **9** páginas.

### Por qué el Cazador y el Paladín están aparte

El proyecto empezó con solo esas dos clases. Sus datos están repartidos en `classes.js`, `talents.js` y `spells.js`, y el Cazador trae además sus mascotas en `pets.js`. Tienen una lista de habilidades por nivel escrita a mano (`spells`) y sus iconos de rama en `ICONS.spec` de `core.js`. Las otras siete clases tienen cada una un archivo autocontenido en `js/data/clases/`, con `icon` propio en cada rama, y su lista `spells` se genera a partir del instructor (`deriveSpells()` en `core.js`). **Para una clase nueva, sigue el modelo de `clases/`.**

### Página tipo

```js
(function () {
  "use strict";
  var WF = window.WF, C = WF.core, $ = C.$, esc = C.esc;
  function render(state, animate) { /* pinta según C.state, C.cls(), C.spec() */ }
  C.onRender(render);
  C.start();          // monta cabecera y barra de personaje, y pinta por primera vez
})();
```

Cualquier cambio en la barra de personaje (clase, rama, facción, raza o nivel) vuelve a llamar a **todas** las funciones registradas. No guardes estado derivado entre pintados: recalcúlalo.

### `WF.core` (en `js/core/core.js`)

| Miembro | Uso |
| --- | --- |
| `state` | `{ cls, spec, faction, race, level }`, el personaje actual |
| `cls()`, `spec()` | Objeto de la clase y de la rama actuales |
| `racesFor(cls, faction)` | Razas válidas de esa clase en esa facción |
| `spellsAt(lvl)` | Habilidades que aprende **tu** personaje a ese nivel, ya sin las de la otra facción ni las raciales de otras razas. **Usa siempre esto, nunca `cls().spells[lvl]` directamente** |
| `prioOf(inf, lvl)` | Prioridad de una habilidad del instructor para la rama actual. `spellsAt()` ya la aplica |
| `nextTrainLevel(lvl)` | Siguiente nivel con algo que entrenar |
| `talentFor(lvl)`, `rankAt(row, lvl)` | Fila del reparto que toca a ese nivel y el rango alcanzado |
| `segmentFor(lvl)`, `segments()`, `hubOf()` | Tramos de ruta según facción y raza. Desde el nivel 30 las rutas son compartidas (`WF.routes.shared`) |
| `gearFor()`, `bracket()`, `inRange()` | Equipo y tramos de nivel |
| `legacy` | Talentos de Legado: `points()` (los apuntados o los de tu nivel), `goal()`, `build(objetivo, puntos)`, `point(reparto, n)`, `ranks()`, `resets()`, `summary()`, `talent(id)` y `text(talento, rango)`. Solo donde esté cargado `WF.legacy` |
| `dungeonVisible(d)` | Si la mazmorra corresponde a tu facción |
| `icon(nombre, clase, alt)` | `<img>` de un icono del juego (Wowhead), con carga diferida |
| `store.get(clave, defecto)`, `store.set(clave, valor)` | `localStorage` con JSON y protegido ante errores |
| `setLevel(n)`, `setSpec(k)` | Cambian el estado y vuelven a pintar |
| `query()` | `?clase=…&rama=…&faccion=…&raza=…&nivel=…` del personaje actual |
| `onAnchor(fn)` | `fn(tipo, valor)` con el ancla `#tipo:valor`, al cargar y cada vez que cambia. Una por página |
| `spot(el)`, `byData(selector, clave, valor)` | Traer un elemento a la vista y señalarlo; buscar por `data-*` sin montar selectores con datos |
| `toast(texto)`, `hideTip()` | Aviso breve (lo pone `ui.js`) y cerrar el bocadillo (lo pone `bocadillo.js`) |
| `shareHash` | Función opcional de la página que devuelve lo que se añade al enlace copiado (Talentos: `#puntos:a1.5-b2.3`) |
| `has(objeto, clave)` | Solo propiedades propias. Úsalo con cualquier clave que venga de la URL o de un archivo |
| `wowhead(o)` | Dirección de Wowhead (Forever) de algo del juego. `o = { id, type, es, en, own, list }`: con `id`, la ficha directa en español; sin él, el buscador en español con `es`, o en inglés con `en` si `own` (nombre puesto por esta guía); con `list: "npcs"`, el filtro por nombre |
| `whName(o, html, clase)`, `whLink(o, texto)`, `whAttrs(o)` | Un nombre convertido en enlace; un enlace pequeño con icono («Ver en Wowhead»); solo los atributos. Siempre en otra pestaña y con `rel="noopener noreferrer"` |
| `itemName(it)` | Nombre de un objeto del equipo: enlace a su ficha (identificador de `WF.itemInfo`) y bocadillo |
| `MAX` | 60 |

### Estado, URL y almacenamiento

- **Prioridad al cargar:** primero la URL (`clase`, `rama`, `faccion`, `raza`, `nivel`), luego `localStorage` y por último `defaultChar` y `defaultSpec` de la clase. `normalize()` corrige las combinaciones imposibles.
- En cada pintado se reescribe la URL con `history.replaceState`, y todos los enlaces `[data-page-link]` llevan la `query()` actual.

Claves de `localStorage`:

| Clave | Contenido |
| --- | --- |
| `wf:cls` | Última clase elegida |
| `wf:char:<clase>` | `{ spec, faction, race, level }` de esa clase |
| `wf:bought:<clase>` | Habilidades marcadas como compradas |
| `wf:skills:opts` | Filtros de la página Habilidades: `{ range, all, offBuild, showBought }`. `all` falso enseña solo las mejores para la rama |
| `wf:talents:<clase>:<rama>` | Modo de la calculadora y, en modo libre, los puntos |
| `wf:steps:<clase>:<rama>:<facción>:<raza>:<nivel>` | Pasos marcados en el Plan |
| `wf:done:<clase>` | Niveles dados por terminados en el Plan |
| `wf:prof:<clase>` | `{ sel, have: { alquimia: 120, … } }`: profesión abierta y habilidad apuntada en cada una |
| `wf:legado` | `{ pts, goal }`: puntos de Legado apuntados y objetivo. Es de toda la cuenta, por eso no lleva clase. Sin `pts`, se calculan con el nivel |
| `wf:ui` | `{ keys }`: atajos de una sola tecla activados o no |

Si cambias el formato de una clave, ten en cuenta los datos que los usuarios ya tienen guardados. Si añades una, añádela también a `validEntry()` en `ui.js`: al restaurar una copia se descarta lo que esa función no conoce.

## Formatos de datos

### Clase (`WF.classes.<clave>`)

```js
{
  name: "Brujo", icon: "classicon_warlock",
  races: ["humano", "gnomo", "orco", "nomuerto", "trol"],    // claves de WF.races
  defaultChar: { faction: "horda", race: "orco" }, defaultSpec: "afliccion",
  talentSource: "…",                // texto visible en Talentos: de dónde salen los árboles (obligatorio)
  changes: [{ t, d }], faq: [{ q, a }], milestones: [{ lvl, t, d }],
  specs: { <rama>: { … } },
  gear: [{ from: 1, to: 10, items: [ … ] }, …]   // tramos seguidos hasta el 60
}
```

### Rama (`specs.<clave>`)

```js
{
  name: "Aflicción", tree: 0,                 // y short y role, si comparte árbol con otra (ver abajo)
  icon: "spell_…", summary: "frase corta", intro: "párrafo",
  source: { n: "Wowhead", d: "17 de diciembre de 2026" },  // guía del reparto y su fecha (obligatorio, se ve en Talentos)
  keys: ["Talento", …],                       // talentos clave (nombres exactos del árbol)
  talents: [[10, 14, "Corrupción mejorada", "5/5", "Aflicción"], …],
  keyTalents: [{ tree, t, d }], flexTalents: [{ t, when }],
  stats: [{ stat, note }],
  route: [{ from, to, text }],                // enfoque por tramos, del 1 al 60
  tips: [{ from, to, list: ["…"] }]
}
```

**Dos papeles en un mismo árbol.** Combate feral son dos entradas de `specs` con `tree: 1`: `feral` (DPS) y `feraltanque`. Cada una lleva su reparto, equipo, prioridades y consejos, como cualquier otra rama, y además `short` (nombre en la barra) y `role` (texto del selector «Papel en esta rama» de Talentos, que aparece solo cuando dos ramas con `role` comparten árbol). `feral` conserva su clave para no romper enlaces ni progreso guardado. Un objeto o una prioridad para los dos papeles tiene que nombrar las dos claves.

Cada fila de `talents` es `[desde, hasta, nombre, "rangoFinal/máximo", árbol]`. Las filas van seguidas **del 10 al 60 sin huecos**, a un punto por nivel. El validador simula el reparto nivel a nivel y comprueba que cada talento tenga 5 puntos por fila previa en su árbol, sus requisitos al máximo y no se pase de su máximo.

### Árbol de talentos (`WF.talentTrees.<clase>` = 3 árboles)

```js
{ id: "aff", name: "Aflicción", talents: [
  { id: "a1", n: "Nombre en español", en: "English name", r: 0, c: 0, max: 2,
    i: "icono", fv: "cambia", req: "a0", d: "Descripción propia y breve." }
]}
```

- `r` es la fila (0–6) y `c` la columna (0–3), en una rejilla de 4 × 7. `req` es el `id` del requisito: la flecha va en vertical hacia abajo, o en horizontal en la misma fila.
- `fv` es el cambio de Forever: `"nuevo"` (talento nuevo, lleva un punto de color), `"cambia"` o `"base"` (ahora es una habilidad de base y no se puede poner).
- Los repartos buscan los talentos **por su nombre en español** (`n`). Si renombras un talento, cambia el nombre también en `talents`, `keys`, `keyTalents` y los `tal:` del instructor.

### Instructor (`WF.trainer.<clase>`)

```js
{
  unverifiedFrom: 43,     // opcional: desde ese nivel se marca «Datos sin verificar»
  info: {
    sbolt: { n: "Descarga de las Sombras", en: "Shadow Bolt", i: "icono", p: "clave",
             sp: { destruccion: "clave:39" },  // prioridad distinta según la rama; «clave:39», clave hasta el 39 y útil después
             fv: true,                       // no existía en Classic
             tal: "Nombre del talento",      // solo existe si tienes ese talento
             race: ["enano"],                // solo para esas razas
             d: "Descripción." }
  },
  train: [[nivel, "clave", rango, "coste", "marca"], …]   // ordenado por nivel
}
```

- `p` (la prioridad) es `clave`, `util` u `opcional`. **Habilidades enseña de entrada solo las `clave` de la rama**, así que `clave` significa que la ruta, los consejos o el reparto de esa rama la usan. Si cambias un reparto, repasa los `sp` de su clase.
- Para leerla usa siempre `C.prioOf(inf, nivel)`: aplica `sp`, el límite de nivel y que los talentos del reparto son siempre clave.
- El coste se escribe como `"1g20s"`, `"50s"`, `"10c"` o `""` si es gratis.
- La marca, en la quinta columna, es `t` (rango de talento), `l` (libro), `m` (misión), `a` (solo Alianza), `h` (solo Horda) o `x` (aparece en el instructor sin precio).

### Objeto de equipo

```js
{ n: "Cinturón de Arugal", en: "Belt of Arugal", q: "r", s: "Cinturón de tela",
  src: "Castillo de Colmillo Oscuro (Arugal)", note: "Por qué merece la pena.",
  specs: ["sombras"], faction: "horda" }       // specs y faction son opcionales
```

- `q` es la calidad: `c` (común), `u` (poco común), `r` (raro) o `e` (épico). Se pinta con las clases CSS `.q-*`.
- `mazmorras.js` reúne el botín de cada mazmorra buscando su nombre dentro de `src`: escribe el nombre de la mazmorra igual que en `WF.dungeons`.

### Bocadillo de objeto (`js/core/bocadillo.js` y `js/data/objetos.js`)

- Cualquier elemento con `data-obj` abre el bocadillo al pasar el ratón: el nombre en español (`n`) para el equipo de la clase y el inglés para `WF.profItems`. Si el objeto tiene nombre en inglés, es además un enlace a su ficha de Wowhead (`C.itemName()` en el equipo, `item()` en Profesiones). Los consejos generales («Malla del Mono») no son un objeto: van sin enlace y con `tabindex="0"`.
- La ficha se pide a `nether.wowhead.com/forever/tooltip/item/<id>?locale=6` (español, datos de Forever). Si falla o tarda más de 4 s, sale la de `objetos.js`, con su aviso.
- **La respuesta de Wowhead se lee como texto y se vuelve a escribir.** No metas nunca su HTML en la página.
- `objetos.js` se genera con `node tools/datos/objetos.mjs <data.json de wow-classic-items 2.0.1>`. No se edita a mano. Repítelo al añadir objetos con nombre en inglés. Los conjuntos van en `SETS`, dentro de esa herramienta.
- El catálogo viene de un cliente posterior a Classic: los efectos con índices (golpe, crítico, temple) y los bonus de conjunto se quitan a propósito.

### Profesiones (`js/data/profesiones/professions.js` y `js/data/profesiones/prof-rutas.js`)

`professions.js` (`WF.profs`) tiene los textos, escritos a mano. `prof-rutas.js` tiene las tablas largas.

- **Objetos en los textos:** `@{Cured Thick Hide}` o `@{Cured Thick Hide|texto visible}`. La función `rich()` de la página los cambia por icono y nombre en español. Cada uno tiene que existir en `WF.profItems`: `"English name": ["Nombre español", "icono", "u" | "r" | "e"]` (sin calidad si es común). Un texto con `@{…}` se pinta con `rich()`, nunca con `esc()`.
- `WF.profs.list.<clave>`: ficha (`n`, `en`, `i`, `type`, `summary`, `who`, `pair`, `end`, `changes`, `camp`, `tips`) y, si procede, `how`, `route` (zonas de recolección: `[de, a, Horda, Alianza, ambas, qué se recoge]`), `buy`, `fresh`, `specs` y `tables`.
- `WF.profs.classes.<clase>`: `{ level, why, end, endWhy, alt }`. `end` y `endWhy` pueden ir por rama.
- `legacy.perks`: `[id de WF.legacy, cuándo compensa]`. El nombre y el efecto salen de `legado.js`.
- También: `ranks`, `tier`, `pairs`, `camp`, `favor`, `counts` (`[recetas nuevas, por Favor, sin fuente]`) y `faq`.
- `WF.profRoutes.<clave>`:
  - `steps`: `[desde, hasta, veces, "Receta", [[cantidad, "Material"], …], "nota", [verde, gris] | null]`, seguidos del 1 al 300.
  - `shop`: `["Material", cantidad, "v" | "s"]` (vendedor o subasta). Tiene que ser la suma exacta de los materiales de `steps` que no fabricas tú; lo comprueba el validador.
  - `trainers`: `["Rangos", [["Nombre", "a" | "h" | "b", "Lugar", "x, y"], …]]`.

### Talentos de Legado (`js/data/mundo/legado.js`)

- **Los puntos no van por nivel**: se ganan con retos de cuenta y cada personaje gasta 16 como máximo (`cap`). `route` dice en qué nivel puede llegar cada punto a un primer personaje, uno por fila, y de ahí salen «Qué subir en cada nivel» y los pasos del Plan. Con `exact`, el nivel es el del propio reto.
- `how` son los tres pasos que explican el sistema al abrir la vista.
- `trees`: tres árboles con `{ id, n, en, sp, i, r, c, max, pts, req, v, w, d }`. `sp` es el hechizo de Wowhead, `pts` los puntos que pide en su árbol y `{v}` en `d` se cambia por el valor del rango.
- `specs.<clase>.<rama>`: `few` (reparto de 5 puntos), `many` (de 16), `own` (cuántos puntos de `many` salen de la guía), `d` (fecha de la guía), `why` y `alt`. Una rama nueva necesita su entrada; el validador simula cada reparto punto a punto.
- `goals`: repartos de profesiones, mazmorras y JcJ, comunes a todas las ramas. `noReagent` es la variante de las clases que no están en `reagents`.

### Mundo (`js/data/mundo/world.js`)

- `WF.races` lleva el nombre, la facción y la zona inicial. `WF.factions` y `WF.xpToNext` también están aquí.
- `WF.routes` tiene tres listas: `alianza`, `horda` y `shared`, esta última desde el nivel 30. Cada tramo es `{ from, to, races?, zones, hub, steps }`, y `zones` usa los nombres de `WF.map.zones`.
- `WF.farming`, `WF.dungeons` (`isNew` marca las mazmorras nuevas de Forever, con datos estimados), `WF.raids`.
- `WF.news` es `{ date, cls, text }`, de la más reciente a la más antigua. Sin `cls` se muestra a todas las clases.
- **Los textos de `world.js` los ven todas las clases.** No escribas ahí nada propio de una clase («para el Cazador», «tu mascota»…). Ese fallo ya ocurrió y hubo que corregirlo.

## Diseño visual

- **Variables de diseño** al principio de `css/styles.css`:
  - Fondos: `--leather`, `--leather-2`, `--leather-3`. Líneas: `--stitch`, `--hair`.
  - Texto: `--bone`, `--bone-dim`. Datos y estructura: `--brass`.
  - Calidades de objeto: `--q-*`. Facciones: `--alliance`, `--horde`.
- **Color de acento por clase:** `body[data-class="…"] { --accent; --accent-ink }`, con el color oficial de cada clase. Úsalo siempre con `var(--accent)` y nunca escribas el color a mano.
- **Tipografía:** Alegreya SC para títulos (`--f-display`), Alegreya para cifras y serifa (`--f-num`, `--f-serif`) y Alegreya Sans para el cuerpo (`--f-body`).
- **Componentes reutilizables:**

  | Componente | Uso |
  | --- | --- |
  | `.cb-group` + `.cb-btn[aria-checked]` | Grupo de opciones de la barra de personaje |
  | `.seg` | Selector segmentado dentro de las páginas |
  | `.ghost` | Botón secundario |
  | `.prio-clave` / `.prio-util` / `.prio-opcional` | Etiquetas de prioridad |
  | `.badge` | Insignias |
  | `.tag-new` | Marca de «nuevo» |
  | `.empty` | Mensaje de estado vacío |
  | `.sr` | Texto solo para lectores de pantalla |
- **Iconos:**
  - Del juego: `C.icon("nombre_de_icono")`, desde `wow.zamimg.com`. Busca los nombres en Wowhead.
  - De interfaz: `<i data-lucide="nombre">`, que `drawIcons()` convierte en SVG tras cada pintado.

### La barra de personaje cabe justa

La barra (clase, rama, facción, raza, nivel) **tiene que caber en una sola fila a 1366 px**, también en el peor caso: Druida de Combate feral (tanque) con Skyborne (Windshaper). El ancho útil es de unos 1176 px. Por eso:

- Los grupos de clase, rama y facción son **compactos**: muestran solo el icono, y la opción elegida muestra además su nombre. El resto de nombres está en `title` y `aria-label`.
- El bloque de nivel se encoge cuando falta sitio: el deslizador cede hasta 3rem. En el peor caso ya cede unos 20 px, así que queda muy poco margen.
- Si añades algo a la barra o alargas un nombre de raza o de rama, comprueba el ancho. `repaso-navegador.mjs` avisa si la barra se parte en dos filas.

### Decisiones tomadas y su motivo

| Decisión | Motivo |
| --- | --- |
| Raza con una lista propia (`#cbRace` + `#cbRaceList`, patrón *listbox* de ARIA) en lugar de `<select>` | La lista nativa la pinta el sistema (fondo blanco) y no se puede igualar al estilo de la web. Admite flechas, Inicio, Fin, Intro, Escape y saltar por letra |
| Nivel como bloque `.cb-level`: −, ficha «Nivel N», + y deslizador propio | Antes eran piezas sueltas. El relleno de la pista usa `--p` (de 0 a 1), que se calcula en `renderShell()`, y hay marcas en los niveles 10 a 50 |
| `html { scrollbar-gutter: stable }` | Sin esto, la cabecera saltaba al pasar de una página corta (Mapa) a una larga (Talentos) |
| La pestaña Mascotas se oculta en el menú si tu clase no es Cazador, aunque estés en esa página | Así el menú no cambia de ancho al navegar. La página explica que es solo del Cazador y ofrece un botón para verla con uno |
| `@view-transition` y `<link rel="expect" href="#ready" blocking="render">` | Cambiar de página no parpadea. `#ready` tiene que ser el último elemento del `<body>` |
| El filtrado por facción y raza vive en `spellsAt()` | Un Mago Trol veía teletransportes de la Alianza y un Sacerdote veía raciales de otras razas |
| En «Rangos entrenables», el filtro «Novedades de Forever» solo aparece si hay alguna, y la barra de filtros se oculta si queda una sola opción | Solo el Cazador y el Paladín marcan sus novedades de Forever en `spells` |
| Títulos con jerarquía correcta: h1, luego h2 (árboles, niveles de Habilidades), luego h3 | Para poder navegar con lector de pantalla |
| Iconos con `loading="lazy"` | Habilidades carga más de cien iconos. La imagen exportada del árbol carga sus propios iconos, así que no le afecta |
| En el mapa, la zona actual lleva un halo discontinuo, además del color | Con algunos acentos (Guerrero, Pícaro) el color se confundía con el dorado de «A tu nivel» |
| Habilidades enseña de entrada solo las mejores para la rama, con un botón para verlas todas | Lo pidió el usuario |
| En Habilidades, los rangos de un talento salen desde el nivel en que el reparto lo coge | Antes no se pueden comprar |
| Profesiones muestra solo la habilidad de verde y gris de cada receta | La de naranja y amarillo de la fuente es de la beta y contradice las rutas actuales |
| El menú tiene el margen justo y la marca no se parte (`white-space: nowrap`) | Con el Cazador hay 9 pestañas y a 1366 px quedan unos 20 px libres |
| Sin pie de página | Lo pidió el usuario. La privacidad y el aviso legal están en «Ayuda» |
| Buscador, enlace, progreso y ayuda van en la línea de novedades (`.subbar`) | En el menú y en la barra de personaje no cabe nada más |
| El *service worker* va primero a la red y con `cache: "no-cache"` | Sin eso, la caché del navegador mezclaba páginas nuevas con scripts antiguos al actualizar la web, y la página salía vacía |
| Cada archivo se carga con su versión (`?v=…`, sacada de su contenido) | GitHub Pages deja guardar los archivos diez minutos. Quien entraba justo después de publicar mezclaba la página nueva con estilos antiguos y se veía rota |
| Bocadillo con Wowhead primero y catálogo guardado después | Lo pidió el usuario |
| Cada cosa del juego enlaza a su página de Wowhead: objetos, habilidades, talentos clave, zonas, mazmorras, bandas, mascotas e instructores | Lo pidió el usuario: que se vea de dónde sale el dato |
| Objetos con su identificador; lo demás, al buscador; los PNJ, al filtro por nombre | La guía solo guarda el identificador de los objetos. El buscador de Wowhead no encuentra nombres con apóstrofo (Ug'thok), y el español no encuentra los nombres en inglés |
| Las misiones no llevan enlace propio | La guía no nombra misiones concretas. La página de Wowhead de cada mazmorra y zona lista las suyas |
| Los atajos de una tecla se pueden desactivar | WCAG 2.1.4: estorban a quien usa dictado por voz |
| Combate feral separado en DPS y tanque | Lo pidió el usuario |
| Las flechas y el tabulador de todos los `[role="radiogroup"]` los lleva `core.js`, con un solo escucha en el documento | Antes solo funcionaban en la barra. Un grupo nuevo solo necesita `role="radiogroup"`, un `aria-label` único y botones `role="radio"` con `aria-checked` |
| El Legado es una vista de Talentos (`#viewLegacy`), con su botón grande (`.tal-switch`), y no una página ni una subpestaña | En el menú no cabe otra página, y como quinta subpestaña no se entendía que es otro sistema |
| «Talentos» es un desplegable del menú (`sub` en `PAGES`) | Lo pidió el usuario. Se abre al pasar el ratón o con su botón; el enlace principal sigue llevando a la página |
| La vista de Legado va en dorado (`--brass`) y no en el color de la clase | Los puntos son de la cuenta, y así se distingue de los talentos de clase |
| El paso de Legado del Plan va el último de la lista | Las casillas marcadas se guardan por su número: en otro sitio, movería las ya guardadas |
| Lucide se carga con `integrity` | Si cambias su versión, recalcula la huella o no cargará ningún icono de interfaz |

## Textos y tono

- Se tutea al jugador. Frases cortas, verbos claros y mayúscula solo al principio de la frase.
- Los botones dicen exactamente lo que hacen: «Marcar todo comprado», «Guardar imagen».
- Los estados vacíos indican qué hacer: «Nada nuevo en este nivel. Vuelve al instructor a nivel 12.»
- Los nombres del juego van en su traducción oficial al español. Si no la hay (talentos nuevos, Skyborne), se usa una traducción propia o el nombre original, y se deja anotado.
- Algo nuevo del juego que se nombre en una página (objeto, habilidad, PNJ, zona) lleva su enlace a Wowhead con `C.whName()` o `C.whLink()`. Nunca escribas a mano una dirección de Wowhead.
- Si un dato no es seguro, se dice en la interfaz («Datos sin verificar», «rango estimado») y en el comentario de cabecera del archivo, con su fuente.

## Cómo hacer los cambios más habituales

**Una clase nueva:**
1. Copia un archivo de `js/data/clases/` y cambia la clave en `WF.classes`, `WF.talentTrees` y `WF.trainer`.
2. Añade su `<script>` a las 9 páginas, antes de `core.js`, y el archivo a `FILES` en `sw.js`.
3. Añade la clave a `CLASS_ORDER` en `core.js` y su acento en `styles.css` (`body[data-class="…"]`).
4. Añade su recomendación en `WF.profs.classes`, sus ramas en `WF.legacy.specs` y su fila en `WEARS` (`validar-datos.js`): qué armadura y qué armas puede llevar.
5. Ejecuta `tools/comprobar.mjs`. Mide la barra de personaje: con otra clase hay un icono más.

**Tras un parche:** pasa `node tools/datos/contrastar-wowhead.mjs` (nombres y calidades de los objetos frente a Wowhead; solo informa), añade lo que cambie a `WF.news` y revisa los textos de los talentos afectados.

**Una rama o un reparto:** edita `specs` y actualiza su `source`. El validador dice exactamente en qué nivel falla y por qué.

**Una habilidad racial o de facción:** usa `race: [...]` en `info`, o `a` / `h` en `train`. No hay que tocar ninguna página.

**Una página nueva:**
1. Copia un HTML existente y cambia `data-page`, `data-title` y el `<script>` de la página.
2. Añádela a `PAGES` en `core.js` (con `only: "<clase>"` si es de una sola clase).
3. Añádela a `FILES` en `sw.js` y a `PAGES` en las dos herramientas de navegador.
4. Comprueba que el menú sigue cabiendo.

## Verificación con navegador

- `tools/pruebas/repaso-navegador.mjs` y `tools/pruebas/pruebas-funciones.mjs` levantan su propio servidor y un Chrome o Edge sin ventana, con las piezas de `tools/pruebas/navegador.mjs`. Para una prueba suelta: `node tools/pruebas/pruebas-funciones.mjs bocadillo`.
- Su servidor responde sin caché salvo que se pida (`web.http.cache = true`). Tenlo en cuenta: un fallo de caché no se ve sin eso.
- Chrome limita las llamadas seguidas a `history.replaceState`: en un bucle, la URL deja de cambiar sin avisar. Si no lo encuentra, usa la variable `CHROME=<ruta>`.
- Para capturas o pruebas a medida, usa Chrome con `--headless=new --remote-debugging-port=<puerto>` y el protocolo DevTools por WebSocket (Node 22+ trae `WebSocket` de serie).
  - Desactiva la caché: `Network.enable` y luego `Network.setCacheDisabled`. Si no, verás el JS antiguo después de editarlo.
  - Usa un perfil nuevo (`--user-data-dir`) si algo no cuadra.
  - Prueba a 1366 px de ancho.
- Con `--hide-scrollbars` no se ven las barras de scroll, así que los saltos de maquetación causados por ellas no se reproducen así.
- Al terminar, cierra el servidor y el navegador que hayas abierto.

## Fuentes de datos

| Dato | Fuente |
| --- | --- |
| Instructor de Forever | method.gg |
| Árboles de las siete clases nuevas | metabot.gg y zockify.com (cliente 1.60.1.71427) |
| Árboles del Cazador y del Paladín | guiahunterbm.com y wowtbc.gg |
| Repartos | Wowhead e Icy Veins (la de cada rama, en su `source`); comparados con ConquestCapped, Forever Hispano y WoW Forever Tools. Druida tanque: Wowhead, comparado con Method, Timesaver y Classic WoW Forever |
| Posición de los talentos | calculadora de Wowhead |
| Profesiones | ConquestCapped (rutas, instructores, recetas), Wowhead (parejas, encargos), Icy Veins (acampada), Forever Hispano (nombres y colores) |
| Talentos de Legado | Wowhead (calculadora, guía general y guía de leveo de cada rama); profesiones, mazmorras y JcJ, allthings.how comparado con Method; total de retos, Blizzard |
| Razas y clases | Warcraft Tavern |
| Cambios de clase | notas de Blizzard de septiembre a diciembre de 2026 (foro oficial), hasta el 18 de diciembre |
| Iconos y mapas | Wowhead |
| Fichas de objetos | Wowhead (Forever) y, de respaldo, wow-classic-items 2.0.1 (MIT) |

Lo que no está confirmado está listado en la sección «Fiabilidad de los datos» del README: niveles sin verificar del instructor, ruta de los Skyborne, mazmorras nuevas y recetas de profesiones sin fuente. Actualiza esa sección si confirmas o cambias algo.
