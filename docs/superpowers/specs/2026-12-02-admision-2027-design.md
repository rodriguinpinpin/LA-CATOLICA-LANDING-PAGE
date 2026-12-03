# Admisión 2027: sitio orientado a matrícula + animaciones en celular

Fecha: 2026-12-02 · Rama: `admision-2027` (desde `main`) · Sitio: `sitio/` (HTML/CSS/JS sin dependencias)

## Intención y por qué

El sitio de “La Católica” hoy presenta bien el colegio, pero no empuja a una acción. Queremos que un papá o una mamá que entra termine con ganas de inscribir a su hijo y que **“Solicitar vacante”** sea, en todas las páginas, el paso más visible y más fácil. Además, el sitio debe sentirse más vivo y estético: las animaciones de scroll deben funcionar también en celular (donde está la mayoría de los padres) y debe haber más.

Es un **prototipo para presentar a la dirección del colegio**. Por eso los datos que faltan (cupos, fechas, testimonios, costos) se **inventan con valores creíbles**, centralizados para reemplazarlos fácil.

## Metas

1. Acción principal única en todo el sitio: **Solicitar vacante** (WhatsApp es secundaria; visita guiada es terciaria).
2. Pop-up “Admisión 2027” al entrar.
3. Botones “Solicitar vacante” más grandes y destacados.
4. Recorrido que lleva al formulario con el nivel/grado ya elegido.
5. Todas las animaciones de scroll existentes funcionan en celular (versión adaptada a pantalla vertical).
6. Animaciones de scroll nuevas, divertidas pero elegantes.

## No metas

- No se conecta un backend ni base de datos: el formulario sigue enviando por WhatsApp.
- No se añade agenda de visitas ni cuenta regresiva (competirían con la acción principal).
- No se toca la rama `prueba-matriculas` de Jhosep ni se fusiona con ella.
- No se agregan librerías (GSAP, etc.).

## Anti-metas (sería un fracaso aunque “funcione”)

- Que el pop-up o el botón fijo tapen contenido o el formulario, o que sea difícil cerrarlos.
- Animaciones que traben el scroll en celular (jank) o que mareen.
- Que el sitio se sienta “de feria”: el tono debe seguir siendo institucional, católico y cuidado.
- Romper el modo “movimiento reducido” (accesibilidad).

## Restricciones

- Stack actual: HTML estático + `css/site.css` (tokens en `css/tokens.css`, `css/bundle.css` de la guía) + `js/app.js` (motor de animaciones propio con `IntersectionObserver`, `register()` por scroll, clases `motion-full` / `motion-reduced`).
- Header, menú y footer viven en `sitio/_parciales/`; tras editarlos se corre `python3 tools/build.py`. Las páginas de nivel salen de `tools/niveles.py`.
- Solo animar `transform`, `opacity`, `clip-path` (regla del proyecto). Hover solo con puntero fino.
- Debe abrir con doble clic y servido con `python3 -m http.server`.
- Paleta y tipografías de la guía de estilos (Bitter / Poppins, navy + dorado + onda).

## Enfoques considerados

**Pop-up**
- **A. Foto real del colegio + letras HTML encima (elegido).** Nítido en cualquier pantalla, texto editable, accesible, coherente con el sitio.
- B. Imagen-afiche con las letras incrustadas: más “publicitaria”, pero no editable, ilegible en celular y no accesible.
- C. Franja deslizante desde abajo: menos intrusiva, pero no tiene el impacto pedido.

**Animaciones en celular**
- **Ampliar el motor propio de `app.js` (elegido):** sin peso extra, consistente con lo existente.
- GSAP/ScrollTrigger: más herramientas, pero añade dependencia y peso.
- CSS `animation-timeline`: soporte desigual en Safari/iOS antiguo.

**Base de trabajo:** partir de `main` (decisión del usuario), no de `prueba-matriculas`.

## Diseño

### 1. Datos de admisión (inventados, centralizados)

