// Nav
const ham = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');
// El menú del celular se cierra al elegir una sección, al tocar fuera o con Escape.
function setMenu(abierto) {
  navLinks.classList.toggle('open', abierto);
  ham.setAttribute('aria-expanded', abierto ? 'true' : 'false');
  ham.setAttribute('aria-label', abierto ? 'Cerrar menú' : 'Abrir menú');
}
if (ham && navLinks) {
  ham.addEventListener('click', () => setMenu(!navLinks.classList.contains('open')));
  navLinks.querySelectorAll('a').forEach(a => a.addEventListener('click', () => setMenu(false)));
  document.addEventListener('click', e => { if (navLinks.classList.contains('open') && !e.target.closest('#navbar')) setMenu(false); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && navLinks.classList.contains('open')) { setMenu(false); ham.focus(); } });
}
// Barra superior: transparente sobre la portada, con fondo al bajar.
(function () {
  var nav = document.getElementById('navbar');
  if (!nav) return;
  function marcar() { nav.classList.toggle('scrolled', window.scrollY > 20); }
  marcar();
  window.addEventListener('scroll', marcar, { passive: true });
})();

// Testimonial tabs
function switchTab(panel, btn) {
  document.querySelectorAll('.testi-tab').forEach(t => t.classList.remove('active'));
  document.querySelectorAll('.testi-panel').forEach(p => p.classList.remove('active'));
  btn.classList.add('active');
  document.getElementById('panel-' + panel).classList.add('active');
}

// Check empty panels
function checkEmpty() {
  ['videos','imagenes','audios'].forEach(type => {
    const grid = document.getElementById(type === 'videos' ? 'video-grid' : type === 'imagenes' ? 'img-grid' : 'audio-grid');
    const empty = document.getElementById('empty-' + type);
    if (grid && empty) {
      const hasContent = grid.querySelector('.video-card, .img-card, .audio-card');
      grid.style.display = hasContent ? 'grid' : 'none';
      empty.style.display = hasContent ? 'none' : 'block';
    }
  });
}
checkEmpty();

// Video player
function playVideo(overlay) {
  const video = overlay.previousElementSibling;
  video.play();
  overlay.style.display = 'none';
  video.controls = true;
}

function seekAudio(e, bar) {
  const audio = bar.closest('.audio-card').querySelector('audio');
  if (!audio || !audio.duration) return;
  audio.currentTime = (e.offsetX / bar.offsetWidth) * audio.duration;
}
function fmt(s) {
  const m = Math.floor(s / 60), sec = Math.floor(s % 60);
  return m + ':' + (sec < 10 ? '0' : '') + sec;
}

// Modals
function openPrivacy(e) { e.preventDefault(); document.getElementById('privacyModal').classList.add('active'); }
function openTerms(e)   { e.preventDefault(); document.getElementById('termsModal').classList.add('active'); }
function closeModal(id) { document.getElementById(id).classList.remove('active'); }
document.querySelectorAll('.modal-overlay').forEach(el => el.addEventListener('click', e => { if (e.target === el) el.classList.remove('active'); }));
document.addEventListener('keydown', e => { if (e.key === 'Escape') document.querySelectorAll('.modal-overlay.active').forEach(m => m.classList.remove('active')); });

// Form


