# CLAUDE.md — Sitio web byResa.

Guía para Claude al trabajar en este repositorio. Léela antes de cualquier cambio.

## 1. Qué es este proyecto

- **Marca:** byResa. (con punto final; así se escribe siempre en títulos y textos).
- **Qué es:** ecosistema web personal de Raúl Salgado: hub principal, portafolio y media kit.
- **Dueño:** Raúl Salgado, estudiante de Marketing en la Universidad de Guadalajara (CUCEA), Guadalajara, Jalisco.
- **Enfoque de marca:** fusión de estrategia comercial, logística y administrativa (Diagnóstico 360°) con mercadotecnia creativa, diseño de empaque y producción audiovisual.
- **Tono:** profesional, estratégico, moderno, directo y minimalista. Textos en español de México.

### Redes oficiales
- Instagram: https://www.instagram.com/rauledsalgado/
- TikTok: https://www.tiktok.com/@rauledsalgado
- X: https://x.com/RESAMOKAS
- YouTube principal: https://www.youtube.com/@RESAMOKAS
- YouTube secundario: https://www.youtube.com/@byresa
- Twitch: https://www.twitch.tv/resamokas

## 2. Stack y despliegue

- HTML5 semántico, CSS3 puro (variables, Grid, Flexbox) y JavaScript vanilla. **Sin frameworks, sin build, sin npm.**
- Hosting: **GitHub Pages** desde la rama `main` del repo `resanews/byresa`.
- URL pública: `https://resanews.github.io/byresa/`
- GitHub Pages corre en Linux: **las rutas distinguen mayúsculas y minúsculas.**
- Formulario de contacto: envío AJAX (`fetch`) a Web3Forms (`https://api.web3forms.com/submit`). La `access_key` en `index.html` es pública por diseño; no la cambies ni la elimines.

## 3. Estructura real de archivos

```text
/
├── CLAUDE.md
├── README.md
├── index.html          # Hub: hero, sobre mí, herramientas, proyectos, servicios, testimonios, contacto, redes
├── portafolio.html     # Portafolio
├── mediakit.html       # Media kit
├── css/
│   ├── normalize.css   # No editar
│   └── style.css       # TODOS los estilos van aquí
├── js/
│   └── main.js         # TODO el JavaScript va aquí
└── images/             # En MINÚSCULA (nunca "Images/")
    ├── favicon.png
    ├── hero.jpg
    ├── webfondo.jpg
    ├── logo.png
    └── raul-perfil.jpg
```

## 4. Reglas de oro

1. **No dupliques archivos.** Nunca crees `style.css` o `main.js` sueltos en la raíz ni por página. Estilos → `css/style.css`. Scripts → `js/main.js`.
2. **Rutas relativas y en minúscula:** `css/...`, `js/...`, `images/...`.
3. **Nombres de imagen nuevos:** minúsculas, sin espacios ni caracteres especiales, con guiones (`proyecto-empaque-01.jpg`). Optimiza el peso (idealmente < 300 KB, usa `loading="lazy"` fuera del hero).
4. **Cache busting:** las tres páginas usan la misma versión: `css/style.css?v=X` y `js/main.js?v=X` (actual: **v=10.0**). Si cambias `style.css` o `main.js`, sube la versión **en los tres HTML a la vez**.
5. **Open Graph:** `og:url` y `og:image` siempre apuntan a `https://resanews.github.io/byresa/...` (el repo `byresabeta` ya no existe).
6. **Header, nav y footer** se repiten en las tres páginas: si cambias uno, cambia los tres igual.
7. **Contenido honesto:** testimonios, métricas del media kit, clientes y resultados deben ser reales y aprobados por Raúl. No inventes citas, números ni logos de clientes; si falta un dato, deja un marcador visible (`[PENDIENTE: dato]`) y avísale.
8. **Accesibilidad:** `alt` descriptivo en imágenes, contraste suficiente en ambos modos, navegación usable con teclado.

