/* ==========================================================================
   CONFIGURACIÓN Y EVENTOS PRINCIPALES DE JAVASCRIPT
   ========================================================================== */
document.addEventListener('DOMContentLoaded', () => {

    /* --- 1. PANTALLA DE CARGA (PRELOADER) --- */
    const preloader = document.getElementById('pantalla-carga');
    if (preloader) {
        setTimeout(() => {
            preloader.classList.add('oculto');
        }, 2000); 
    }

    /* --- 2. CONTROL DE ENVÍO DE FORMULARIO CON WEB3FORMS (AJAX) --- */
    const formContacto = document.getElementById('form-contacto');
    const mensajeRespuesta = document.getElementById('mensaje-respuesta');
    const btnEnviar = document.getElementById('btn-enviar');

    if (formContacto) {
        formContacto.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Estado visual de carga en el botón
            const textoOriginal = btnEnviar.value;
            btnEnviar.value = 'Enviando...';
            btnEnviar.disabled = true;

            const formData = new FormData(formContacto);
            const object = Object.fromEntries(formData);
            const json = JSON.stringify(object);

            fetch('https://api.web3forms.com/submit', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Accept': 'application/json'
                },
                body: json
            })
            .then(async (response) => {
                const res = await response.json();
                if (response.status === 200) {
                    mensajeRespuesta.style.display = "block";
                    mensajeRespuesta.style.color = "#27c93f"; // Verde Apple
                    mensajeRespuesta.innerHTML = "¡Gracias! Tu mensaje se ha enviado con éxito.";
                    formContacto.reset();
                } else {
                    mensajeRespuesta.style.display = "block";
                    mensajeRespuesta.style.color = "#ff5f56"; // Rojo
                    mensajeRespuesta.innerHTML = res.message || "Hubo un error al enviar. Inténtalo de nuevo.";
                }
            })
            .catch(() => {
                mensajeRespuesta.style.display = "block";
                mensajeRespuesta.style.color = "#ff5f56";
                mensajeRespuesta.innerHTML = "Error de conexión. Por favor verifica tu red.";
            })
            .finally(() => {
                // Restaurar botón y ocultar mensaje a los 5 segundos
                btnEnviar.value = textoOriginal;
                btnEnviar.disabled = false;
                setTimeout(() => {
                    if (mensajeRespuesta) {
                        mensajeRespuesta.style.display = "none";
                    }
                }, 5000);
            });
        });
    }

    /* --- 3. EFECTO TYPEWRITER (TYPING TEXT) EN EL HERO --- */
    const elementoTexto = document.getElementById('texto-tipeado');
    if (elementoTexto) {
        const frases = [
            "marketer & content creator",
            "audiovisual producer",
            "digital strategist"
        ];

        let indiceFrase = 0;
        let indiceCaracter = 0;
        let estaBorrando = false;
        const velocidadEscribir = 90;  // Velocidad por letra (ms)
        const velocidadBorrar = 40;     // Velocidad al borrar
        const pausaEspera = 2000;        // Tiempo que se queda la frase escrita (ms)

        function tipear() {
            const fraseActual = frases[indiceFrase];

            if (estaBorrando) {
                elementoTexto.textContent = fraseActual.substring(0, indiceCaracter - 1);
                indiceCaracter--;
            } else {
                elementoTexto.textContent = fraseActual.substring(0, indiceCaracter + 1);
                indiceCaracter++;
            }

            let tiempoDelay = estaBorrando ? velocidadBorrar : velocidadEscribir;

            if (!estaBorrando && indiceCaracter === fraseActual.length) {
                tiempoDelay = pausaEspera; 
                estaBorrando = true;
            } else if (estaBorrando && indiceCaracter === 0) {
                estaBorrando = false;
                indiceFrase = (indiceFrase + 1) % frases.length; 
                tiempoDelay = 400; 
            }

            setTimeout(tipear, tiempoDelay);
        }

        tipear();
    }

    /* ==========================================================================
   4. LÓGICA DE MODO OSCURO (DARK MODE) GLOBAL
   ========================================================================== */
