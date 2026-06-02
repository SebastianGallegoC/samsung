# Samsung Galaxy S25 — Landing Page

Landing page promocional del **Samsung Galaxy S25**, desarrollada con React y Vite. Presenta el producto (hero, características, especificaciones, video y compra) con un diseño oscuro orientado a conversión.

## Accesibilidad: ceguera, baja visión, astigmatismo e hipermetropía

Este aplicativo está pensado para que puedan usarlo de forma autónoma:

- **Personas ciegas** o que dependen principalmente del **lector de pantalla** y el teclado.
- **Personas con baja visión** que necesitan contraste, tamaño y foco claros.
- **Personas con astigmatismo marcado**, que suelen ver bordes difusos, halos o distorsión en textos y botones pequeños.
- **Personas hipermetropes** (vista cansada de cerca), que tienen más dificultad para enfocar letra pequeña, iconos diminutos y controles muy juntos.

No depende solo del aspecto visual: la estructura, las etiquetas semánticas y el soporte para **lectores de pantalla** (NVDA, JAWS, VoiceOver, TalkBack en navegador, etc.) y la **navegación por teclado** forman parte del diseño desde el inicio.

El objetivo es alinearse con buenas prácticas de accesibilidad web (WCAG 2.x), de modo que cada persona —con o sin visión útil— pueda **entender el contenido**, **moverse por secciones**, **elegir opciones de compra** y **recibir retroalimentación** sin depender del ratón ni de pistas puramente visuales.

### Por qué también ayuda al astigmatismo y la hipermetropía

| Necesidad visual | Qué hace la página |
|------------------|-------------------|
| Texto borroso o difícil de enfocar de cerca | Títulos grandes (`text-5xl`–`text-7xl` en el hero, `text-lg`–`text-2xl` en botones y cuerpo), espaciado generoso entre líneas y bloques. |
| Bajo contraste o “halos” alrededor de elementos | Paleta oscura con texto claro (`text-white`, `text-zinc-300`) y acentos azules de alto contraste en enlaces y CTA. |
| Dificultad para acertar a objetivos pequeños | Botones y enlaces con **mínimo 44×44 px** (muchos de **56×56 px**), etiquetas de texto visibles además de iconos. |
| No saber qué elemento está activo | Anillos de **`:focus-visible`** gruesos y visibles al navegar con teclado o tras ampliar la pantalla. |
| Fatiga o mareo con animaciones | **`prefers-reduced-motion`** reduce transiciones y animaciones cuando el sistema lo solicita. |
| Contenido multimedia poco legible | Subtítulos en el video y **transcripción** desplegable para leer sin depender de la nitidez de la imagen en movimiento. |

Quien tenga astigmatismo o hipermetropía puede combinar estas mejoras con el **zoom del navegador** o el **modo de alto contraste** del sistema operativo; la página mantiene estructura y controles usables gracias al reflow y a los tamaños mínimos de interacción.

---

## Qué se implementó y por qué

### 1. Idioma y metadatos de la página

- **`lang="es"`** en el documento HTML y meta **description** en español.
- **Por qué:** el lector de pantalla elige la voz y pronunciación correctas; la descripción resume la página en resultados y tecnologías asistivas.

### 2. Enlace «Saltar al contenido principal»

- Enlace visible al recibir foco (`skip-link` en `src/styles/a11y.css`) que lleva al título principal (`#hero-heading`).
- **Por qué:** quien navega con teclado o lector de pantalla evita repetir cabecera y menú en cada visita y llega directo al contenido relevante.

### 3. Estructura semántica y jerarquía de encabezados

- Un solo **`<h1>`** en el hero; cada sección usa **`<h2>`** y las tarjetas de características **`<h3>`** dentro de **`<article>`**.
- Secciones con **`aria-labelledby`** enlazadas a sus títulos (`features`, `specs`, `video`, `comprar`).
- **`<main id="main-content">`**, **`<header>`**, **`<footer>`** y varios **`<nav>`** con **`aria-label`** descriptivos (navegación principal, móvil, redes, legales).
- **Por qué:** los usuarios ciegos suelen explorar por encabezados y regiones; una jerarquía clara evita desorientación y permite saltar por bloques lógicos.

### 4. Navegación por teclado y foco visible

- Estilos globales **`:focus-visible`** en `a11y.css` y contornos reforzados en enlaces y botones.
- **`:focus:not(:focus-visible)`** para no mostrar anillo de foco al hacer clic con ratón.
- **Por qué:** quien no usa ratón necesita saber dónde está el foco; quien usa ratón no debe verse penalizado visualmente. Con **astigmatismo** o **hipermetropía**, un contorno grueso ayuda a localizar el control activo cuando la letra o el icono se ven borrosos.

### 5. Áreas táctiles amplias (mínimo 44×44 px, muchas 56×56 px)

