---
name: publicar
description: Guarda el trabajo actual de byResa en una rama, hace commit, sube a GitHub y abre un pull request hacia main. Solo se ejecuta cuando Raúl escribe /publicar.
disable-model-invocation: true
argument-hint: "[descripción corta del cambio]"
---

# Publicar cambios (rama → pull request)

Cambio: $ARGUMENTS

1. `git status` y `git diff --stat`: muestra a Raúl qué se va a incluir. Si hay archivos ajenos al cambio, pregunta.
2. Si estás en `main`, crea una rama: `feature/...`, `fix/...` o `content/...` según el cambio (nombre corto en minúsculas con guiones). **Nunca hagas commit ni push directo a `main`.**
3. Ejecuta la skill `revisar-sitio`. Si hay ❌, detente y propón la corrección.
4. Commit en español, imperativo y corto (`Agrega landing de diagnóstico 360°`).
5. `git push -u origin <rama>`.
6. Abre el PR con `gh pr create --base main` si `gh` está instalado; si no, da a Raúl el link `https://github.com/resanews/byresa/compare/main...<rama>`.
7. Recuérdale: al fusionar el PR, GitHub Pages publica en 1–2 minutos en `https://resanews.github.io/byresa/` (si no ve cambios, recarga con Ctrl+F5).