## 5. Sistema de diseño (Apple Bento + minimalismo suizo)

- **Tipografía:** `"Stack Sans Text"` (Google Fonts) con fallback del sistema.
- **Acentos editoriales (v2):** `"Gloock"` (serif gruesa, sin cursiva), solo para palabras de acento (clase `serif`).
- **Diseño v2 (desde v=10.0):** `index.html` usa `<body class="v2">`; el menú flotante y el footer de las tres páginas van dentro de un `<div class="v2">`. Todos los estilos v2 están en `style.css` limitados a `.v2`, y su JS en la sección 5 de `main.js` (cada bloque revisa que su elemento exista). Portafolio y media kit conservan sus estilos anteriores en el contenido.
- **Tarjetas:** estilo Bento, `border-radius: 2rem`, sombras suaves, elevación al hover (`transform: translateY(-10px)`).
- Clases existentes a reutilizar antes de crear nuevas: `seccion-separada`, `revelar-scroll`, `revelar-bento`, `tarjeta-proyecto-apple`, `bento-grid-proyectos`, `bento-grid-servicios`, `footer-apple`, `contenedor`.

### Colores (modo claro, `:root`)
| Variable | Valor | Uso |
|---|---|---|
| `--primario` | `#003066` | Azul marino institucional |
| `--secundario` | `#004A75` | Azul de acento |
| `--oscuro` | `#212121` | Texto principal |
| `--gris` | `#757575` | Subtítulos, texto secundario |
| `--grisbaj` | `#DFE9F3` | Bordes y fondos secundarios |
| `--blanco` | `#ffffff` | Fondo y tarjetas |
| `--negro` | `#000000` | Negro puro |

Usa siempre las variables; no escribas colores sueltos.

### Modo oscuro (`body.dark-mode`, glassmorphism)
- Fondos: `#001a33` y `#001224`.
- Tarjetas: `rgba(255, 255, 255, 0.05)` o `#001f3e`, borde `1px solid rgba(255, 255, 255, 0.1)`.
- Acento: `#0A84FF`.
- El botón `#btn-dark-mode` guarda la preferencia en `localStorage` con la llave `'byResa_theme'` (`'dark'` / `'light'`).
- Todo componente nuevo debe verse bien en **ambos** modos.

## 6. Flujo de trabajo

- `main` = sitio en producción. **No hagas commits directos a `main`.**
- Cada cambio en una rama: `feature/...`, `fix/...` o `content/...`.
- Antes de proponer el merge, verifica:
  - Las tres páginas cargan sin errores en consola.
  - Se ve bien en móvil (~375 px) y escritorio, en modo claro y oscuro.
  - No hay rutas rotas (`images/`, `css/`, `js/`).
  - La versión de caché se subió si cambió CSS o JS.
- Mensajes de commit en español, cortos y en imperativo: `Agrega sección de casos al portafolio`.
- Para ver el sitio localmente: `python -m http.server 8000` en la raíz y abrir `http://localhost:8000`.

## 7. Skills y plugins del proyecto

Skills propias en `.claude/skills/` (se invocan con `/nombre` o Claude las usa solo cuando aplica):

| Skill | Para qué |
|---|---|
| `/nueva-seccion` | Crear o rediseñar secciones con el sistema Bento y modo oscuro |
| `/landing-page` | Crear una landing nueva con estructura de conversión y SEO/OG |
| `/revisar-sitio` | QA antes de publicar: rutas, caché, consola, responsive, SEO, accesibilidad |
| `/optimizar-imagenes` | Renombrar, comprimir y pasar a WebP las imágenes |
| `/publicar` | Rama → commit → push → pull request (solo la invoca Raúl) |

Plugins habilitados en `.claude/settings.json` (marketplace `claude-plugins-official`):
- `frontend-design`: criterio de diseño para interfaces distintivas (siempre subordinado a este sistema de diseño).
- `playwright`: abrir el sitio en un navegador, tomar capturas y leer la consola durante `/revisar-sitio`.