- Botones, enlaces del menú móvil, CTA y controles del formulario cumplen tamaños mínimos recomendados.
- **Por qué:** facilita el uso con teclado, switch access y personas con motricidad reducida; en lectores de pantalla mejora la activación de objetivos pequeños. También reduce errores al pulsar para quien ve con poca nitidez de cerca.

### 6. Etiquetas ARIA y texto alternativo

- **`aria-label`** en acciones cuyo texto visible es corto o ambiguo (por ejemplo «Comprar ahora el Samsung Galaxy S25», «Ver video de presentación del Galaxy S25»).
- **`aria-hidden="true"`** en iconos decorativos (menú, play, iconos de características) para que el lector no anuncie ruido sin significado.
- **`aria-expanded`** / **`aria-controls`** en el botón del menú móvil.
- **Texto `alt` descriptivo** en la imagen principal del producto.
- **Por qué:** el contexto hablado debe ser completo; los iconos sin etiqueta generan anuncios confusos («imagen», «botón»).

### 7. Menú móvil con trampa de foco (`useFocusTrap`)

- Al abrir el menú, el foco queda dentro del panel; **Tab** cicla entre elementos; **Escape** cierra y devuelve el foco al botón del menú.
- **Por qué:** evita que el foco «escape» al contenido de fondo, algo crítico para usuarios de teclado y lectores de pantalla en diálogos o paneles superpuestos.

### 8. Regiones dinámicas en vivo (`LiveRegion`)

- Componente **`LiveRegionProvider`** con regiones **`aria-live="polite"`** y **`assertive"`** (ocultas visualmente con `sr-only`).
- Anuncia éxito o error del boletín y confirmación de reserva de compra.
- **Por qué:** los cambios que ocurren sin recargar la página (formulario, botón Reservar) no se perciben si no se anuncian; las live regions informan al lector de pantalla al instante.

### 9. Tabla de especificaciones accesible

- **`<caption>`** (oculto visualmente, disponible para lectores), **`scope="col"`** y **`scope="row"`** en cabeceras.
- Contenedor con desplazamiento horizontal para pantallas pequeñas (reflow).
- **Por qué:** las tablas solo con celdas `<td>` son ilegibles en modo tabla del lector; `scope` relaciona cada dato con su fila y columna.

### 10. Video con subtítulos y transcripción

- **`<video controls>`** con pista **`kind="captions"`** en español (`public/captions/galaxy-s25.vtt`).
- **`aria-describedby`** enlazado a la descripción y a la transcripción.
- Bloque **`<details>`** con transcripción textual completa y marcas de tiempo.
- **Por qué:** personas sordas o con pérdida auditiva necesitan subtítulos; personas ciegas no ven el video pero pueden leer la transcripción; quien ve el video puede activar captions en el reproductor nativo.

### 11. Formulario de newsletter accesible

- **`<label>`** asociado al campo de correo (clase `sr-only` para no duplicar texto visual).
- **`aria-required="true"`**, **`type="email"`**, **`autoComplete="email"`** y mensajes vía live region.
- **Por qué:** cada campo debe tener nombre accesible; los errores deben anunciarse sin depender solo del color rojo.

### 12. Sección de compra con controles nativos

- **`fieldset`** + **`legend`** y **radios** con **`<label htmlFor="...">`** para elegir almacenamiento.
- Botón de reserva con texto explícito (capacidad y precio) y anuncio por live region al confirmar.
- **Por qué:** los grupos de opciones deben leerse como un conjunto; los radios nativos tienen mejor soporte en AT que botones custom sin rol.

### 13. Reducción de movimiento

- Media query **`prefers-reduced-motion: reduce`** en `a11y.css` para limitar animaciones y transiciones.
- **Por qué:** algunas personas (incluidas usuarias con trastorno vestibular) experimentan mareo o distracción con animaciones continuas.

### 14. Clase `sr-only` (solo para lectores de pantalla)

- Usada en captions de tabla, figcaption del video, etiquetas del boletín y regiones live.
- **Por qué:** aporta información extra a quien oye la página sin duplicar texto visible para quien ve.

---

## Cómo ejecutar el proyecto

```bash
npm install
npm run dev
```

Compilación para producción:

```bash
npm run build
```

## Estructura relevante

| Ruta | Rol |
|------|-----|
| `src/app/components/Layout.tsx` | Cabecera, skip link, menú, pie y formulario |
| `src/app/components/LiveRegion.tsx` | Anuncios para lectores de pantalla |
| `src/app/hooks/useFocusTrap.ts` | Foco en menú móvil |
| `src/styles/a11y.css` | Skip link, foco y movimiento reducido |
| `public/captions/galaxy-s25.vtt` | Subtítulos del video |

## Tecnologías

- React 18
- Vite 6
- Tailwind CSS 4
- Lucide React (iconos)

---

> **Nota:** La accesibilidad real debe validarse con pruebas manuales (teclado solo, lector de pantalla, zoom al 200 %, modo alto contraste) y herramientas automáticas (axe, Lighthouse). Este README describe las decisiones implementadas en el código del repositorio.
