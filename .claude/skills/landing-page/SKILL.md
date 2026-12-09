---
name: landing-page
description: Crea una landing page nueva para byResa (un servicio, una campaña, una oferta, un lanzamiento o captación de clientes) como un nuevo archivo HTML con estructura de conversión, el sistema de diseño del sitio, formulario Web3Forms y metadatos SEO/Open Graph. Úsala cuando Raúl pida una landing, página de servicio, página de campaña o página de captura.
argument-hint: "[objetivo de la landing]"
---

# Landing page byResa

Objetivo: $ARGUMENTS

## 1. Brief (pregunta lo que falte, en un solo mensaje)
1. **Objetivo y una sola acción** que debe hacer el visitante (agendar, escribir, descargar, contratar).
2. **Público** (marcas, pymes de Guadalajara, creadores, reclutadores...).
3. **Oferta**: qué recibe, en cuánto tiempo, precio o "desde" (si aplica).
4. **Pruebas reales disponibles**: proyectos, resultados, testimonios aprobados. Si no hay, la landing no los inventa.
5. **Nombre del archivo** (por defecto `servicio-nombre.html`, minúsculas con guiones).

## 2. Estructura de conversión
Una sola columna narrativa, un CTA principal repetido:
1. **Hero:** titular con el beneficio concreto (no el nombre del servicio), subtítulo de una línea, CTA principal y visual.
2. **Problema:** 3 dolores del público, en su lenguaje.
3. **Solución / qué incluye:** tarjetas bento (3–6) con entregables concretos.
4. **Proceso:** 3–4 pasos numerados (ej. Diagnóstico 360° → Estrategia → Producción → Medición).
5. **Prueba:** casos o proyectos reales. Si aún no hay, usa "Proyectos de muestra" o una sección "Sobre Raúl" honesta.
6. **FAQ:** 4–6 objeciones reales (`<details>`/`<summary>`, accesible sin JS).
7. **CTA final + formulario** Web3Forms (copia el formulario de `index.html` con el mismo `access_key`, cambia el `subject` oculto para identificar la landing).

## 3. Reglas técnicas
- Copia `<head>`, header/nav, footer y botón de modo oscuro de `portafolio.html` para que sea idéntico al resto del sitio.
- Metadatos propios: `<title>`, `<meta name="description">` (≤155 caracteres), `og:title`, `og:description`, `og:url` y `og:image` apuntando a `https://resanews.github.io/byresa/...`.
- Estilos en `css/style.css` con prefijo de clase propio de la landing (`.lp-...`) y su versión `body.dark-mode`.
- Decide con Raúl si la landing va en el `nav` o solo se comparte por link (campañas suelen ir fuera del nav).
- Copywriting: español de México, tono directo y profesional, frases cortas, beneficios antes que características, sin superlativos vacíos.

## 4. Cierre
- Sigue las reglas de diseño de la skill `nueva-seccion`.
- Ejecuta `revisar-sitio` (incluye la nueva página en la revisión).