function inicializarModoOscuro() {
    const btnDarkMode = document.getElementById('btn-dark-mode');
    
    // Buscamos los íconos tanto por ID como por clase para evitar discrepancias
    const sol = document.getElementById('svg-sol') || document.querySelector('.icono-sol');
    const luna = document.getElementById('svg-luna') || document.querySelector('.icono-luna');

    function actualizarIconos(esOscuro) {
        if (sol) sol.style.display = esOscuro ? 'block' : 'none';
        if (luna) luna.style.display = esOscuro ? 'none' : 'block';
    }

    // 1. Restaurar preferencia guardada en localStorage
    if (localStorage.getItem('byResa_theme') === 'dark') {
        document.body.classList.add('dark-mode');
        actualizarIconos(true);
    } else {
        actualizarIconos(false);
    }

    // 2. Escuchar el clic en el botón flotante
    if (btnDarkMode) {
        btnDarkMode.addEventListener('click', (e) => {
            e.preventDefault();
            const esOscuro = document.body.classList.toggle('dark-mode');
            localStorage.setItem('byResa_theme', esOscuro ? 'dark' : 'light');
            actualizarIconos(esOscuro);
        });
    }
}

// Asegurar ejecución una vez que el DOM esté completamente cargado
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', inicializarModoOscuro);
} else {
    inicializarModoOscuro();
}
});

/* ==========================================================================
   5. V2 — DISEÑO OFICIAL: animaciones, escritorio byResa. OS y menú flotante
   Cada bloque revisa que su elemento exista, así funciona en las tres páginas.
   ========================================================================== */
