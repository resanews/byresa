---
name: nueva-seccion
description: Crea o rediseña una sección o componente del sitio byResa (hero, tarjetas bento, servicios, proyectos, testimonios, CTA, galería) respetando el sistema de diseño Apple Bento, el modo oscuro y la estructura de archivos. Úsala siempre que se agregue o cambie contenido visual en index.html, portafolio.html o mediakit.html.
argument-hint: "[página] [qué sección]"
---

# Nueva sección byResa

Tarea: $ARGUMENTS

## 1. Entiende antes de escribir
- Lee la página destino completa y las reglas de `CLAUDE.md`.
- Busca en `css/style.css` clases que ya resuelvan lo que necesitas (`grep -n "bento\|apple\|tarjeta" css/style.css`). **Reutiliza antes de crear.**
- Si el pedido es ambiguo en contenido (textos, datos, imágenes), pregunta o usa marcadores `[PENDIENTE: ...]`. Nunca inventes testimonios, métricas ni clientes.

## 2. Estructura HTML
- Usa `<section id="nombre-en-minusculas" class="... seccion-separada revelar-scroll">` dentro de un `.contenedor`.
- Jerarquía de títulos correcta (un solo `h1` por página; secciones con `h2`, tarjetas con `h3`).
- Imágenes: `images/nombre-con-guiones.jpg`, `alt` descriptivo, `loading="lazy"` si no es el hero, `width` y `height` para evitar saltos.
- **Sin estilos inline** (`style="..."`). Todo va a `css/style.css`. Si tocas una sección vieja con inline styles, muévelos a clases.

## 3. CSS
- Agrega los estilos en `css/style.css`, en un bloque con comentario de encabezado como los existentes.
- Solo variables de color (`var(--primario)`, etc.). Tarjetas: `border-radius: 2rem`, sombra suave, hover `translateY(-10px)` con `transition`.
- El sitio usa `rem` sobre base 10px (`1.6rem` ≈ 16px). Mantén esa escala.
- Mobile first: diseña para ~375 px y agrega `@media (min-width: ...)` para escritorio, o usa `grid-template-columns: repeat(auto-fit, minmax(28rem, 1fr))`.
- **Modo oscuro obligatorio:** agrega las reglas `body.dark-mode .tu-clase { ... }` en la sección de modo oscuro de `style.css` (fondos `#001a33`/`#001224`, tarjetas `rgba(255,255,255,0.05)` con borde `1px solid rgba(255,255,255,0.1)`, acento `#0A84FF`).
- Respeta `prefers-reduced-motion` en animaciones nuevas.

## 4. JS (solo si hace falta)
- Va en `js/main.js`, dentro del `DOMContentLoaded`, protegido con `if (elemento)` porque el archivo se carga en las tres páginas.

## 5. Cierre
- Sube la versión `?v=` de CSS/JS en **los tres HTML** si cambiaste `style.css` o `main.js`.
- Ejecuta la skill `revisar-sitio` antes de dar la tarea por terminada.
