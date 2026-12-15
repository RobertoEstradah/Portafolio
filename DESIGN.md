---
name: Portafolio Roberto Estrada
description: Data Engineer & MLOps con formación en física; la señal de datos y la física son el motivo visual.
colors:
  graphite-900: "#1F1E1C"
  graphite-875: "#262523"
  graphite-850: "#2B2A28"
  graphite-825: "#333230"
  graphite-800: "#3B3A38"
  graphite-50: "#F8F7F4"
  graphite-200: "#D9D7D4"
  graphite-400: "#A3A19F"
  stone-100: "#EFEBE2"
  stone-200: "#DAD6CD"
  stone-50: "#FBF6ED"
  stone-900: "#27241D"
  stone-800: "#3D3A33"
  stone-700: "#56524B"
typography:
  display:
    fontFamily: "Schibsted Grotesk, system-ui, sans-serif"
    fontSize: "clamp(3rem, 7.5vw, 6rem)"
    fontWeight: 600
    lineHeight: 0.95
    letterSpacing: "-0.04em"
  headline:
    fontFamily: "Schibsted Grotesk, system-ui, sans-serif"
    fontSize: "clamp(1.75rem, 3.6vw, 2.6rem)"
    fontWeight: 600
    lineHeight: 1.1
    letterSpacing: "-0.02em"
  title:
    fontFamily: "Schibsted Grotesk, system-ui, sans-serif"
    fontSize: "clamp(1.35rem, 2.4vw, 1.75rem)"
    fontWeight: 600
    lineHeight: 1.3
    letterSpacing: "-0.02em"
  body:
    fontFamily: "Schibsted Grotesk, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.65
  label:
    fontFamily: "IBM Plex Mono, ui-monospace, monospace"
    fontSize: "0.72rem"
    fontWeight: 500
    lineHeight: 1.4
  data:
    fontFamily: "IBM Plex Mono, ui-monospace, monospace"
    fontSize: "1.05rem"
    fontWeight: 500
    fontFeature: "tnum"
rounded:
  xs: "2px"
  sm: "8px"
  md: "16px"
  lg: "24px"
  xl: "32px"
  pill: "999px"
spacing:
  section-y: "clamp(4rem, 8vw, 7rem)"
  section-x: "clamp(1.5rem, 5vw, 4rem)"
  container: "1024px (920px en escritorio ≥901px)"
  container-wide: "1024px (920px en escritorio ≥901px)"
  container-narrow: "800px (720px en escritorio ≥901px)"
components:
  button-primary:
    backgroundColor: "{colors.graphite-50}"
    textColor: "{colors.graphite-900}"
    rounded: "{rounded.lg}"
    padding: "0.65rem 1.4rem"
    typography: "{typography.body}"
  button-primary-hover:
    backgroundColor: "{colors.graphite-200}"
    textColor: "{colors.graphite-900}"
  button-secondary:
    backgroundColor: "transparent"
    textColor: "{colors.graphite-50}"
    rounded: "{rounded.lg}"
    padding: "0.65rem 1.4rem"
  button-ghost:
    backgroundColor: "transparent"
    textColor: "{colors.graphite-400}"
    rounded: "{rounded.lg}"
    padding: "0.5rem 1rem"
  tag:
    backgroundColor: "{colors.graphite-850}"
    textColor: "{colors.graphite-400}"
    rounded: "{rounded.sm}"
    padding: "0.15rem 0.5rem"
    typography: "{typography.label}"
  project-card:
    backgroundColor: "{colors.graphite-850}"
    textColor: "{colors.graphite-50}"
    rounded: "{rounded.lg}"
  exp-card:
    backgroundColor: "{colors.graphite-850}"
    textColor: "{colors.graphite-50}"
    rounded: "{rounded.md}"
    padding: "24px 28px"
  input:
    backgroundColor: "{colors.graphite-850}"
    textColor: "{colors.graphite-50}"
    rounded: "{rounded.md}"
    padding: "0.8rem 1rem"
---

# Design System: Portafolio Roberto Estrada

## Overview

**Creative North Star: "El cuaderno de laboratorio"**

El sitio se lee como el cuaderno de un físico que se volvió ingeniero de datos: superficies sobrias en grafito o piedra, ningún color de interfaz fuera de esa escala (la tinta de acción es su tono más contrastado; los logos de marca y el mapa conservan sus colores) y números medidos en monoespaciada. La decoración no existe por sí misma; lo que se mueve o brilla es un dato, una ecuación o una etapa del pipeline (la pelota con g = 9.81 de la intro, las métricas que cuentan hasta su valor real).