(() => {
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const reducido = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fino = matchMedia('(hover: hover) and (pointer: fine)').matches;

  /* El modo oscuro lo controla inicializarModoOscuro() (botón #btn-dark-mode). */

  /* Preloader */
  const pre = $('.preloader'), conteo = $('.preloader__conteo');
  if (pre) {
  const dur = reducido ? 0 : 1400, t0 = performance.now();
  const tick = (t) => {
    const p = Math.min(1, (t - t0) / (dur || 1));
    conteo.textContent = String(Math.round(p * 100)).padStart(3, '0');
    if (p < 1) requestAnimationFrame(tick);
    else { pre.classList.add('listo'); document.body.classList.add('cargado'); setTimeout(() => pre.remove(), 1200); }
  };
  requestAnimationFrame(tick);
  } else {
    /* Páginas sin pantalla de carga: activa la entrada del titular */
    requestAnimationFrame(() => requestAnimationFrame(() => document.body.classList.add('cargado')));
  }

  /* Nav: se esconde al bajar, aparece al subir */
  let ultimo = 0;
  addEventListener('scroll', () => {
    const y = scrollY;
    const nav = $('.v2 .nav'); if (nav) nav.classList.toggle('oculta', y > ultimo && y > 300);
    ultimo = y;
  }, { passive: true });

  /* Revelado al hacer scroll */
  const io = new IntersectionObserver((es) => es.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('visible'); io.unobserve(e.target); }
  }), { threshold: .15, rootMargin: '0px 0px -40px 0px' });
  $$('.revelar').forEach(el => io.observe(el));

  /* Contadores */
  const ioNum = new IntersectionObserver((es) => es.forEach(e => {
    if (!e.isIntersecting) return;
    const el = e.target, fin = parseFloat(el.dataset.contar), dec = +(el.dataset.decimales || 0);
    const fmt = (n) => n.toLocaleString('es-MX', { minimumFractionDigits: dec, maximumFractionDigits: dec });
    if (reducido) { el.textContent = fmt(fin); return ioNum.unobserve(el); }
    const t1 = performance.now();
    const paso = (t) => { const p = Math.min(1, (t - t1) / 1800), k = 1 - Math.pow(1 - p, 4);
      el.textContent = fmt(fin * k); if (p < 1) requestAnimationFrame(paso); };
    requestAnimationFrame(paso); ioNum.unobserve(el);
  }), { threshold: .6 });
  $$('[data-contar]').forEach(el => ioNum.observe(el));

  /* Hero: inclinación 3D y chips con parallax */
  const escena = $('#escena'), pila = $('#pila'), chips = $$('.chip');
  if (escena && fino && !reducido) {
    escena.closest('.hero').addEventListener('pointermove', (e) => {
      const r = escena.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
      pila.style.setProperty('--ry', (x * 22 - 6) + 'deg');
      pila.style.setProperty('--rx', (-y * 16 + 6) + 'deg');
      chips.forEach(c => { const d = +c.dataset.profundidad;
        c.style.setProperty('--mx', (x * d) + 'px'); c.style.setProperty('--my', (y * d) + 'px'); });
    });
  }

  /* Manifiesto: palabra por palabra según scroll */
  const frase = $('#frase');
  if (frase) {
  frase.innerHTML = frase.textContent.trim().split(/\s+/).map(w => `<span class="palabra">${w}</span>`).join(' ');
  const palabras = $$('.palabra', frase), retrato = $('#retrato-img');
  const alScroll = () => {
    const r = frase.getBoundingClientRect(), vh = innerHeight;
    const p = Math.min(1, Math.max(0, (vh * .85 - r.top) / (vh * .55)));
    const n = Math.round(p * palabras.length);
    palabras.forEach((w, i) => w.classList.toggle('on', i < n));
    const rr = retrato.getBoundingClientRect();
    retrato.style.setProperty('--parallax', ((rr.top / vh) * -40) + 'px');
  };
  if (!reducido) { addEventListener('scroll', alScroll, { passive: true }); alScroll(); }
  }

  /* Servicios: brillo que sigue al cursor */
  $$('.servicio').forEach(s => s.addEventListener('pointermove', (e) => {
    const r = s.getBoundingClientRect();
    s.style.setProperty('--x', (e.clientX - r.left) + 'px'); s.style.setProperty('--y', (e.clientY - r.top) + 'px');
  }));

  /* Cursor "Ver" sobre proyectos */
  const cur = $('#cursor-ver');
  if (fino && cur) {
    addEventListener('pointermove', (e) => { cur.style.left = e.clientX + 'px'; cur.style.top = e.clientY + 'px'; }, { passive: true });
    $$('.proyecto').forEach(p => {
      p.addEventListener('pointerenter', () => cur.classList.add('activo'));
      p.addEventListener('pointerleave', () => cur.classList.remove('activo'));
    });
  }

  /* ---------- byResa. OS ---------- */
  const pantalla = $('#pantalla');
  if (pantalla) {
  let z = 10;
  const appActiva = $('#app-activa');
  const enfocar = (v) => { v.style.zIndex = ++z; appActiva.textContent = v.getAttribute('aria-label'); };
  const abrir = (id) => {
    const v = $('#' + id); if (!v) return;
    if (!v.classList.contains('abierta')) {
      const abiertas = $$('.ventana.abierta', pantalla).length;
      const pos = [[36, 44], [62, 50], [48, 56]][abiertas % 3];
      if (!v.dataset.movida && innerWidth > 640) { v.style.left = pos[0] + '%'; v.style.top = pos[1] + '%'; }
      v.classList.add('abierta');
      $(`[data-app="${id}"]`).classList.add('abierta');
      if (id === 'v-terminal') correrTerminal();
    }
    enfocar(v);
    const btn = $('[data-cerrar]', v); btn && btn.focus({ preventScroll: true });
  };
  const cerrar = (v) => {
    v.classList.remove('abierta');
    const b = $(`[data-app="${v.id}"]`); b.classList.remove('abierta'); b.focus({ preventScroll: true });
    appActiva.textContent = 'Escritorio';
  };
  $$('.dock__app').forEach(b => b.addEventListener('click', () => abrir(b.dataset.app)));
  $$('.ventana').forEach(v => {
    v.addEventListener('pointerdown', () => enfocar(v));
    $('[data-cerrar]', v).addEventListener('click', (e) => { e.stopPropagation(); cerrar(v); });
    const barra = $('.ventana__barra', v);
    barra.addEventListener('pointerdown', (e) => {
      if (e.target.closest('button') || innerWidth <= 640) return;
      const r = pantalla.getBoundingClientRect(), vr = v.getBoundingClientRect();
      const dx = e.clientX - (vr.left + vr.width / 2), dy = e.clientY - (vr.top + vr.height / 2);
      barra.setPointerCapture(e.pointerId);
      const mover = (ev) => {
        const cx = Math.min(r.width - 60, Math.max(60, ev.clientX - r.left - dx));
        const cy = Math.min(r.height - 40, Math.max(vr.height / 2 + 32, ev.clientY - r.top - dy));
        v.style.left = cx + 'px'; v.style.top = cy + 'px'; v.style.transition = 'opacity .3s'; v.dataset.movida = 1;
      };
      const soltar = () => { barra.removeEventListener('pointermove', mover); v.style.transition = ''; };
      barra.addEventListener('pointermove', mover);
      barra.addEventListener('pointerup', soltar, { once: true });
    });
  });
  addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    const abiertas = $$('.ventana.abierta', pantalla).sort((a, b) => (+b.style.zIndex) - (+a.style.zIndex));
    if (abiertas[0]) cerrar(abiertas[0]);
  });
  $('[data-ir-contacto]').addEventListener('click', () => setTimeout(() => $('#nombre')?.focus({ preventScroll: true }), 700));

  /* Notas */
  const notas = [
    ['bienvenido', ['Hola, soy Raúl Salgado, estudiante de Marketing en la Universidad de Guadalajara.', 'Mi enfoque fusiona la estrategia logística, administrativa y comercial con una profunda pasión por la mercadotecnia creativa, la creación de contenido y la producción audiovisual.']],
    ['mi enfoque', ['Me especializo en diagnósticos estratégicos para marcas y comercios.', 'Evalúo desde la reputación digital hasta la experiencia real en el punto de venta, para que lo que una empresa comunica en redes esté alineado con lo que sus clientes viven día a día.']],
    ['cómo trabajo', ['1. Diagnóstico: identifico áreas de oportunidad en tus procesos comerciales y digitales.', '2. Planeación: planes tácticos mensuales con objetivos medibles.', '3. Contenido: foto, video y campañas creativas para conectar con tu audiencia.', 'Objetivo: atraer clientes de forma constante.']],
  ];
  const pintarNota = (i) => {
    $('#nota-texto').innerHTML = `<h4>${notas[i][0]}</h4>` + notas[i][1].map(p => `<p>${p}</p>`).join('');
    $$('.notas__lista button').forEach((b, j) => { b.classList.toggle('activa', i === j); b.setAttribute('aria-selected', i === j); });
  };
  $$('.notas__lista button').forEach(b => b.addEventListener('click', () => pintarNota(+b.dataset.nota)));
  pintarNota(0);

  /* Media kit (datos del media kit actual) */
  const redes = [
    { n: 'TikTok', u: '@rauledsalgado', url: 'https://www.tiktok.com/@rauledsalgado', s: [['FOLLOWERS', '133'], ['TOTAL VIEWS', '2.6K'], ['LIKES', '125'], ['COMMENTS', '4']] },
    { n: 'X', u: '@RESAMOKAS', url: 'https://x.com/RESAMOKAS', s: [['FOLLOWERS', '436'], ['TOTAL TWEETS', '5.6K']] },
    { n: 'Instagram', u: '@rauledsalgado', url: 'https://www.instagram.com/rauledsalgado/', s: [['FOLLOWERS', '364'], ['PROFILE VISITS', '642'], ['REELS REACH', '4.3K'], ['STORIES REACH', '8K']] },
    { n: 'YouTube', u: '@RESAMOKAS / @byresa', url: 'https://www.youtube.com/@RESAMOKAS', s: [['SUBSCRIBERS', '966'], ['TOTAL VIEWS', '59.5K']] },
    { n: 'Twitch', u: '@resamokas', url: 'https://www.twitch.tv/resamokas', s: [['FOLLOWERS', '1,764'], ['WATCH TIME (MIN)', '739.4K'], ['UNIQUE VIEWERS', '13.5K'], ['AVG VIEWERS', '6.9']] },
  ];
  const tabs = $('#mk-tabs'), panel = $('#mk-panel');
  const pintarRed = (i) => {
    const r = redes[i];
    panel.innerHTML = `<div class="mk__red"><h4>${r.n} <small style="opacity:.6;font-size:1.3rem">${r.u}</small></h4><a href="${r.url}" target="_blank" rel="noopener noreferrer">Abrir perfil</a></div>
      <div class="mk__grid">${r.s.map(([k, v]) => `<div class="mk__stat"><small>${k}</small><b>${v}</b></div>`).join('')}</div>`;
    $$('button', tabs).forEach((b, j) => b.classList.toggle('activa', i === j));
  };
  tabs.innerHTML = redes.map((r, i) => `<button type="button" data-i="${i}">${r.n}</button>`).join('');
  $$('button', tabs).forEach(b => b.addEventListener('click', () => pintarRed(+b.dataset.i)));
  pintarRed(0);

  /* Terminal de diagnóstico */
  let corriendo = false;
  const lineas = [
    ['azul', '$ byresa diagnostico --marca tu-negocio'],
    ['', '🔍 DIAGNÓSTICO: ejecutando control...', 'ok', ' OK'],
    ['', '🏪 Punto de venta vs. redes: analizando alineación...', 'ok', ' OK'],
    ['', '📈 PLANEACIÓN: estrategia mensual...', 'curso', ' EN CURSO'],
    ['', '📸 CONTENIDO: producción audiovisual...', 'ok', ' OPTIMIZADA'],
    ['azul', '→ Siguiente paso: agenda una plática.'],
  ];
  const term = $('#terminal');
  function correrTerminal() {
    if (corriendo) return; corriendo = true; term.innerHTML = '';
    let i = 0;
    const sig = () => {
      if (i >= lineas.length) { term.insertAdjacentHTML('beforeend', '<div>$ <span class="cursor"></span></div>'); corriendo = false; return; }
      const [cls, txt, cls2, fin] = lineas[i++];
      const d = document.createElement('div'); if (cls) d.className = cls; term.appendChild(d);
      let k = 0;
      const escribir = () => {
        d.textContent = txt.slice(0, ++k);
        if (k < txt.length) setTimeout(escribir, reducido ? 0 : 14);
        else { if (fin) d.insertAdjacentHTML('beforeend', `<span class="${cls2}">${fin}</span>`); setTimeout(sig, reducido ? 0 : 320); }
      };
      escribir();
    };
    sig();
  }

  }

  /* Relojes con hora de Guadalajara */
  const hora = () => new Intl.DateTimeFormat('es-MX', { timeZone: 'America/Mexico_City', hour: '2-digit', minute: '2-digit' }).format(new Date());
  const reloj = () => {
    const a = $('#reloj'), b = $('#reloj-pie');
    if (a) a.textContent = 'GDL ' + hora();
    if (b) b.textContent = 'Guadalajara, Jalisco · ' + hora();
  };
  if ($('#reloj') || $('#reloj-pie')) { reloj(); setInterval(reloj, 15000); }

})();