Nuevo objeto `window.LC_ADMISION` en `js/data.js`, con un comentario claro: *“DATOS DE EJEMPLO para la presentación — reemplazar con datos reales antes de publicar”*. Contiene:
- `year: 2027`, fecha de cierre de matrícula (p. ej. 28 feb 2027), fecha de inicio de clases (p. ej. 8 mar 2027).
- Cupos disponibles por nivel (p. ej. Kinder 12, Primaria 18, Secundaria 9) para mostrar “Quedan X vacantes”.
- 3–4 testimonios de familias (nombre de pila + inicial, nivel del hijo, frase corta).
- Preguntas frecuentes (6–8): costos (usar `price` existente por nivel + matrícula inventada), horario, uniformes, movilidad, documentos, vacantes, becas/descuento hermanos.
- Mapa edad → nivel/grado 2027 (Kinder I = 3 años … Secundaria 5.º = 16 años; edad cumplida al 31 de marzo).

El HTML lee de aquí; si se quiere cambiar un número, se cambia solo en `data.js`.

**Notas “[POR CONFIRMAR]” (`.tbc`):** se **quitan todas** de las páginas visibles (hoy hay ~21) y se reemplazan por datos 2027 inventados, para que la dirección vea un sitio pulido. No hay marca visible de “ejemplo”; el aviso vive solo en el comentario de `data.js` y en el README. Los montos de los brochures 2025 se muestran como montos 2027 tal cual. La sección de calendario de `admision.html` se rehace con las fechas nuevas (cierre 28 feb 2027, inicio de clases 8 mar 2027). Los pasos de admisión dejan de decir “propuesta”. El mapa queda con la dirección actual.

### 2. Pop-up “Admisión 2027” (opción A)

- Aparece **una vez por sesión** (`sessionStorage`), ~1,5 s después de que termina el telón de entrada, en cualquier página excepto cuando la URL ya apunta al formulario (`admision.html#solicitar`).
- Contenido: foto del colegio (`hero-primaria.webp` u otra de `assets/img`) con degradado navy; sobre ella, letras grandes “ADMISIÓN **2027**” en Bitter 900 con el 2027 en dorado; la onda divisoria de la marca; línea “Vacantes limitadas · Kinder · Primaria · Secundaria”; botón grande dorado **Solicitar vacante** (→ `admision.html#solicitar`) y enlace secundario WhatsApp.
- Cierre: botón X, clic en el fondo, tecla Esc. Foco atrapado dentro mientras está abierto; al cerrar, vuelve el foco donde estaba. `role="dialog"`, `aria-modal`, título accesible.
- Animación de entrada: fondo que se oscurece, tarjeta que sube con escala; la foto hace un zoom lento (Ken Burns); las letras “ADMISIÓN 2027” suben palabra/letra a letra; el botón entra con un pequeño rebote. En movimiento reducido: solo fundido.
- En celular ocupa casi toda la pantalla (tarjeta vertical, foto arriba, texto abajo).
- Vive en un parcial nuevo `_parciales/popup.html` incluido en todas las páginas vía `build.py`.

### 3. Botones “Solicitar vacante” más grandes

- Nueva variante `.btn--xl` (min-height ~64 px, padding y fuente más grandes, ícono) usada en todos los “Solicitar vacante” principales: hero, cierres de página, tarjetas de nivel, pop-up.
- Sutil brillo dorado que recorre el botón cada pocos segundos (solo `motion-full`), y el efecto magnético existente en puntero fino.
- En el header, el botón del CTA pasa a decir “Solicitar vacante” (si no lo dice ya) y se mantiene visible.

### 4. Botón fijo en celular

- Barra inferior fija (< 768 px): “Solicitar vacante” grande + ícono de WhatsApp.
- Aparece tras bajar ~60 % de la primera pantalla; se oculta cuando el formulario `#solicitar` o el footer están en pantalla, y cuando el pop-up o el menú están abiertos. Respeta `safe-area-inset-bottom`.
- En escritorio: franja superior “Admisión 2027 abierta · Quedan X vacantes” (en la `topbar` existente) con enlace al formulario.

### 5. Recorrido hacia el formulario