La densidad es de portafolio: mucho aire entre secciones, contenido agrupado de forma compacta dentro de cada tarjeta. La evidencia va antes que el adjetivo: un proyecto se presenta con su métrica (AUC 0.7729, 307,511 solicitudes) y una imagen real del trabajo, nunca con un icono genérico.

El sitio tiene dos temas con el mismo carácter: **Graphite** (oscuro) y **Stone** (claro, papel cálido). Se rechazan explícitamente los degradados púrpura-azul, Inter como fuente única, las etiquetas tipo "kicker" sobre los títulos, los números de sección (01/02/03) y las barras de color en un solo lado de una tarjeta.

**Key Characteristics:**
- Sin color de acento: cada tema usa solo su escala, Graphite en oscuro y Stone en claro (Roberto, 2026-12-08). Los logos de marca y el mapa no se tocan (2026-12-09).
- Datos en IBM Plex Mono con cifras tabulares; prosa en Schibsted Grotesk.
- La física y los datos son la ilustración: canvas animado, no dibujos.
- Motion con un momento de autor por superficie y siempre desactivable.

## Colors

Solo neutros: la escala Graphite en el tema oscuro y la Stone en el claro, sin ningún tono de color (Roberto, 2026-12-08: "solo usa para cada uno los que incorpora la paleta"). La regla es para la interfaz: los logos de marca y el mapa conservan sus colores (Roberto, 2026-12-09: "no quiero que la paleta de colores se aplique al mapa ni a los logos"). Hasta ese día el acento era cian (#3FB6CF) en oscuro y verde azulado (#0F5F72) en claro, con verde musgo para el éxito.

### Primary
- **Tinta de acción**: graphite-50 en oscuro (hover graphite-200) y stone-900 en claro (hover stone-800), el tono más contrastado de cada escala (`--accent`). Botón principal invertido, enlace activo de navegación, enlaces, riel y marcador de la experiencia, barras y nodo final del pipeline, banda y pelota de la intro. Las claves del perfil en mono van en gris secundario para separarlas de los valores.

### Neutral
- **Graphite 900** (graphite-900): fondo del tema oscuro y de la intro en ese tema (en tema claro la intro va en Stone 200, desde el 2026-12-10, para no saltar de oscuro a claro al terminar); también el texto sobre el botón principal.
- **Graphite 875** (graphite-875): fondo de secciones alternas.
- **Graphite 850 / 825** (graphite-850, graphite-825): tarjetas y su hover.
- **Graphite 800** (graphite-800): marcos y reglas de la intro.
- **Graphite 50** (graphite-50): texto principal en oscuro.
- **Graphite 400** (graphite-400): texto secundario, etiquetas, lecturas de HUD.
- **Stone 200 / 100 / 50** (stone-200, stone-100, stone-50): fondo, sección alterna (Proyectos, pie y campos del formulario) y tarjeta del tema claro. El fondo es stone-200 desde el 2026-12-08, como en la tarjeta de paleta que eligió Roberto (antes era stone-100 y la alterna stone-200).
- **Stone 900 / 700** (stone-900, stone-700): texto principal y secundario del tema claro.
- **Escalas completas** (las de Roberto, 2026-12-08). Graphite: 50 #F8F7F4 · 100 #ECEBE8 · 200 #D9D7D4 · 300 #BFBDBB · 400 #A3A19F · 500 #878683 · 600 #6D6C69 · 700 #535250 · 800 #3B3A38 · 900 #1F1E1C. Stone: 50 #FBF6ED · 100 #EFEBE2 · 200 #DAD6CD · 300 #C1BDB5 · 400 #A5A199 · 500 #89867E · 600 #6F6B63 · 700 #56524B · 800 #3D3A33 · 900 #27241D. Graphite 875/850/825 son mezclas entre 900 y 800 para las capas elevadas del oscuro (800 puro se ve demasiado claro para una tarjeta); `--text-faint` (#959391 en oscuro, #615D56 en claro) queda entre dos pasos para cumplir AA sobre el fondo.
- **Éxito** (insignia "Actual", formulario enviado): la misma tinta del tema; lo distinguen la etiqueta y el borde, no un color.
- **Logos de marca** (Google, Microsoft, IBM, LinkedIn, WhatsApp, certificaciones, experiencia, skills, cinta de tecnologías): conservan sus colores de marca, con sus fichas originales (blanca o del color de la marca). GitHub va en negro o blanco, que es su marca. Son los logos oficiales, guardados en `assets/logos/` (de Wikimedia Commons o del sitio de cada organización; Roberto, 2026-12-09: "que no sean genéricos"), nunca glifos dibujados a mano ni favicons de Google. La SMF aparece en sus dos tarjetas de Experiencia y el escudo de la UJAT a la derecha de cada título en Educación. Pandas usa su marca blanca oficial en tema oscuro (`.on-light` / `.on-dark`). LinkedIn va en su azul #0A66C2 en Contacto. Las fotos y capturas de proyectos conservan su color: son el trabajo, no la interfaz.

### Named Rules
**The One Ink Rule.** Solo hay una tinta por tema y sale de su propia escala (graphite-50 / stone-900). Si algo nuevo necesita destacar, usa peso, tamaño, subrayado o esa tinta; nunca un color.

**The Signal Rule.** La tinta marca lo que es dato o acción (señal, métrica, CTA, estado activo). Nunca se usa como fondo de una sección ni como decoración.

## Typography

**Display Font:** Schibsted Grotesk (con system-ui)
**Body Font:** Schibsted Grotesk (con system-ui)
**Label/Mono Font:** IBM Plex Mono (con ui-monospace)

**Character:** Un grotesco editorial con algo de periódico para la voz humana, y una mono técnica para todo lo que se mide. La mono nunca es disfraz: aparece en datos, código, etiquetas de stack y lecturas.

### Hierarchy
- **Display** (600, clamp 3-6rem, 0.95, −0.04em): solo el nombre en el hero.
- **Headline** (600, clamp 1.75-2.6rem, 1.1, −0.02em): títulos de sección, en minúsculas tipo oración; la segunda parte puede ir en `<em>` sin cursiva.
- **Title** (600, clamp 1.35-1.75rem, −0.02em): título de proyecto destacado; tarjetas normales ≈1.45rem.
- **Body** (400, 1rem, 1.65): prosa, máximo 65ch por línea.
- **Label** (mono 500, 0.72rem): tags de stack, fechas de experiencia, notas.
- **Data** (mono 500, 1.05rem, cifras tabulares): métricas de proyectos y lecturas numéricas.

### Named Rules
**The Measured Mono Rule.** Si el texto no es un número, código, comando o nombre de herramienta, no va en mono.

**The Sentence Case Rule.** Títulos en tipo oración. Las mayúsculas quedan para la intro (formato de cartel) y fechas cortas.

## Layout

Una sola columna centrada con contenedor de 1024px para cabecera, hero, secciones y pie (Roberto pidió todo más centrado, 2026-12-08; 800px en las estrechas). En escritorio (≥901px) el sitio se ve como con el zoom del navegador al 90 %, que Roberto prefiere (2026-12-08): raíz al 90 % (los rem bajan solos) y las medidas en px ×0.9 en un bloque al final de `style.css` (contenedor 920px, estrecho 720px, cabecera 63px, imágenes y carrusel). Si se agrega una medida en px visible en escritorio, ajustarla también ahí. Tableta y móvil siguen al 100 %. El carrusel de Proyectos es la excepción: su pista sale del contenedor y ocupa todo el ancho de la pantalla. Padding de sección fluido (clamp 4-7rem vertical, 1.5-4rem horizontal). El orden de la página es evidencia primero: hero → proyectos → sobre mí → experiencia → stack → formación → contacto.

"Sobre mí" cuenta una historia con datos, no un resumen del CV: a la izquierda va la foto `robertoestradah_foto.jpg` (cuadrada, radio de 32px, 240px como máximo; en celular 96px con el saludo al lado), que estaba en el hero hasta que el cubo 3D tomó su lugar (Roberto la pidió aquí el 2026-12-10). Nunca `robertoestradah_perfil.jpg`: Roberto pidió quitarla el 2026-12-08 y no volver a usarla. texto en primera persona como los ejemplos que mandó Roberto (2026-12-08): saludo «Hola, soy Roberto.», un párrafo principal grande (qué hace hoy y el hábito de medir) y uno de apoyo (docencia en Algonova). Sin barra de acento al costado. Los títulos y los idiomas viven en Formación, en el bloque «Educación e idiomas», ordenado como tabla para quitar fatiga visual (Roberto, 2026-12-08): dos columnas (Títulos, Idiomas) de filas con la misma línea fina y alineadas entre sí con `subgrid`; cada título lleva nombre en 600 y dos líneas grises (universidad · años; tesis o cartel). Idiomas: nombre a la izquierda y nivel a la derecha, sin barras. Solo dos estilos de texto, sin líneas verticales ni acento. Debajo, «Cómo trabajo» (reemplaza la bitácora, Roberto, 2026-12-14: también la lee gente no técnica): tres hábitos en columnas con línea fina arriba, cada uno con un error real contado sin jerga; lo técnico va chico en mono al pie, con enlace al proyecto. Nada de tarjetas con ícono genérico ni etiquetas que repitan Skills.

Los proyectos van en un carrusel con foco y cíclico (decisión de Roberto, 2026-12-07; cíclico desde 2026-12-08): arranca centrado en el destacado con el último proyecto asomando a la izquierda, y ← → nunca se acaban. El bucle usa una copia de la última tarjeta al inicio y una de la primera al final (`aria-hidden`, fuera del Tab); al terminar el desplazamiento sobre una copia (`scrollend`, con temporizador si no existe) salta sin animación a la real. Además: scroll-snap nativo con tarjetas de `min(620px, 84vw)` (558px en escritorio) y estilo "spotlight" (Roberto eligió el Spotlight Carousel de sus referencias y pidió quitar el desvanecido, 2026-12-08): pista a todo el ancho de la pantalla (`container-type: inline-size` en #proyectos y márgenes con `100cqw`), y, desde el boceto de Roberto (2026-12-08), en modo "cover flow": la central de frente y las vecinas giradas en 3D (`perspective(1100px) rotateY(±55deg) scale(0.8)`, acercadas con `translateX(∓15%)`) con el borde de afuera alejándose; todas nítidas, sin máscara ni opacidad. El giro va de una tarjeta a la derecha al centro con `animation-range: cover calc(50% ± var(--slide))`, así que no depende del ancho de pantalla; las lejanas se quedan como la vecina y salen de pantalla. Lo mueve el scroll, así que se mantiene con reduced-motion. Las flechas, el clic en una lateral y el foco deslizan la pista con un ease-out cúbico propio en JS (560 ms; 380 ms con reduced-motion), no con el `smooth` nativo, que se apaga con reduced-motion o con las animaciones de Windows desactivadas (Roberto pidió ver el movimiento, 2026-12-08); durante el deslizamiento se quita el scroll-snap, un clic seguido avanza desde el destino y la rueda o el dedo lo interrumpen. Botones ← → con contador "n / total" arriba del carrusel; todas las tarjetas tienen el alto de la más alta (`align-items: stretch`, pedido de Roberto el 2026-12-08 con el cover flow; antes cada una conservaba su altura) y el enlace va al fondo de cada tarjeta (`margin-top: auto`); un clic en una tarjeta lateral la centra en vez de abrir el enlace, y el foco del teclado centra la tarjeta enfocada. El destacado (scoring) es la primera tarjeta, en una columna y, en el carrusel, con el formato de las demás (título de 1.05rem, mismo padding e imagen); en la cuadrícula conserva su título grande. **Proyectos cabe en la pantalla al llegar desde el menú** (Roberto, 2026-12-10, «que entre en la pantalla»): el título aterriza 1.5rem bajo la cabecera (`scroll-margin-top` negativo con `--section-pad-y`), la entrada deja 1.5rem hasta las flechas y, en escritorio, la imagen de las tarjetas del carrusel mide `clamp(100px, 100svh − 615px, 180px)` y el speckle 72px. Así el título, las flechas y la tarjeta entera caben desde unos 720px de alto en los cuatro idiomas; `tools/qa.py` lo revisa a 1366×720 y, si un texto de tarjeta crece y deja de caber, hay que subir los 615px. **En celular también cabe** (Roberto, 2026-12-10, «que quepa también en celular»; eligió el resumen con «Ver más» sobre dejar todo visible más compacto). Ahí, en el carrusel (≤600px), cada tarjeta es un resumen: etiquetas en una sola línea (las que no caben se desvanecen a la derecha), 3 líneas de descripción y una fila con «Ver más ↓» a la izquierda y el enlace a la derecha. «Ver más» (botón con `aria-expanded`, creado en scripts.js; «Read more», «Mehr lesen», «Lire la suite») abre la descripción completa, las métricas, la nota y las gráficas; al cambiar de proyecto la tarjeta abierta se cierra. La entrada se corta a 2 líneas con «…» y las flechas y el selector de vista van en una fila (flechas a la izquierda, selector a la derecha). La imagen mide `clamp(100px, 100svh − 547px, 200px)`: `svh` es la pantalla con las barras del navegador visibles. Cabe desde unos 650px de alto (iPhone 12-16 en Safari, ~660; la mayoría de Android). En un iPhone mini (~630) o SE (~550) se corta la parte de abajo de la tarjeta. `tools/qa.py` lo revisa a 390×664; si falla, hay que subir los 547px. En la cuadrícula de celular todo se ve completo y no hay «Ver más». Fuera del carrusel, las imágenes de las tarjetas llenan 200 px de alto con `object-fit: cover` (recorte al centro); las gráficas cuyo dato clave está arriba, como las curvas ROC de hipertensión, llevan `.img-top`. Un selector de vista a la derecha de las flechas, solo con íconos (carrusel: tarjeta con bordes laterales; cuadrícula: 2×2), con `aria-label` y `title` traducidos (Roberto, 2026-12-08), cambia a la vista de antes: el destacado a todo el ancho y los demás de dos en dos (una columna bajo 760px; si la última queda sola en su fila, se centra con el ancho de una columna), sin foco ni copias del bucle, con el pipeline y las barras armándose con el scroll vertical. La elección se guarda en `localStorage` (`projView`) y al volver al carrusel regresa a la tarjeta que estaba al centro. Las métricas usan 4 columnas y bajan a 2 por debajo de 760px. Puntos de quiebre usados: 1100px, 900px, 760px y 600px. A 375px no debe existir scroll horizontal.

El contenido largo se pliega con `<details>` (todas las herramientas, con seis logos y «+31 más» como botón; el resto de certificaciones) en lugar de pestañas o modales. La única ventana modal es la del video de presentación (ver Components).

## Elevation & Depth

Plano por defecto con capas tonales: la profundidad viene del paso graphite-900 → 875 → 850 (o stone-200 → 100 → 50) y de un borde de 1px casi transparente. Las sombras son neutras, con desplazamiento vertical y desenfoque suave, y aparecen como respuesta a hover.

### Shadow Vocabulary
- **Card** (`0 1px 3px rgba(39,36,29,.5), 0 4px 20px rgba(39,36,29,.3)`): elevación ambiental de tarjetas en oscuro.
- **Lift** (`0 10px 30px rgba(0,0,0,.28)`): hover de tarjetas y botones.
- **Focus** (`0 0 0 3px rgba(accent,.25)`): anillo de foco con la tinta del tema.

### Named Rules
**The No Halo Rule.** Nada de brillos de color sin desplazamiento (glow). Una sombra siempre sugiere luz desde arriba.

## Shapes

Esquinas generosas pero no infladas: 8px en tags y controles pequeños, 16px en tarjetas de experiencia e inputs, 24px en tarjetas de proyecto, botones y caras del cubo del hero. Las píldoras (999px) son solo para controles pequeños (Saltar intro, «Ver con sonido» en la cara del video del cubo). Bordes de 1px a baja opacidad; nunca un borde grueso o de color en un solo lado.

## Components

### Buttons
- **Shape:** redondeado amplio (24px).
- **Primary:** invertido: fondo con la tinta del tema (graphite-50 / stone-900) y texto en el tono del fondo (graphite-900 / stone-50), 600 a 0.9rem. Hover a graphite-200 / stone-800.
- **Secondary:** transparente con borde de 1px y texto principal.
- **Ghost:** transparente, texto secundario, padding menor; para acciones terciarias (Contáctame).
- **Press:** `translateY(1px)` al presionar; transiciones de 0.25s `cubic-bezier(0.4,0,0.2,1)`.

### Tags
- **Style:** mono 0.72rem, texto secundario, fondo casi transparente, borde de 1px, radio 8px. Nombran herramientas, no categorías.

### Cards / Containers
- **Corner Style:** 24px en proyectos, 16px en experiencia.
- **Background:** graphite-850 / stone-50.
- **Border:** 1px a baja opacidad; la primera tarjeta de experiencia usa el borde completo en la tinta del tema (nunca solo el lado izquierdo).
- **Internal Padding:** 24-40px fluido.

### Inputs / Fields
- **Style:** fondo de tarjeta, borde de 1px, radio 16px, 0.9rem.
- **Focus:** borde en la tinta del tema más el anillo Focus.
- **Error / Success:** mensaje en línea bajo el formulario (`role="status"`), nunca `alert()`.

### Navigation
- Cabecera fija de 70px, enlaces a 0.875rem/500; el enlace activo toma la tinta del tema. Orden (Roberto, 2026-12-10): logo a la izquierda, secciones al centro y, a la derecha, tema (sol/luna), idioma y Contacto. Con ☰ (≤1100px): logo y, a la derecha, tema, idioma y ☰ al extremo; el menú se abre a todo el ancho bajo la cabecera, alineado a la izquierda, con filas de 48px, Contacto como botón al final y la página oscurecida debajo. Al abrirlo el foco pasa a «Inicio»; Escape lo cierra y regresa el foco al ☰.
- Celular (≤600px, Roberto 2026-12-10): secciones con 3.5rem de aire; en el hero, «Ver proyectos» a todo el ancho y «Descargar CV» y «Contáctame» en dos mitades iguales (máx. 340px); cubo de `min(215px, 55vw)` e inclinado −12° en vez de −22° para que se vea de frente la cara del video; etiquetas mono (tags, fechas, categorías, métricas) a 0.78rem; el perfil config parte las líneas en lugar de cortarlas, con sangría colgante (cada línea lleva su `--i` en index.html y la continuación queda bajo su valor); enlaces de proyecto con 44px de alto para el dedo; «Enviar mensaje» a todo el ancho. Selector de tema y de idioma (es/en/de/fr) a la derecha.
- Pie: LinkedIn y GitHub como íconos de 40px (antes «in» y «gh» en texto, que parecían un selector de idioma; comité 2026-12-10).
- Experiencia y formación dicen solo lo que respalda `perfil_roberto/perfil.md` (comité 2026-12-10): el póster de 2022 (UJAT) es de divulgación sobre el color, sin código; el de 2023 (Congreso LXVI) es física experimental medida con osciloscopios; en el cartel de 2023 Roberto es «autor», no «primer autor». En 2025 (LXVIII) es «asistente académico» (Roberto, 2026-12-15).
- Experiencia (2026-12-15): todo son tarjetas con logo en una sola línea de tiempo, también los congresos; Roberto descartó pasarlos a una lista compacta porque la tarjeta es más vistosa. La tesis va primero por cercanía al puesto que busca; las tutorías son independientes y van sin escudo.

### Hero 3D (signature)
Sin malla de puntos detrás del hero: Roberto la quitó el 2026-12-10 (era una malla 3D en WebGL que ondulaba con el puntero, puesta el 2026-12-08). Lo interactivo del inicio es ahora el cubo 3D.

Desde el 2026-12-10, en lugar de la foto (Roberto, inspirado en olyviatweets.vercel.app): un **cubo 3D de proyectos** en CSS 3D (`.cubo3d`, sin librerías). Seis caras separadas del cubo como tarjetas flotantes: el video de presentación y cinco proyectos con su cifra real (AUC, registros, onda de Helmholtz en malla, histograma de simulaciones, ROC AUC), estas con el fondo de tarjeta del tema. **La cara del video se mueve** (Roberto, 2026-12-10, propuesta 4 de 4: con un ▶ quieto y sin texto nadie sabía que había un video): fondo crema del propio video (#FAF6ED, en los dos temas), «Video · 37 s» arriba en mono, el video al centro en 16:9 de orilla a orilla, sin sonido, y abajo a la izquierda la píldora **«▶ Ver con sonido»** (Stone 900 con un círculo crema de 26px; crece al pasar el puntero y, en la primera parada, late una vez con un anillo que se abre: pista de clic pedida por el comité el 2026-12-10). Un clic en cualquier cara abre el video grande; un arrastre no cuenta como clic. Las cinco caras de proyectos son decorativas para lectores de pantalla (`aria-hidden`; los datos están en Proyectos); la del video es un botón, lo único del cubo que se enfoca con Tab, y al enfocarla el cubo la pone de frente por la vuelta más corta. Mientras nadie lo toca gira a 24°/s y **en cada vuelta se detiene 3 s con la cara del video de frente**: solo en esa parada (o con la cara enfocada) se mueve el video de la cara, que sigue cada vez donde se quedó. Frena sin salto (a 3° de la cara, el acercamiento va a la misma velocidad que el giro) y arranca desde quieto. La primera parada llega de inmediato o, en la primera visita, justo cuando la intro se desvanece (con la intro el cubo arranca más atrás); en esa cara, el cubo dibujado de la intro muestra el mismo cuadro del video que la real. Se puede arrastrar y, al soltarlo, la inercia se funde otra vez con el giro y vuelve a su inclinación (−22°); tras un arrastre no se detiene hasta haber vuelto al giro normal. Debajo no va nada: ni «Arrastra para girar» (Roberto lo quitó) ni la etiqueta «Ver video» que hubo unas horas el 2026-12-10. En móvil el gesto vertical sigue haciendo scroll (`touch-action: pan-y`); con reduced-motion no gira solo ni se mueve el video de la cara (queda su portada; se sigue pudiendo arrastrar). Se pausa fuera de pantalla, y el video de la cara también, igual que mientras el video grande está abierto. Si cambian las cifras de un proyecto, cambiarlas también en su cara.

### Intro reel (signature)
Reel de ~3 s (Roberto, 2026-12-10) en los colores del tema, dentro de un marco tipo letterbox con HUD en mono: (1) puntos al azar con «x(t) = s(t) + n(t)» se ordenan en una onda («n(t) → 0»); (2) la onda vuela a dibujar las aristas del cubo del hero, en su lugar y con su mismo giro, se llenan las caras y aparece el nombre con «DATA ENGINEER · MLOPS · PHYSICS» y la disponibilidad. Al terminar, el nombre vuela a su `<h1>` y el cubo dibujado sigue al real durante el fundido (no se ve doble). En escritorio el nombre aparece a la izquierda del cubo; en ≤900px, arriba. Solo la primera visita de la sesión y nunca con un enlace a sección; con reduced-motion los puntos no tiemblan y el nombre entra con fundido. Un clic, una tecla o "Saltar intro" la cierran.

### Video de presentación
Video de 37 s hecho en RECORTE (16:9, con música y sin voz; `assets/video/portafolio.mp4`, 2 MB, con portada JPG). En español va el original; en inglés, alemán y francés, su versión en inglés (`portafolio-en.mp4`, `portafolio-preview-en.mp4`, `portafolio-poster-en.jpg`; la cambia `applyLang`). Se abre con un clic en cualquier cara del cubo del hero o, con teclado, con la cara del video (desde el 2026-12-10 el hero ya no lleva la fila de LinkedIn, GitHub y «Ver video»: Roberto la quitó; LinkedIn y GitHub siguen en Contacto); en alemán y francés la etiqueta avisa que el video está en inglés. No se abre al entrar y la intro de 4 s se queda (Roberto lo eligió el 2026-12-09 entre reemplazar la intro, ponerlo después de ella o dejarlo solo en un botón). Es un `<dialog>` nativo, como en el portafolio de referencia de Roberto: el video a 92vw (1100px como máximo, siempre cabe en alto), radio de 24px y fondo Graphite 900 al 80 % con desenfoque. La × redonda va arriba a la derecha, fuera del video, con colores fijos de Graphite en los dos temas. Escape, la ×, un clic fuera del video o el final del video lo cierran y lo pausan. Entra con fundido y escala 0.96 → 1 (0.25 s, ease-out); con reduced-motion, solo con fundido. Usa `preload="none"`, así que no pesa hasta que se abre. La cara del video del cubo usa `assets/video/portafolio-preview.mp4`: el mismo video sin sonido a 480×270 y 24 fps (197 KB, se carga con la página salvo con reduced-motion). Va en rango de TV con matriz BT.601 para que el navegador lo pinte del mismo crema que la cara (en el rango completo del original se veía blanco). Si cambia el video, se regenera desde el maestro de RECORTE: `ffmpeg -i video-portafolio.mp4 -an -vf "scale=480:270:flags=lanczos:in_color_matrix=bt601:out_color_matrix=bt601:in_range=pc:out_range=tv,fps=24,format=yuv420p" -c:v libx264 -preset slow -crf 32 -profile:v main -color_range tv -colorspace smpte170m -color_primaries smpte170m -color_trc smpte170m -movflags +faststart portafolio-preview.mp4`.

### Motion
- Curvas: estado `cubic-bezier(0.4,0,0.2,1)` a 0.25s; barridas `cubic-bezier(0.77,0,0.175,1)`; entradas con ease-out exponencial.
- Métricas: cuentan hasta su valor exacto una sola vez al entrar en pantalla.
- Dentro del carrusel las animaciones de proyecto se ligan a la posición horizontal de la tarjeta (`view-timeline: --pcard inline`, `cover 50%` = centrada): el pipeline de vuelos se arma y las barras crecen al llegar al centro. Las imágenes ya no se revelan con `clip-path` dentro del carrusel.
- Micro-interacciones en controles (ease-out `cubic-bezier(0.23,1,0.32,1)`, ≤ 0.3s): tema sol ↔ luna (mordida en el núcleo y rayos que giran), menú ☰ → ✕, "Copiar" → "✓ Copiado", enviar avión → spinner → check (o un leve vaivén si falla), "Descargar CV" flecha → check. Solo `transform`, `opacity` y trazo.
- Evidencia animada, siempre con datos reales: el diagrama del pipeline de vuelos es SVG en línea y se dibuja con el scroll (`animation-timeline: --pcard`); las barras base → validación cruzada crecen al entrar (`view()`). Con reduced-motion se mantienen el trazo y las barras, y las cajas solo se funden.
- Física como ilustración: speckle en vivo en la tarjeta de PINN (WebGL, 24 ondas con fase aleatoria, una sola tinta sobre `--bg-card`). Se pausa fuera de pantalla, va más lento con reduced-motion y se oculta si no hay WebGL. Nunca como fondo decorativo.
- Experiencia como línea de tiempo (2026-12-08): el marcador persigue el centro de la pantalla con un lerp (scripts.js) y se estira como una gota cuando va rápido. La tinta del riel lo sigue más lenta, como un líquido que baja, y cada nodo se enciende con un pulso (escala y anillo) cuando la tinta lo alcanza. Las tarjetas suben 14px y se funden al entrar (`view-timeline: --expc`). En modo suave el seguimiento es más rápido, el pulso más corto y las tarjetas solo se funden.
- Cinta de tecnologías entre el hero y Proyectos: lista duplicada que avanza en bucle (`translate: -50%`, 20 s, lineal; Roberto la pidió al triple de velocidad el 2026-12-08, antes 60 s). Los íconos van con sus colores de marca (Roberto, 2026-12-09; antes eran siluetas en `--text-muted`). Se pausa con hover y con el botón ⏸ (WCAG 2.2.2). Con reduced-motion sigue corriendo a mitad de velocidad (40 s), con el mismo botón: Roberto pidió que se moviera.
- Mapa en Contacto: iframe de OpenStreetMap (sin cookies, sin clave), con solo la ciudad. Conserva los colores de OSM; en oscuro solo se invierte la luz (`invert(0.9) hue-rotate(180deg)`) y los tonos quedan iguales. Nunca la ubicación exacta. La barra de OSM se recorta (el iframe mide 44px más que su marco) y en su lugar va un crédito propio, «© OpenStreetMap», que la licencia ODbL exige.
- Hero: bajo el nombre, «Ingeniería de datos y machine learning con formación en física: soluciones medibles, confiables y listas para producción.» (Roberto la eligió el 2026-12-10: profesional para reclutadores y entendible sin ser técnico, con la física como diferenciador; sin la palabra «pipelines»). El nombre va en una sola línea cuando cabe (`text-wrap: balance` lo parte en dos en móvil), con el cubo 3D de proyectos a la derecha (sin foto desde el 2026-12-10; en móvil el cubo va debajo del texto). El texto va primero también en el HTML, así el lector de pantalla y el Tab llegan al nombre antes que al cubo. La etiqueta sobre el nombre (columna del texto, desde el 2026-12-10) dice solo los roles: «Data Engineer | MLOps | Technology Mentor» (Roberto, 2026-12-08), sin «busco rol».
- QA antes de publicar: `python tools/qa.py` (escritorio/móvil, oscuro/claro, reduced-motion: consola, imágenes, scroll lateral, contraste WCAG y foco).
- Con `prefers-reduced-motion: reduce` todo sigue en una versión suave (transiciones de 0.15s, cubo del hero quieto y sin video en la cara, intro con fundido).

## Do's and Don'ts

### Do:
- **Do** presentar cada proyecto con una imagen real del trabajo y, cuando exista, una métrica medida en mono con cifras tabulares.
- **Do** usar la tinta del tema (graphite-50 / stone-900) solo para dato, acción o estado activo.
- **Do** mantener todo el contenido visible sin hover; las animaciones parten de un estado ya legible.
- **Do** añadir cada texto nuevo en los cuatro idiomas (es, en, de, fr) con `data-i18n`.
- **Do** dar a cada animación nueva una salida con `prefers-reduced-motion`.

### Don't:
- **Don't** usar degradados púrpura-azul, texto con degradado ni Inter.
- **Don't** poner etiquetas pequeñas (kicker) encima de los títulos ni números de sección.
- **Don't** usar barras de color en un solo lado de una tarjeta ni brillos (glow) sin desplazamiento.
- **Don't** usar mono como disfraz "técnico" en texto que no es dato ni código.
- **Don't** introducir un segundo color de acento ni ilustraciones decorativas; la física y los datos animados son la ilustración.