/* --- 5b. V2: pestañas de redes en el media kit (con teclado) --- */
(() => {
  const lista = document.querySelector('.mk2-tabs');
  if (!lista) return;
  const tabs = [...lista.querySelectorAll('[role="tab"]')];
  /* Perfil en vivo: el iframe se crea solo al abrir la pestaña */
  const cargarVivo = (panel) => {
    const caja = panel.querySelector('[data-embed]');
    if (!caja || caja.querySelector('iframe')) return;
    let src = caja.dataset.embed;
    if (src.includes('twitch.tv')) src += '&parent=' + location.hostname;
    const f = document.createElement('iframe');
    f.src = src; f.title = caja.dataset.titulo; f.loading = 'lazy';
    f.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
    f.addEventListener('load', () => caja.querySelector('.mk2-vivo__carga')?.remove());
    caja.appendChild(f);
  };
  const primero = lista.closest('.mk2-redes')?.querySelector('.mk2-panel:not([hidden])');
  if (primero) {
    const io = new IntersectionObserver((ents) => { if (ents[0].isIntersecting) { cargarVivo(primero); io.disconnect(); } }, { rootMargin: '300px' });
    io.observe(primero);
  }
  const activar = (tab, enfocar) => {
    tabs.forEach(t => {
      const sel = t === tab;
      t.classList.toggle('activa', sel);
      t.setAttribute('aria-selected', sel);
      t.tabIndex = sel ? 0 : -1;
      const panel = document.getElementById(t.getAttribute('aria-controls'));
      if (panel) { panel.hidden = !sel; if (sel) cargarVivo(panel); }
    });
    if (enfocar) tab.focus();
  };
  tabs.forEach((t, i) => {
    t.addEventListener('click', () => activar(t));
    t.addEventListener('keydown', (e) => {
      const mov = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
      if (mov) { e.preventDefault(); activar(tabs[(i + mov + tabs.length) % tabs.length], true); }
      if (e.key === 'Home') { e.preventDefault(); activar(tabs[0], true); }
      if (e.key === 'End') { e.preventDefault(); activar(tabs[tabs.length - 1], true); }
    });
  });
})();

