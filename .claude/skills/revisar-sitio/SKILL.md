---
name: revisar-sitio
description: Revisa la calidad del sitio byResa antes de publicar (rutas rotas, errores de consola, responsive móvil/escritorio, modo claro y oscuro, accesibilidad, SEO y Open Graph, versión de caché, peso de imágenes). Úsala al terminar cualquier cambio y antes de abrir o fusionar un pull request.
argument-hint: "[página opcional]"
---

# Revisión de calidad byResa

Alcance: $ARGUMENTS (si está vacío, revisa todas las páginas `.html` de la raíz).

## 1. Revisión estática (siempre)
Ejecuta y reporta:
- **Rutas:** cada `src`/`href` local (`images/`, `css/`, `js/`, `*.html`) existe con mayúsculas exactas. Ningún `Images/` ni rutas absolutas de disco.
- **Caché:** todas las páginas usan el mismo `?v=` para `style.css` y `main.js`; si `git diff main --stat` muestra cambios en esos archivos, la versión debe ser mayor que la de `main`.
- **Duplicados:** no existen `style.css` o `main.js` fuera de `css/` y `js/`.
- **SEO/OG por página:** `<title>`, `meta description`, `og:title`, `og:description`, `og:image`, `og:url` con dominio `resanews.github.io/byresa/` (nunca `byresabeta`).
- **Accesibilidad:** toda `<img>` con `alt`; un solo `h1`; botones sin texto con `aria-label`; formularios con `<label>`.
- **Imágenes:** lista las de más de 300 KB y sugiere la skill `optimizar-imagenes`.
- **Contenido:** busca `[PENDIENTE` y testimonios/métricas nuevas; recuérdale a Raúl confirmar que son reales.

## 2. Revisión visual (si hay navegador disponible)
- Levanta el servidor: `python -m http.server 8000` (en segundo plano).
- Si el plugin **playwright** o **chrome-devtools-mcp** está activo, abre cada página y:
  - Captura en 375 px y 1440 px de ancho.
  - Activa el modo oscuro (clic en `#btn-dark-mode`) y captura de nuevo.
  - Lee la consola: cero errores.
  - Revisa contraste, textos cortados, desbordes horizontales y tarjetas desalineadas.
- Si no hay navegador, dile a Raúl qué revisar a mano en `http://localhost:8000` (móvil con DevTools, modo oscuro, formulario).

## 3. Reporte
Termina con una tabla corta: ✅ / ⚠️ / ❌ por punto, y una lista de correcciones propuestas. No corrijas contenido (textos, datos) sin preguntar; los errores técnicos sí puedes corregirlos.
