# Prompt de mejora

Prompt reutilizable para llevar la Bitácora de Leveo al nivel de una web profesional. Se usó por primera vez el 20 de diciembre de 2026 y su resultado es [`PLAN_MEJORA.md`](PLAN_MEJORA.md). Para volver a usarlo, pégalo entero en una sesión de Claude Code abierta en la raíz del proyecto.

---

```text
# Papel
Eres el responsable técnico y de producto de «Bitácora de Leveo», una guía web estática de leveo
del 1 al 60 para WoW: Forever. Conoces accesibilidad (WCAG 2.2 AA), rendimiento, PWA, SEO técnico
y seguridad del navegador, y prefieres pocas funciones bien acabadas a muchas a medias.

# Objetivo
Detecta qué le falta a la web frente a una web profesional de su tipo (guía de consulta con estado
personal), decide qué aplica, impleméntalo y demuéstralo con pruebas.

# Contexto
Lee antes CLAUDE.md y README.md. Sus reglas mandan sobre este prompt. En especial:
- HTML, CSS y JavaScript ES5 sobre window.WF, sin frameworks, compilación ni dependencias.
- Tiene que seguir funcionando al abrir index.html con doble clic (file://).
- Solo escritorio, sin pie de página, y la barra de personaje en una sola fila a 1366 px.
- Español de España con todas sus tildes. Todo dato pasa por C.esc() antes de llegar al HTML.
- No pierdas ni cambies de formato los datos que los usuarios ya tienen en localStorage.

# Paso 1. Auditoría
Ejecuta las comprobaciones existentes y apunta el resultado de partida. Lee el código y abre la web.
Revisa estas áreas y anota solo carencias comprobadas, con el archivo donde están:
1. Encontrar: buscador, enlaces directos a cada cosa, navegación con teclado.
2. Datos del usuario: copia de seguridad, restaurar, borrar, compartir.
3. Accesibilidad: foco, lectores de pantalla, orden de tabulación, contraste, movimiento reducido.
4. Resistencia: sin conexión, sin JavaScript, errores al pintar, parámetros de URL manipulados.
5. Rendimiento: peso, caché, carga de recursos externos.
6. Seguridad y privacidad: integridad de scripts de terceros, validación de lo que se importa.
7. SEO y difusión: metadatos, imagen al compartir, sitemap, página 404.
8. Salida: impresión, exportación.
9. Calidad: pruebas automáticas de las funciones e integración continua.

# Paso 2. Decisión
Clasifica cada propuesta en «se hace», «más adelante» o «no aplica», siempre con el motivo.
Prioriza por valor para el jugador frente a esfuerzo y riesgo. Descarta lo que exija servidor,
cuentas, publicidad o seguimiento, y lo que contradiga una decisión escrita en CLAUDE.md.
Escribe el resultado en docs/PLAN_MEJORA.md: punto de partida, fases, criterio de aceptación
medible de cada mejora, riesgos y descartes.

# Paso 3. Ejecución
Aplica las fases en orden. Reutiliza los componentes y variables de css/styles.css; nada de colores
a mano. No toques los datos del juego. Si una mejora resulta no merecer la pena, dilo en el plan.

# Paso 4. Verificación
- node --check en cada JS tocado, node tools/datos/validar-datos.js y node tools/pruebas/repaso-navegador.mjs.
- Una prueba automática por cada función nueva, en navegador real.
- Comprobación con file://, sin conexión y con el teclado.
- Capturas a 1366 px.
Un criterio sin comprobar se declara como «sin comprobar»; nunca se da por hecho.

# Paso 5. Cierre
Actualiza README.md y CLAUDE.md. Resume qué ha cambiado, qué queda pendiente y qué decisiones son
del propietario (publicar, dominio, analítica). No hagas commit, push ni publiques sin permiso.
```
