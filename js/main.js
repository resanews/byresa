/* ==========================================================================
   byResa. Todo el JavaScript del sitio. Cada bloque revisa que su elemento
   exista, así funciona igual en las tres páginas.
   ========================================================================== */

/* --- 1. Formulario de contacto (Web3Forms, AJAX) --- */
(() => {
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
})();

/* --- 2. Modo oscuro (se guarda en localStorage con la llave byResa_theme) --- */
(() => {
  const boton = document.getElementById('btn-dark-mode');
  try { if (localStorage.getItem('byResa_theme') === 'dark') document.body.classList.add('dark-mode'); } catch (e) { /* sin almacenamiento */ }
  if (boton) boton.addEventListener('click', () => {
    const oscuro = document.body.classList.toggle('dark-mode');
    try { localStorage.setItem('byResa_theme', oscuro ? 'dark' : 'light'); } catch (e) { /* sin almacenamiento */ }
  });
})();

/* --- 2b. Menú, entradas al hacer scroll, contadores y reloj --- */
(() => {
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const reducido = matchMedia('(prefers-reduced-motion: reduce)').matches;
  requestAnimationFrame(() => requestAnimationFrame(() => document.body.classList.add('cargado')));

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

  /* Relojes con hora de Guadalajara */
  const hora = () => new Intl.DateTimeFormat('es-MX', { timeZone: 'America/Mexico_City', hour: '2-digit', minute: '2-digit' }).format(new Date());
  const reloj = () => {
    const b = $('#reloj-pie');
    if (b) b.textContent = 'Guadalajara, Jalisco · ' + hora();
  };
  if ($('#reloj-pie')) { reloj(); setInterval(reloj, 15000); }
})();

/* --- 3. Media kit: pestañas de redes en el media kit (con teclado) --- */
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

