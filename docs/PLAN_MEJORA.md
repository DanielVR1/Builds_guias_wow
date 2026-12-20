# Plan de mejora

Resultado de aplicar [`PROMPT_MEJORA.md`](PROMPT_MEJORA.md) el 20 de diciembre de 2026.

## Punto de partida

- `validar-datos.js`: 0 errores y 0 avisos. `repaso-navegador.mjs`: 81 de 81 páginas sin problemas.
- El contenido, el diseño y la arquitectura están bien resueltos y no se tocan.
- Falta la capa de producto que rodea al contenido.

| Carencia comprobada | Dónde |
| --- | --- |
| No hay forma de buscar una habilidad, un talento, una zona o un objeto | Toda la web |
| El progreso vive solo en `localStorage`: si se borran los datos del navegador, se pierde | `store` en `js/core/core.js` |
| El reparto libre de talentos no se puede compartir: la URL no lleva los puntos | `js/pages/talentos.js` |
| Las zonas, los tramos de equipo, los talentos y las habilidades no tienen enlace directo | `js/pages/` |
| Sin conexión no carga nada que no esté en la caché del navegador, y no se puede instalar | Sin *service worker* ni manifiesto |
| Al elegir clase, rama o facción con el teclado se pierde el foco, y hay que tabular por las 14 opciones | `renderShell()` |
| `?clase=constructor` en la URL rompe la página: se toma por una clase una propiedad heredada | `loadState()` |
| Si falla el pintado de una parte, el resto se queda en blanco y sin explicación | `render()` |
| Sin JavaScript la página sale vacía | Los 9 HTML |
| El script de Lucide se carga de un CDN sin comprobar su integridad | Los 9 HTML |
| Al compartir un enlace no hay título, texto ni imagen de vista previa | Los 9 HTML |
| No hay página 404, sitemap ni robots | Raíz |
| Al imprimir sale el fondo oscuro con la cabecera y los controles | `css/styles.css` |
| Las funciones no tienen pruebas automáticas y nada las ejecuta al subir cambios | `tools/` |

## Fases

### Fase 1. Base sólida

| Mejora | Se acepta si |
| --- | --- |
| Parámetros de URL blindados | `?clase=constructor` carga una clase válida sin errores |
| Aviso si falla el pintado | Un error en una parte no impide pintar las demás y se muestra un aviso |
| Integridad de Lucide (SRI) | Los iconos cargan con `integrity`, también desde `file://` |
| Mensaje sin JavaScript | Cada página explica qué hace falta |
| Teclado en la barra de personaje | Un solo alto del tabulador por grupo y el foco se conserva al elegir |

### Fase 2. Encontrar y compartir

| Mejora | Se acepta si |
| --- | --- |
| Buscador global (Ctrl + K o `/`) | Encuentra habilidades y talentos de las 9 clases, zonas, mazmorras, bandas, equipo, profesiones, mascotas, páginas, clases y niveles; ignora tildes; se maneja entero con el teclado |
| Enlaces directos | Cada resultado abre la página con el elemento a la vista y señalado |
| Copiar enlace | Copia tu personaje y la página; en modo libre, también los puntos de talento |

### Fase 3. Tus datos son tuyos

| Mejora | Se acepta si |
| --- | --- |
| Resumen del progreso por clase | Nivel, niveles hechos y habilidades compradas de cada clase con datos |
| Guardar copia y restaurarla | La copia restaurada es idéntica; un archivo ajeno o manipulado se rechaza o se limpia |
| Borrar el progreso | De una clase o de todas, siempre con confirmación |
| Ayuda y privacidad | Atajos, qué se guarda, qué servicios externos se usan y aviso de proyecto de fans |

### Fase 3 bis. Bocadillo de objeto

Petición del propietario durante la ejecución: al pasar el ratón por un objeto, un bocadillo con todos sus detalles.