- **Inicio:** el hero conserva su slider, pero el primer slide pasa a ser de admisión con titular para padres y botón `.btn--xl`. Debajo del hero, nueva sección **“¿Qué edad tiene su hijo?”**: selector de edad (botones 3–16 años) que muestra el nivel y grado 2027, cupos restantes y botón “Solicitar vacante para [grado]” que lleva a `admision.html?nivel=primaria&grado=2#solicitar`.
- **Testimonios de familias** en el inicio (cerca de las cifras), con frases de `LC_ADMISION`.
- **Páginas de nivel:** cierre “Reserve la vacante de su hijo en [nivel]” con “Quedan X vacantes” y `.btn--xl` → formulario con nivel preelegido. Se hace en `tools/niveles.py` para que salga igual en las tres.
- **Admisión:** el formulario `#solicitar` sube a la parte alta de la página (después del hero), se reduce a 4 campos (nombre del apoderado, celular, nivel, grado) y lee `?nivel=&grado=` para prellenarse. Al enviarlo, abre WhatsApp con mensaje redactado (como hoy). Debajo: nueva sección de **preguntas frecuentes** (acordeón) desde `LC_ADMISION`.
  Nuevo orden de `admision.html`: hero → formulario `#solicitar` → pasos `#pasos` → inversión `#inversion` → requisitos `#requisitos` → calendario `#calendario` → preguntas frecuentes `#preguntas` → mapa. No se elimina ninguna sección; todos los anclajes del menú siguen funcionando. Las respuestas de las preguntas frecuentes son breves y enlazan a la sección completa cuando repiten información (costos, documentos).

### 6. Animaciones en celular (las que hoy se apagan)

- **Pilares que se apilan (`[data-pin]`):** en celular se activan con una pista más corta (≈ 220vh), tarjetas a ancho completo y desplazamiento menor.
- **Niveles en horizontal (`[data-hscroll]`):** en celular también se “pinea” y avanza de lado con el scroll vertical (tarjetas ~85 % del ancho), con distancia recalculada al girar el teléfono.
- **Parallax del collage:** activo en celular con velocidad reducida a la mitad.
- **Inclinación 3D de tarjetas:** en táctil se reemplaza por una inclinación ligada al scroll (la tarjeta se endereza al llegar al centro de la pantalla).
- Todas siguen respetando `motion-reduced` y la regla de solo `transform/opacity/clip-path`.

### 7. Animaciones nuevas (todas también en celular)

1. **Línea de “4 pasos” que se dibuja** al bajar (SVG `stroke-dashoffset` ligado al progreso), y cada paso se enciende al ser alcanzado.
2. **Subrayado dorado que se traza** bajo palabras clave de los titulares al entrar en pantalla.
3. **Fotos que aparecen con forma de onda** (`clip-path` con la silueta de la onda de la marca).
4. **Zoom de la foto del hero** que se acerca y oscurece levemente al bajar.
5. **Botones que entran con rebote** suave (escala con overshoot) al aparecer.
6. **Cifras y “Quedan X vacantes” que cuentan** hacia su valor (ampliando el contador existente).
7. **Testimonios que se deslizan** en carrusel ligado al scroll.
8. **Chips/etiquetas que aparecen en cascada** (stagger) en tarjetas de nivel y selector de edad.

## Lo que quedó decidido por el usuario

- Base `main`; acción principal Solicitar vacante; pop-up opción A; botones más grandes; datos inventados para presentar; animaciones también en celular y más animaciones.

## Decisiones mías (corregibles)

- WhatsApp secundaria; agenda de visitas y cuenta regresiva fuera.
- Pop-up una vez por sesión, 1,5 s tras el telón.
- Formulario de 4 campos, arriba en Admisión, prellenado por URL.
- Valores concretos de datos inventados (cupos, fechas, testimonios).
- Quitar todas las notas “[POR CONFIRMAR]” y no mostrar ninguna marca de “ejemplo” en pantalla.
- Montos 2025 mostrados como 2027; calendario rehecho con fechas inventadas.
- `admision.html`: ninguna sección se elimina; solo se reordena y se agregan las preguntas frecuentes antes del mapa.

## Lo que queda al constructor

- Elección de la foto exacta del pop-up y del slide de admisión entre `assets/img`.
- Duraciones, curvas y distancias exactas de cada animación (dentro de las reglas del proyecto).
- Redacción final de textos de ejemplo y preguntas frecuentes.
- Cómo encajar el selector de edad visualmente con la guía de estilos.
- Subir la versión `?v=8` de CSS/JS para romper la caché.

## Cómo se comprueba

- Abrir con `python3 -m http.server` y revisar en el navegador integrado a 375 px (celular), 768 px y escritorio.
- Pop-up: aparece una vez, cierra con X/fondo/Esc, foco correcto.
- Botón fijo: aparece/oculta según lo descrito.
- Selector de edad → formulario prellenado → WhatsApp con mensaje correcto.
- Cada animación corre en celular sin trabarse, y en `motion-reduced` se ve como fundido.
- Sin errores en consola.