/* --- 4. Secciones del sitio: órbita, hilos, mundos, telón, mazos, tendederos, contacto y visor --- */
(() => {
  /* Mensaje que viene del chat del portafolio: se escribe en el formulario de contacto */
  /* ?para=marketing o ?para=contenido preselecciona lo que busca la persona */
  const PARA = { marketing: 'Un mercadólogo', contenido: 'Contenido o UGC' };
  const busco = document.getElementById('busco');
  if (busco) {
    const para = PARA[new URLSearchParams(location.search).get('para')];
    if (para) busco.value = para;
  }

  const pf = document.querySelector('.pf');
  if (!pf) return;
  const $ = (s, c = pf) => c.querySelector(s);
  const $$ = (s, c = pf) => [...c.querySelectorAll(s)];
  const reducido = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fino = matchMedia('(hover: hover) and (pointer: fine)').matches;
  const lim = (n) => Math.min(1, Math.max(0, n));

  /* Órbita: las portadas giran alrededor de la marca, por delante y por detrás */
  const orb = $('[data-orbita]'), intro = $('.pf-intro'), piezas = orb ? $$('img', orb) : [], pausa = $('[data-pausa]');
  let ang = 0, vel = 0, pausado = reducido, visible = true, previo = 0, entrada = reducido ? 1 : 0, arrastre = null, cuadro = 0;
  if (orb) {
  const pintar = () => {
    const W = orb.clientWidth, H = orb.clientHeight, rx = Math.max(W * .46, 210), ry = H * (W < 700 ? .3 : .27);
    const k = 1 - Math.pow(1 - entrada, 3);
    piezas.forEach((p, i) => {
      const a = ang + i / piezas.length * Math.PI * 2, x = Math.sin(a), z = Math.cos(a);
      const s = (.62 + (z + 1) * .24) * (.3 + .7 * k), y = z * ry + ((i % 3) - 1) * H * .045;
      p.style.transform = `translate(-50%,-50%) translate3d(${x * rx * k}px,${y * k}px,0) rotateY(${x * -38}deg) rotate(${((i % 4) - 1.5) * 4}deg) scale(${s})`;
      p.style.zIndex = z > 0 ? 3 : 1;
      p.style.opacity = k * (z > 0 ? 1 : .6 + .4 * (z + 1));
    });
  };
  const girar = (t) => {
    const dt = Math.min(50, t - (previo || t)); previo = t;
    if (t > 900) entrada = lim(entrada + dt / 1300);
    if (!arrastre) { ang += (pausado ? 0 : dt * .00022) + vel; vel *= .94; }
    pintar();
    cuadro = visible ? requestAnimationFrame(girar) : 0;
  };
  if (reducido) { pintar(); addEventListener('resize', pintar); }
  else {
    cuadro = requestAnimationFrame(girar);
    new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible && !cuadro) { previo = 0; cuadro = requestAnimationFrame(girar); } }).observe(intro);
    intro.addEventListener('pointerdown', (e) => { if (!e.target.closest('a,button')) { arrastre = e.clientX; vel = 0; } });
    addEventListener('pointermove', (e) => { if (arrastre === null) return; const d = (e.clientX - arrastre) * .0022; ang += d; vel = d * .6; arrastre = e.clientX; }, { passive: true });
    ['pointerup', 'pointercancel'].forEach(n => addEventListener(n, () => { arrastre = null; }));
  }
  pausa.addEventListener('click', () => {
    pausado = !pausado; vel = 0;
    pausa.setAttribute('aria-pressed', pausado);
    pausa.setAttribute('aria-label', pausado ? 'Reanudar animación' : 'Pausar animación');
  });
  }

  /* Efectos ligados al scroll */
  const hilos = $$('[data-hilo]').map(svg => {
    const path = $('path', svg), largo = path.getTotalLength();
    path.style.strokeDasharray = largo;
    return { svg, path, punto: $('circle', svg), largo };
  });
  const telon = $('[data-telon]'), frase = $('[data-frase]'), rutas = $$('[data-ruta]').map(r => ({ r, pasos: $$('li', r) }));
  if (frase) frase.innerHTML = frase.textContent.trim().split(/\s+/).map(w => `<span>${w}</span>`).join(' ');
  const palabras = frase ? $$('span', frase) : [];
  const alScroll = () => {
    const vh = innerHeight;
    const avance = (el, a, b) => reducido ? 1 : lim((vh * a - el.getBoundingClientRect().top) / (vh * (a - b)));
    hilos.forEach(h => {
      const p = avance(h.svg, 1, .3) * h.largo, q = h.path.getPointAtLength(p);
      h.path.style.strokeDashoffset = h.largo - p;
      h.punto.setAttribute('cx', q.x); h.punto.setAttribute('cy', q.y);
    });
    if (telon) telon.style.setProperty('--telon', 1 - avance(telon, .7, .15) * .96);
    const n = frase && avance(frase, .8, .2) * palabras.length;
    palabras.forEach((w, i) => w.classList.toggle('on', i < n));
    rutas.forEach(({ r, pasos }) => {
      const p = avance(r, .8, .3);
      r.style.setProperty('--avance', p);
      pasos.forEach((li, i) => li.classList.toggle('on', p >= i / (pasos.length - 1) - .02));
    });
  };
  let pedido = false;
  const pedir = () => { if (!pedido) { pedido = true; requestAnimationFrame(() => { pedido = false; alScroll(); }); } };
  addEventListener('scroll', pedir, { passive: true }); addEventListener('resize', pedir); alScroll();

  const tendederos = [];
  let mundosListos = () => tendederos.forEach(f => f());
  if ($('[data-mundo]')) {
  /* Dos mundos: #marketing y #contenido. Solo se ve uno a la vez y cada uno tiene su enlace. */
  const mundos = $$('[data-mundo]'), cambio = $('[data-cambio]');
  const ver = (nombre, animar) => {
    mundos.forEach(m => {
      const era = m.hidden; m.hidden = m.dataset.mundo !== nombre;
      m.classList.toggle('entra', !!animar && era && !m.hidden);
    });
    document.querySelectorAll('.pf-cambio a, .nav__links [data-ir]').forEach(a => a.setAttribute('aria-current', a.dataset.ir === nombre));
    tendederos.forEach(f => f()); pedir();
  };
  const ir = (nombre) => {
    ver(nombre, true);
    history.pushState(null, '', '#' + nombre);
    const m = mundos.find(x => x.dataset.mundo === nombre);
    m.scrollIntoView({ behavior: 'instant' });
    const t = $('.pf-titular', m); t.tabIndex = -1; t.focus({ preventScroll: true });
  };
  document.querySelectorAll('[data-ir]').forEach(a => a.addEventListener('click', (e) => {
    if (e.ctrlKey || e.metaKey || e.shiftKey) return;
    e.preventDefault(); ir(a.dataset.ir);
  }));
  const porEnlace = () => {
    const el = location.hash.length > 1 && document.getElementById(decodeURIComponent(location.hash.slice(1)));
    if (!el) return;
    const m = el.closest('[data-mundo]');
    if (m) ver(m.dataset.mundo);
    el.scrollIntoView({ behavior: 'instant' });
  };
  addEventListener('popstate', porEnlace);
  const dentro = new Set();
  const ioCambio = new IntersectionObserver((es) => {
    es.forEach(e => e.isIntersecting ? dentro.add(e.target) : dentro.delete(e.target));
    cambio.classList.toggle('visible', dentro.size > 0);
  }, { rootMargin: '-45% 0px -45% 0px' });
  mundos.forEach(m => ioCambio.observe(m));
  mundosListos = () => { ver('marketing'); porEnlace(); };
  }

  /* Mazos: la carta de arriba pasa al fondo */
  $$('[data-mazo]').forEach(m => {
    let cartas = $$('.pf-carta', m), n = 0, ocupado = false;
    const total = cartas.length, btn = $('.pf-mazo__btn', m), num = $('span', btn);
    const ordenar = () => cartas.forEach((c, i) => { c.style.setProperty('--i', i); c.tabIndex = i ? -1 : 0; c.setAttribute('aria-hidden', i > 0); });
    ordenar();
    btn.addEventListener('click', () => {
      if (ocupado) return; ocupado = true;
      const c = cartas[0]; c.classList.add('sale');
      setTimeout(() => {
        cartas = [...cartas.slice(1), c]; ordenar(); c.classList.remove('sale');
        n = (n + 1) % total; num.textContent = `${n + 1}/${total}`; ocupado = false;
      }, reducido ? 0 : 320);
    });
  });

  /* Tendedero de servicios: cable, arrastre y balanceo */
  $$('[data-tendedero]').forEach(ten => {
  const cable = $('path', ten), col = $$('.pf-colgante', ten);
  const tender = () => {
    const y = 64, xs = col.map(c => c.offsetLeft + c.offsetWidth / 2), fin = $('.pf-tendedero__pista', ten).offsetWidth;
    const pts = [-40, ...xs, fin + 40];
    cable.setAttribute('d', pts.slice(1).reduce((d, x, i) => `${d} Q${(pts[i] + x) / 2} ${y + 46} ${x} ${y}`, `M${pts[0]} ${y - 30}`));
  };
  tendederos.push(tender); addEventListener('resize', tender);
  if (!reducido) {
    let g = 0, vg = 0, sx = ten.scrollLeft, sy = scrollY, activo = 0;
    const mecer = () => {
      const dx = ten.scrollLeft - sx, dy = scrollY - sy; sx = ten.scrollLeft; sy = scrollY;
      vg += Math.max(-1.2, Math.min(1.2, dx * .03 + dy * .008)) - g * .03; vg *= .95; g += vg;
      col.forEach((c, i) => c.style.setProperty('--giro', (Math.max(-9, Math.min(9, g)) * (i % 2 ? .8 : 1) + (i % 2 ? 1.5 : -1.5)) + 'deg'));
      activo = requestAnimationFrame(mecer);
    };
    new IntersectionObserver(([e]) => { cancelAnimationFrame(activo); if (e.isIntersecting) { sy = scrollY; vg += 1; mecer(); } }).observe(ten);
  }
  let toma = null;
  ten.addEventListener('pointerdown', (e) => { if (e.pointerType === 'mouse') { toma = { x: e.clientX, s: ten.scrollLeft }; ten.classList.add('arrastra'); } });
  addEventListener('pointermove', (e) => { if (toma) ten.scrollLeft = toma.s - (e.clientX - toma.x); }, { passive: true });
  addEventListener('pointerup', () => { toma = null; ten.classList.remove('arrastra'); });
  });

  mundosListos();

  /* Contacto: los botones del chat y los enlaces data-para preparan el formulario */
  const hilo = $('[data-chat]'), mensaje = document.getElementById('mensaje');
  if (hilo) {
    const globo = (txt, yo) => { const p = document.createElement('p'); p.className = 'pf-globo' + (yo ? ' pf-globo--yo' : ''); p.textContent = txt; hilo.append(p); };
    let previo = '';
    $$('[data-op]').forEach(b => b.addEventListener('click', () => {
      $$('.pf-globo:not(:first-child)', hilo).forEach(p => p.remove());
      globo(b.dataset.op, true); globo('Va. Ya lo puse en el formulario, agrega los detalles que quieras.');
      busco.value = b.dataset.busco;
      if (!mensaje.value.trim() || mensaje.value === previo) { previo = b.dataset.op + ' '; mensaje.value = previo; }
    }));
    $$('[data-para]').forEach(a => a.addEventListener('click', () => { busco.value = PARA[a.dataset.para]; }));
  }

  /* Visor de video */
  const modal = $('[data-modal]'), caja = modal && $('.pf-modal__caja', modal), enlace = modal && $('a', modal);
  if (modal) {
  $$('[data-video]').forEach(a => a.addEventListener('click', (e) => {
    if (e.ctrlKey || e.metaKey || e.shiftKey || !modal.showModal) return;
    e.preventDefault();
    const { video, red, titulo } = a.dataset, tiktok = red === 'TikTok';
    modal.classList.toggle('es-vertical', red !== 'YouTube');
    $('b', modal).textContent = titulo;
    enlace.href = a.href; enlace.textContent = tiktok ? 'Abrir en TikTok' : 'Abrir en YouTube';
    const f = document.createElement('iframe');
    f.src = tiktok ? `https://www.tiktok.com/player/v1/${video}?autoplay=1` : `https://www.youtube-nocookie.com/embed/${video}?autoplay=1&rel=0`;
    f.title = titulo; f.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen'; f.allowFullscreen = true;
    f.referrerPolicy = 'strict-origin-when-cross-origin';
    caja.replaceChildren(f); modal.showModal();
  }));
  $('button', modal).addEventListener('click', () => modal.close());
  modal.addEventListener('click', (e) => { if (e.target === modal) modal.close(); });
  modal.addEventListener('close', () => caja.replaceChildren());
  }

  /* Etiqueta que acompaña al cursor */
  const cursor = $('.pf-cursor');
  if (fino && cursor) {
    addEventListener('pointermove', (e) => { cursor.style.transform = `translate(${e.clientX}px,${e.clientY}px)`; }, { passive: true });
    $$('[data-video], [data-cursor]').forEach(a => {
      a.addEventListener('pointerenter', () => { cursor.firstElementChild.textContent = a.dataset.cursor || 'Ver video'; cursor.classList.add('activo'); });
      a.addEventListener('pointerleave', () => cursor.classList.remove('activo'));
    });
  }
})();