| Mejora | Se acepta si |
| --- | --- |
| Ficha completa | Sale en Equipo, Mazmorras y Profesiones con nivel, armadura, atributos, daño, efectos, precio y botín, más lo que dice la guía |
| Wowhead primero, catálogo guardado después | Con red se ve la ficha de Forever en español; sin ella, la guardada y un aviso |
| Accesible y segura | Se puede entrar en él, se cierra con Escape y el HTML de Wowhead nunca entra en la página |

### Fase 4. Sin conexión e impresión

| Mejora | Se acepta si |
| --- | --- |
| Aplicación instalable | Manifiesto con iconos válido |
| Funciona sin conexión | Tras una visita, las 9 páginas abren sin red |
| Siempre la última versión | Con red se sirve lo publicado, no la copia guardada |
| Impresión en claro | Sin cabecera ni controles, con texto oscuro sobre blanco |

### Fase 5. Publicación y calidad

| Mejora | Se acepta si |
| --- | --- |
| Metadatos e imagen al compartir | Open Graph en las 9 páginas e imagen de 1200 × 630 |
| Herramienta de publicación | Con la dirección final escribe `canonical`, `og:url`, `sitemap.xml` y `robots.txt`, y se puede repetir |
| Página 404 | Con el estilo de la web y enlace al inicio |
| Pruebas de funciones | Cada mejora de las fases 1 a 4 tiene su prueba en navegador |
| Integración continua | Las tres comprobaciones se ejecutan al subir cambios |

## Resultado

Las cinco fases están hechas. Cada criterio tiene su prueba en `tools/pruebas/pruebas-funciones.mjs`, menos estos:

- **Sin comprobar:** que los flujos de GitHub Actions pasen (no se ha subido nada), el aviso de instalación de la aplicación y los navegadores que no son Chromium.
- **162 de los 561 objetos citados no tienen ficha del juego:** son nuevos de Forever, estaciones de acampada o encantamientos. Su bocadillo lo dice y enseña lo que sabe la guía.
- **Fallo encontrado por el camino:** la caché del navegador mezclaba páginas nuevas con scripts antiguos al actualizar la web. El *service worker* pregunta ahora siempre al servidor, y hay una prueba que lo reproduce.

## Riesgos y cómo se evitan

| Riesgo | Medida |
| --- | --- |
| La barra de personaje y el menú no admiten ni un botón más | Las herramientas van en la línea de «Últimos cambios de Blizzard», que tenía libre toda la derecha |
| Que el *service worker* sirva código antiguo | Primero la red, y la copia solo si falla |
| Que la lista de archivos sin conexión se quede vieja | Una prueba la compara con los archivos reales |
| Perder datos al restaurar | Se enseña el contenido de la copia antes de sustituir nada |
| Que los atajos de una tecla molesten a quien usa dictado por voz | Se pueden desactivar en Ayuda (WCAG 2.1.4) |

## Más adelante

| Idea | Motivo para esperar |
| --- | --- |
| Alojar fuentes e iconos de Lucide en el proyecto | Mejora la privacidad y el uso sin conexión, pero añade archivos de terceros: es decisión del propietario |
| Tema claro | Los tonos están pensados para fondo oscuro y varios acentos de clase (Pícaro, Sacerdote) no contrastan sobre blanco |
| Política CSP | Requiere quitar los `onerror` en línea y comprobar `file://` en cada navegador; mejor como cabecera del servidor al publicar |
| Comparar dos ramas lado a lado | Función de contenido, no de base |
| Formulario para avisar de un error | Hace falta decidir a dónde llega (por ejemplo, incidencias de GitHub) |

## No aplica

| Idea | Motivo |
| --- | --- |
| Cuentas, comentarios o sincronización | Exigen servidor; la copia de seguridad cubre el cambio de ordenador |
| Aviso de cookies | No hay cookies ni seguimiento, solo almacenamiento necesario |
| Analítica y publicidad | Contrarias a la privacidad del proyecto; si se quiere analítica, lo decide el propietario |
| Diseño móvil y pie de página | Descartados por el propietario en `CLAUDE.md` |
| Framework, bundler o TypeScript | Rompen la regla de abrir con doble clic |