/* --- 5c. V2: índice del portafolio con imagen que sigue al cursor --- */
(() => {
  const vista = document.querySelector('.pf-vista');
  if (!vista || !matchMedia('(hover: hover) and (pointer: fine)').matches) return;
  const img = vista.querySelector('img');
  let x = 0, y = 0, vx = 0, vy = 0, anim = null;
  const mover = () => {
    vx += (x - vx) * 0.16; vy += (y - vy) * 0.16;
    vista.style.left = vx + 'px'; vista.style.top = vy + 'px';
    anim = requestAnimationFrame(mover);
  };
  document.querySelectorAll('.pf-fila').forEach((fila) => {
    fila.addEventListener('pointerenter', (e) => {
      const src = fila.dataset.img;
      vista.classList.toggle('sin-img', !src);
      if (src) img.src = src;
      if (!vista.classList.contains('activa')) { vx = x = e.clientX; vy = y = e.clientY; }
      vista.classList.add('activa');
      if (!anim) anim = requestAnimationFrame(mover);
    });
    fila.addEventListener('pointerleave', () => vista.classList.remove('activa'));
  });
  addEventListener('pointermove', (e) => { x = e.clientX; y = e.clientY; }, { passive: true });
  document.querySelector('.pf-indice')?.addEventListener('pointerleave', () => { cancelAnimationFrame(anim); anim = null; });
})();