// Aparición al hacer scroll. La clase .js se pone aquí: sin JS nada queda oculto.
// Respaldo por tiempo: si el observador no dispara, todo se muestra igual.
(function () {
  var els = document.querySelectorAll('.rv');
  if (!els.length) return;
  document.documentElement.classList.add('js');
  document.querySelectorAll('.rv.stagger').forEach(function (g) {
    Array.prototype.forEach.call(g.children, function (c, i) { c.style.setProperty('--i', Math.min(i, 6)); });
  });
  function mostrar(el) { el.classList.add('in'); }
  if (!('IntersectionObserver' in window)) { els.forEach(mostrar); return; }
  var disparo = false;
  var io = new IntersectionObserver(function (es) {
    disparo = true;
    es.forEach(function (e) { if (e.isIntersecting) { mostrar(e.target); io.unobserve(e.target); } });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
  els.forEach(function (el) { io.observe(el); });
  setTimeout(function () { if (!disparo) els.forEach(mostrar); }, 4000);
})();

// Video del hero: solo se descarga en pantallas grandes y sin movimiento reducido.
// Con display:none el navegador igual lo pediria, asi que la fuente se asigna por JS.
// Se escucha el cambio de media query porque al cargar en segundo plano el ancho
// puede reportarse como 0 y entonces nunca se activaria.
(function () {
  var v = document.querySelector('.hero-video');
  if (!v) return;
  var grande = window.matchMedia('(min-width: 769px)');
  var quieto = window.matchMedia('(prefers-reduced-motion: reduce)');
  function aplicar() {
    if (!grande.matches || quieto.matches) return;
    if (!v.src) v.src = v.dataset.src;
    // Se reintenta en cada disparo: el primer play() puede fallar si la pestana esta oculta.
    if (v.paused) v.play().catch(function () { /* si el navegador lo bloquea, queda el poster */ });
  }
  aplicar();
  grande.addEventListener('change', aplicar);
  window.addEventListener('resize', aplicar);
  window.addEventListener('load', aplicar);
})();

// ── Medición de conversiones ──
// Antes solo se registraba PageView y el agendamiento de Calendly: los enlaces a
// WhatsApp, que son el CTA principal, no disparaban nada. Sin esto no se puede
// optimizar campañas por la acción que la gente realmente hace.
(function () {
  function evento(nombre, datos) {
    if (window.fbq) fbq('track', nombre, datos || {});
    if (window.gtag) gtag('event', nombre, datos || {});
  }

  // Calendly: agendar una reunión es la conversión más valiosa del sitio.
  // Vive aquí dentro, y no en el nivel superior, porque necesita evento():
  // antes llamaba a fbq directo y el agendamiento existía en Meta pero no
  // en GA4. Validar el origen es obligatorio: sin esto cualquier iframe
  // podría disparar conversiones falsas.
  window.addEventListener('message', function (e) {
    if (e.origin !== 'https://calendly.com') return;
    if (e.data && e.data.event === 'calendly.event_scheduled') {
      evento('Schedule');
      evento('Lead');
    }
  });

  // Un solo listener delegado para todos los enlaces a WhatsApp de la página.
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href*="wa.me"]');
    if (!a) return;
    var tarjeta = a.closest('.plan-card, .lp-card, .suelto-card, .agente-ia-card');
    var nombre = tarjeta && tarjeta.querySelector('.plan-name, .lp-name, .suelto-name, .ai-name');
    evento('Contact', {
      content_name: nombre ? nombre.textContent.trim() : 'General',
      content_category: document.body.dataset.pagina || location.pathname
    });
  }, true);

  // Botones que abren Calendly en otra pestaña (barra del celular, botón del
  // contacto): ahí la reserva no avisa a esta página, así que al menos se
  // mide la intención. La reserva hecha en el calendario incrustado sí
  // dispara Schedule más arriba.
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href*="calendly.com"]');
    if (!a) return;
    var origen = a.closest('.cta-movil') ? 'barra_movil' : a.classList.contains('calendly-movil') ? 'contacto_movil' : 'otro';
    if (window.gtag) gtag('event', 'agendar_click', { origen: origen });
    if (window.fbq) fbq('trackCustom', 'AgendarClick', { origen: origen });
  }, true);

  // Quien llega a comparar planes es intención alta: habilita el público de
  // "miró planes y no agendó".
  if (/\/planes\/?$/.test(location.pathname)) {
    evento('ViewContent', { content_category: 'Planes' });
  }

  // Reproducir una pieza del portafolio es señal de interés real, no una visita suelta.
  document.addEventListener('play', function (e) {
    if (e.target.tagName !== 'VIDEO') return;
    if (e.target.dataset.medido) return;
    e.target.dataset.medido = '1';
    var tarjeta = e.target.closest('.video-card');
    var cliente = tarjeta && tarjeta.querySelector('.reel-client, .client-name');
    evento('ViewContent', {
      content_type: 'portafolio',
      content_name: cliente ? cliente.textContent.trim() : 'video'
    });
  }, true);
})();

// ── Pósters diferidos ──
// El atributo poster no admite carga diferida nativa: los del portafolio (540KB)
// se descargaban en la carga inicial aunque estén bajo la primera pantalla.
// No se confía solo en IntersectionObserver: si por alguna razón no dispara, los
// pósters no cargarían nunca. Por eso hay respaldo por scroll y por load.
(function () {
  var vids = [].slice.call(document.querySelectorAll('video[data-poster]'));
  if (!vids.length) return;

  function poner(v) {
    if (v.poster || !v.dataset.poster) return;
    v.poster = v.dataset.poster;
  }
  function revisarCercanos() {
    var alto = window.innerHeight || 800;
    vids = vids.filter(function (v) {
      var r = v.getBoundingClientRect();
      if (r.top < alto + 400 && r.bottom > -400) { poner(v); return false; }
      return true;
    });
    if (!vids.length) window.removeEventListener('scroll', alScroll);
  }
  // Limitador por tiempo en vez de requestAnimationFrame: rAF no corre si la
  // pestaña no está pintando, y entonces los pósters no cargarían nunca.
  var ultimo = 0;
  function alScroll() {
    var ahora = Date.now();
    if (ahora - ultimo < 120) return;
    ultimo = ahora;
    revisarCercanos();
  }

  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (e.isIntersecting) { poner(e.target); io.unobserve(e.target); }
      });
    }, { rootMargin: '400px' });
    vids.forEach(function (v) { io.observe(v); });
  }

  window.addEventListener('scroll', alScroll, { passive: true });
  window.addEventListener('resize', alScroll, { passive: true });
  window.addEventListener('load', revisarCercanos);
  revisarCercanos();
})();

// ── Resultado del formulario de diagnóstico ──
// El estado viene del servidor en la URL (?diag=ok|error|invalido). El
// navegador NO decide si se envió: el formulario anterior de este sitio
// mostraba "Mensaje enviado" sin haber enviado nada, y no se repite.
(function () {
  var aviso = document.getElementById('diagAviso');
  if (!aviso) return;
  var estado = new URLSearchParams(location.search).get('diag');
  if (!estado) return;

  var wa = 'https://wa.me/56956747949?text=Hola%20Manyobra%2C%20quiero%20el%20diagn%C3%B3stico';
  var textos = {
    ok:       ['ok',    'Listo. Te llegan los números por correo en las próximas horas, escritos a mano.'],
    invalido: ['error', 'Revisa el correo y la zona: faltó alguno de los dos.'],
    error:    ['error', 'No pudimos enviarlo. Escríbenos por <a href="' + wa + '" target="_blank" rel="noopener">WhatsApp</a> y lo resolvemos al tiro.']
  };
  var t = textos[estado];
  if (!t) return;
  aviso.className = 'diag-aviso ' + t[0];
  aviso.innerHTML = t[1];
  aviso.hidden = false;
  if (estado === 'ok' && window.fbq) fbq('track', 'Lead', { content_name: 'Diagnostico escrito' });
  if (estado === 'ok' && window.gtag) gtag('event', 'Lead', { content_name: 'Diagnostico escrito' });
  aviso.scrollIntoView({ block: 'center' });
  history.replaceState(null, '', location.pathname + location.hash);
})();
