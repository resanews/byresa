---
name: optimizar-imagenes
description: Agrega u optimiza imágenes del sitio byResa (renombrar a minúsculas con guiones, redimensionar, comprimir, generar WebP y actualizar todas las referencias en HTML y CSS). Úsala cuando Raúl agregue fotos, capturas o diseños nuevos, o cuando una imagen pese más de 300 KB.
argument-hint: "[archivo(s) o carpeta]"
---

# Optimizar imágenes byResa

Archivos: $ARGUMENTS (si está vacío, revisa todo `images/`).

1. **Nombre:** minúsculas, sin espacios, acentos ni símbolos, con guiones y descriptivo (`empaque-agua-render-01.jpg`). Si renombras, usa `git mv` y actualiza todas las referencias (`grep -rn "nombre-viejo" *.html css js`).
2. **Tamaño máximo:** 1920 px de ancho para fondos/hero, 1200 px para tarjetas, 600 px para avatares/logos.
3. **Compresión** con Python + Pillow (instala con `pip install pillow` si falta):
   - JPG calidad 80–85, progresivo, sin metadatos EXIF (protege la ubicación de fotos del celular).
   - PNG solo si necesita transparencia; si no, conviértelo a JPG.
   - Genera además una versión `.webp` (calidad 80) y usa `<picture>` con `<source type="image/webp">` y el JPG como respaldo.
4. **Meta:** < 300 KB por imagen (< 150 KB ideal en tarjetas).
5. **HTML:** `alt` descriptivo, `width`/`height` reales, `loading="lazy"` excepto el hero.
6. Conserva el original solo si Raúl lo pide; si no, reemplázalo con la versión optimizada.
7. Reporta una tabla: archivo, peso antes → después, dimensiones.