/* --- 5. Paso entre páginas: el punto cubre la pantalla y se encoge en el título --- */
(() => {
  const raiz = document.documentElement, quieto = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const ruta = (p) => p.replace(/\/$/, '/index.html');
  const centro = (el) => { const r = el.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; };
  const poner = ([x, y]) => { raiz.style.setProperty('--px', x + 'px'); raiz.style.setProperty('--py', y + 'px'); };

  /* Salida */
  document.addEventListener('click', (e) => {
    const a = e.target.closest('a[href]');
    if (!a || e.defaultPrevented || e.button || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey || a.target || a.hasAttribute('download')) return;
    if (a.origin !== location.origin || !/(\/|\.html)$/.test(a.pathname) || ruta(a.pathname) === ruta(location.pathname)) return;
    e.preventDefault();
    if (raiz.classList.contains('saliendo')) return;
    poner(centro(a));
    raiz.classList.remove('llegando', 'llego'); raiz.classList.add('saliendo');
    setTimeout(() => {
      try { sessionStorage.setItem('byResa_paso', '1'); } catch (err) { /* sin almacenamiento */ }
      location.href = a.href;
    }, quieto ? 0 : 480);
  });
  addEventListener('pageshow', (e) => { if (e.persisted) raiz.classList.remove('saliendo', 'llegando', 'llego'); });

  /* Llegada: espera las letras, acomoda la página en su sección y descubre */
  if (!raiz.classList.contains('llegando')) return;
  const espera = (ms) => new Promise(r => setTimeout(r, ms));
  Promise.race([document.fonts ? document.fonts.ready : espera(0), espera(900)]).then(() => {
    const meta = location.hash.length > 1 && document.getElementById(decodeURIComponent(location.hash.slice(1)));
    if (meta) meta.scrollIntoView({ behavior: 'instant' });
    requestAnimationFrame(() => {
      const punto = [...document.querySelectorAll('.pf-titular i')].map(centro).find(([x, y]) => x > 0 && x < innerWidth && y > 0 && y < innerHeight);
      const [x, y] = punto || [innerWidth / 2, innerHeight / 2];
      poner([x, y]);
      raiz.style.setProperty('--pr', Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y)) + 'px');
      raiz.classList.add('llego');
      setTimeout(() => raiz.classList.remove('llegando', 'llego'), quieto ? 50 : 800);
    });
  });
})();
