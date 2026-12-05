<?php get_header(); ?>

<!-- Símbolos reutilizables -->
<svg width="0" height="0" style="position:absolute" aria-hidden="true">
  <symbol id="onda" viewBox="0 0 100 70"><path d="M8 54C8 54 18 16 32 16S48 54 62 54 78 16 92 16" fill="none" stroke="currentColor" stroke-width="11" stroke-linecap="round" stroke-linejoin="round" pathLength="1"/></symbol>
  <symbol id="flecha" viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></symbol>
</svg>

<!-- NAV -->
<nav id="navbar" aria-label="Navegación principal">
  <div class="wrap nav-wrap">
    <a href="<?php echo esc_url(home_url('/')); ?>" class="nav-logo" aria-label="Manyobra – Inicio">
      <img class="nav-logo-simbolo" src="<?php echo esc_url(home_url('/assets/marca/manyobra-onda-simbolo.jpg')); ?>" alt="" width="524" height="176" />
      <img class="nav-logo-texto" src="<?php echo esc_url(home_url('/assets/marca/manyobra-onda-texto.jpg')); ?>" alt="Manyobra" width="684" height="70" />
    </a>
    <ul class="nav-links" id="navLinks">
      <li><a href="#portafolio">Portafolio</a></li>
      <li><a href="#servicios">Cómo funciona</a></li>
      <li><a href="#faq">Preguntas</a></li>
    </ul>
    <a href="#contacto" class="btn btn-main nav-cta">Agendar diagnóstico</a>
    <button type="button" class="hamburger" id="hamburger" aria-label="Abrir menú" aria-expanded="false" aria-controls="navLinks"><span></span><span></span><span></span></button>
  </div>
</nav>

<!-- HERO -->
<header class="hero">
  <div class="hero-media" aria-hidden="true">
    <video class="hero-video" data-src="/assets/hero.mp4" poster="/assets/hero.jpg" muted loop playsinline preload="none"></video>
  </div>
  <div class="hero-sweep" aria-hidden="true"></div>
  <div class="wrap hero-inner">
    <div class="para">Marketing para empresas de construcción · <b>Chile</b></div>
    <p class="label hero-label">Método Maestro · Mes a mes, sin permanencia</p>
    <h1>Tu obra llena<br/>tu <span class="oro">agenda</span>.</h1>
    <p class="lead">Convertimos el registro de tus obras en campañas que llegan a quien puede contratarte. A tu WhatsApp llega gente con un proyecto real, no curiosos.</p>
    <div class="hero-cta">
      <a href="#contacto" class="btn btn-main">Agenda tu diagnóstico gratis <svg aria-hidden="true"><use href="#flecha"/></svg></a>
      <a href="#servicios" class="btn btn-line">Ver cómo funciona</a>
    </div>
  </div>
  <div class="wrap">
    <div class="datos-clave">
      <div><b>Tu obra</b><span>es el contenido: la convertimos en campaña</span></div>
      <div><b>Meta y Google</b><span>anuncios donde busca quien te contrata</span></div>
      <div><b>Mes a mes</b><span>sin contrato de permanencia</span></div>
      <div class="dato-selder"><b><img src="/selder/logo-selder.png" alt="Selder" width="540" height="120" /></b><span>tu app con todo a la vista</span></div>
    </div>
  </div>
  <span class="scroll-cue" aria-hidden="true"></span>
</header>

<!-- CLIENTES -->
<section class="clientes-strip" aria-label="Clientes">
  <div class="wrap">
    <p class="label">Empresas que ya trabajan con nosotros</p>
    <ul class="clientes-lista rv stagger">
      <li><img src="/assets/marcas/s-sudamericana.webp" alt="S Sudamericana" loading="lazy"></li>
      <li><img src="/assets/marcas/pavimentos-myc.png" alt="Pavimentos M&amp;C" loading="lazy"></li>
      <li><img src="/assets/marcas/piscinas-hormigon.jpg" alt="Piscinas Hormigón" loading="lazy"></li>
      <li><img src="/assets/marcas/aridos-lomas-blancas.png" alt="Áridos Lomas Blancas" loading="lazy"></li>
      <li><img src="/assets/marcas/landspace.png" alt="Landspace" loading="lazy"></li>
      <li><img src="/assets/marcas/pedro-campos.png" alt="Pedro Campos Obras Menores" loading="lazy"></li>
    </ul>
  </div>
</section>

<!-- 01 EL PROBLEMA -->
<section class="sec" aria-labelledby="dolor-titulo">
  <div class="wrap">
    <div class="head rv">
      <div class="eyebrow"><svg viewBox="0 0 100 70" aria-hidden="true"><use href="#onda"/></svg>01 · El problema</div>
      <h2 id="dolor-titulo">El boca a boca trae clientes. <span class="dim">Pero no cuando tú lo necesitas.</span></h2>
      <p class="lead">La mayoría de las empresas de construcción viven de referidos y licitaciones. Funciona, hasta que se acaba.</p>
    </div>
    <ol class="dolores rv stagger">
      <li><span class="n">01</span><h3>Meses buenos y meses muertos</h3><p>Si el trabajo llega solo por recomendación, no controlas cuándo llega ni cuánto.</p></li>
      <li><span class="n">02</span><h3>Obras que nadie vio</h3><p>Terminas proyectos de calidad y no queda registro que puedas mostrarle al próximo cliente.</p></li>
      <li><span class="n">03</span><h3>Compites solo por precio</h3><p>Sin nada que te diferencie, la conversación siempre termina en cuánto cobras.</p></li>
      <li><span class="n">04</span><h3>No sabes de dónde vienen</h3><p>Sin medir, no distingues qué te trajo la obra grande del año y qué fue suerte.</p></li>
    </ol>
  </div>
</section>

<!-- 02 PORTAFOLIO -->
<section class="sec reel-sec" id="portafolio" aria-labelledby="portafolio-titulo">
  <div class="wrap">
    <div class="head rv">
      <div class="eyebrow"><svg viewBox="0 0 100 70" aria-hidden="true"><use href="#onda"/></svg>02 · Portafolio</div>
      <h2 id="portafolio-titulo">Contenido que ya produjimos.</h2>
      <p class="lead">Cada cliente nos mandó el registro de su obra. Esto es lo que le devolvimos: piezas listas para campaña.</p>
    </div>
    <p class="desliza-hint" aria-hidden="true">Desliza para ver más →</p>
    <div class="reel-grid rv stagger">
      <div class="video-card">
        <div class="video-wrap">
          <video src="/testimonios/reels/jn-piscinas.mp4" data-poster="/testimonios/reels/jn-piscinas.jpg" preload="none" playsinline></video>
          <button type="button" class="video-play" onclick="playVideo(this)" aria-label="Reproducir video">
            <div class="play-btn"><svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg></div>
          </button>
        </div>
        <div class="video-info">
          <div class="reel-rubro">Piscinas</div>
          <div class="reel-client">JN Piscinas</div>
          <div class="reel-desc">Pieza para campaña de captación.</div>
        </div>
      </div>
      <div class="video-card">
        <div class="video-wrap">
          <video src="/testimonios/reels/landspace-1.mp4" data-poster="/testimonios/reels/landspace-1.jpg" preload="none" playsinline></video>
          <button type="button" class="video-play" onclick="playVideo(this)" aria-label="Reproducir video">
            <div class="play-btn"><svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg></div>
          </button>
        </div>
        <div class="video-info">
          <div class="reel-rubro">Arquitectura y construcción</div>
          <div class="reel-client">Landspace</div>
          <div class="reel-desc">Pieza para campaña de captación de proyectos.</div>
        </div>
      </div>
      <div class="video-card">
        <div class="video-wrap">
          <video src="/testimonios/reels/aridos-lomas.mp4" data-poster="/testimonios/reels/aridos-lomas.jpg" preload="none" playsinline></video>
          <button type="button" class="video-play" onclick="playVideo(this)" aria-label="Reproducir video">
            <div class="play-btn"><svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg></div>
          </button>
        </div>
        <div class="video-info">
          <div class="reel-rubro">Áridos</div>
          <div class="reel-client">Áridos Lomas Blancas</div>
          <div class="reel-desc">Pieza sobre operación y despacho de material.</div>
        </div>
      </div>
      <div class="video-card">
        <div class="video-wrap">
          <video src="/testimonios/reels/cj1.mp4" data-poster="/testimonios/reels/cj1.jpg" preload="none" playsinline></video>
          <button type="button" class="video-play" onclick="playVideo(this)" aria-label="Reproducir video">
            <div class="play-btn"><svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg></div>
          </button>
        </div>
        <div class="video-info">
          <div class="reel-rubro">Construcción</div>
          <div class="reel-client">CJ1</div>
          <div class="reel-desc">Pieza para campaña en redes.</div>
        </div>
      </div>
      <div class="video-card">
        <div class="video-wrap">
          <video src="/testimonios/reels/landspace-2.mp4" data-poster="/testimonios/reels/landspace-2.jpg" preload="none" playsinline></video>
          <button type="button" class="video-play" onclick="playVideo(this)" aria-label="Reproducir video">
            <div class="play-btn"><svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg></div>
          </button>
        </div>
        <div class="video-info">
          <div class="reel-rubro">Arquitectura y construcción</div>
          <div class="reel-client">Landspace</div>
          <div class="reel-desc">Segunda entrega mensual de contenido.</div>
        </div>
      </div>
      <div class="video-card">
        <div class="video-wrap">
          <video src="/testimonios/reels/aridos-agosto.mp4" data-poster="/testimonios/reels/aridos-agosto.jpg" preload="none" playsinline></video>
          <button type="button" class="video-play" onclick="playVideo(this)" aria-label="Reproducir video">
            <div class="play-btn"><svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg></div>
          </button>
        </div>
        <div class="video-info">
          <div class="reel-rubro">Áridos</div>
          <div class="reel-client">Áridos Lomas Blancas</div>
          <div class="reel-desc">Entrega mensual de contenido para redes.</div>
        </div>
      </div>
      <div class="video-card">
        <div class="video-wrap">
          <video src="/testimonios/reels/pedro-campos.mp4" data-poster="/testimonios/reels/pedro-campos.jpg" preload="none" playsinline></video>
          <button type="button" class="video-play" onclick="playVideo(this)" aria-label="Reproducir video">
            <div class="play-btn"><svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg></div>
          </button>
        </div>
        <div class="video-info">
          <div class="reel-rubro">Obras Menores</div>
          <div class="reel-client">Pedro Campos</div>
          <div class="reel-desc">Caso extendido · 3:36 min</div>
        </div>
      </div>
    </div>
  </div>
</section>

<!-- 03 COMO FUNCIONA -->
<section class="sec" id="servicios" aria-labelledby="servicios-titulo">
  <div class="wrap">
    <div class="head rv">
      <div class="eyebrow"><svg viewBox="0 0 100 70" aria-hidden="true"><use href="#onda"/></svg>03 · Cómo funciona</div>
      <h2 id="servicios-titulo">Método Maestro: <span class="dim">de tu obra a una reunión agendada.</span></h2>
      <p class="lead">No vendemos videos sueltos ni campañas aisladas. Como en una obra bien hecha, cada etapa tiene su orden.</p>
    </div>

    <ol class="etapas rv stagger" aria-label="Las tres etapas del Método Maestro">
      <li><span class="label">Etapa 1 · Atención</span><h3>Te descubren</h3><p>Videos de tus obras llegan a gente de tu zona que de verdad puede contratarte.</p></li>
      <li><span class="label">Etapa 2 · Confianza</span><h3>Te prefieren</h3><p>Muestran cómo trabajas: el antes y después, las terminaciones y los clientes contentos.</p></li>
      <li class="final"><span class="label">Etapa 3 · Decisión</span><h3>Te escriben</h3><p>Una oferta clara que lleva a tu WhatsApp o a un formulario, con un proyecto real detrás.</p></li>
    </ol>

  </div>
</section>

    <p class="ciclo rv"><b>Cada mes</b> producimos contenido nuevo, probamos anuncios y ajustamos con lo que trajo consultas. Sin permanencia, y todo a la vista en <a href="/selder/">Selder, tu app</a>. <a href="/agente-ia/">Conoce el Agente IA <svg aria-hidden="true"><use href="#flecha"/></svg></a></p>
  </div>
</section>

<!-- 04 TESTIMONIO -->
<section class="sec" id="testimonios" aria-labelledby="testi-titulo">
  <div class="wrap testi">
    <div class="head rv">
      <div class="eyebrow"><svg viewBox="0 0 100 70" aria-hidden="true"><use href="#onda"/></svg>04 · Testimonio</div>
      <h2 id="testi-titulo">No te pedimos que nos creas. <span class="dim">Escúchalo de un cliente.</span></h2>
      <blockquote class="cita">
        <p>Pedro Campos hace carpintería y obras menores en Temuco. Trabaja con nosotros y cuenta, en sus palabras, cómo le ha ido desde que sus obras salen en campaña.</p>
        <footer><img src="/assets/marcas/pedro-campos.png" alt="" loading="lazy" /><span><b>Pedro Campos</b>Obras Menores · Temuco</span></footer>
      </blockquote>
    </div>
    <div class="video-card testi-video rv">
      <div class="video-wrap">
        <video src="/testimonios/reels/testimonio-pedro.mp4" data-poster="/testimonios/reels/testimonio-pedro.jpg" preload="none" playsinline></video>
        <button type="button" class="video-play" onclick="playVideo(this)" aria-label="Reproducir testimonio de Pedro Campos">
          <div class="play-btn"><svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg></div>
        </button>
      </div>
      <div class="video-info"><div class="client-name">Pedro Campos</div><div class="client-biz">Obras Menores · Temuco</div></div>
    </div>
  </div>
</section>

<!-- 05 PREGUNTAS -->
<section class="sec" id="faq" aria-labelledby="faq-titulo">
  <div class="wrap faq-wrap">
    <div class="head rv">
      <div class="eyebrow"><svg viewBox="0 0 100 70" aria-hidden="true"><use href="#onda"/></svg>05 · Antes de agendar</div>
      <h2 id="faq-titulo">Lo que más nos preguntan.</h2>
    </div>
    <div class="faq rv">
      <details><summary>¿Cuánto tardan en verse resultados?</summary><p>El algoritmo de Meta necesita entre 7 y 14 días para optimizar, y los primeros resultados concretos suelen verse al cierre del primer mes.</p></details>
      <details><summary>¿Por qué no le pido a alguien conocido que me haga los videos?</summary><p>Puedes, y a veces sale bien. La diferencia no está en grabar: está en a quién se le muestra después. Armamos la pieza pensando en la campaña y la ponemos frente a gente que está buscando lo que tú haces, en tu zona. Un video bonito que no ve nadie no trae obras.</p></details>
      <details><summary>Ya me llegan pegas por recomendación, ¿para qué esto?</summary><p>Por eso mismo. Esto no reemplaza el boca a boca, lo destapa: cuando el referido te busca y encuentra trabajo tuyo bien mostrado, llega convencido. Y en los meses en que las recomendaciones bajan, tienes algo funcionando que no depende de que alguien se acuerde de ti.</p></details>
      <details><summary>¿Tienen contrato de permanencia?</summary><p>No. Trabajamos mes a mes, con aviso previo de 15 días. Nos quedamos porque los resultados hablan.</p></details>
      <details><summary>¿Qué necesitan de mí para que funcione?</summary><p>Cuatro cosas: responder a quien llega (el agente filtra, pero la reunión la haces tú), mantener la pauta activa, darnos acceso a tu obra para grabar trabajo real y aprobar el contenido a tiempo.</p></details>
    </div>
  </div>
</section>

<!-- CONTACTO -->
<section class="sec cierre" id="contacto" aria-labelledby="contacto-titulo">
  <div class="wrap">
    <div class="head rv">
      <div class="eyebrow"><svg viewBox="0 0 100 70" aria-hidden="true"><use href="#onda"/></svg>Diagnóstico gratuito</div>
      <h2 id="contacto-titulo">Veamos si tu obra puede <span class="oro">llenar tu agenda</span>.</h2>
      <p class="lead">En 30 minutos revisamos tu zona y el valor promedio de tus obras para estimar si una campaña tiene sentido. Si no lo tiene, te lo decimos.</p>
      <p class="cupos"><span class="cupos-dot" aria-hidden="true"></span><span><b>Tomamos solo 3 a 4 clientes nuevos al mes.</b> Así tu obra no es una más en la fila.</span></p>
    </div>

    <div class="contacto-grid">
      <div class="agenda rv">
        <span class="label">Opción 1 · Reunión por videollamada</span>
        <a class="btn btn-main calendly-movil" href="https://calendly.com/sebastian-vrique/reunion-manyobra-marketing-1-1?utm_source=web&amp;utm_content=contacto-movil" target="_blank" rel="noopener">Elegir día y hora <svg aria-hidden="true"><use href="#flecha"/></svg></a>
        <div class="calendly-wrap">
          <div class="calendly-inline-widget" data-url="https://calendly.com/sebastian-vrique/reunion-manyobra-marketing-1-1?hide_gdpr_banner=1&amp;background_color=131313&amp;text_color=ffffff&amp;primary_color=d6c48f" style="min-width:320px;height:680px;"></div>
          <noscript>
            <a href="https://calendly.com/sebastian-vrique/reunion-manyobra-marketing-1-1" target="_blank" rel="noopener" class="btn btn-main">Agendar una reunión →</a>
          </noscript>
        </div>
        <script type="text/javascript" src="https://assets.calendly.com/assets/external/widget.js" async></script>
      </div>

      <div class="lado">
        <!-- Escalon intermedio: quien no esta listo para una videollamada
             deja su correo y recibe por escrito los dos numeros. -->
        <div class="diag-box rv">
          <span class="label">Opción 2 · Primero por escrito</span>
          <h3>¿Prefieres los números antes de hablar?</h3>
          <p class="diag-sub">Déjanos tu correo y tu zona. Te enviamos la evaluación por escrito.</p>
          <form class="diag-form" method="post" action="<?php echo esc_url(admin_url('admin-post.php')); ?>">
            <input type="hidden" name="action" value="manyobra_diagnostico" />
            <?php wp_nonce_field('manyobra_diagnostico', 'manyobra_nonce'); ?>
            <p class="trampa" aria-hidden="true"><label>No rellenar<input type="text" name="sitio_web" tabindex="-1" autocomplete="off" /></label></p>
            <label class="diag-campo"><span>Tu correo</span>
              <input type="email" name="email" required placeholder="nombre@empresa.cl" autocomplete="email" /></label>
            <label class="diag-campo"><span>Comuna o zona donde trabajas</span>
              <input type="text" name="zona" required placeholder="Ej: Rancagua y alrededores" /></label>
            <label class="diag-campo"><span>Qué tipo de obra haces</span>
              <select name="obra">
                <option value="">Elige una</option>
                <option>Casas y ampliaciones</option>
                <option>Edificios y obra gruesa</option>
                <option>Movimiento de tierra o áridos</option>
                <option>Piscinas</option>
                <option>Paisajismo y exteriores</option>
                <option>Otro</option>
              </select></label>
            <button type="submit" class="btn btn-line">Mándame los números</button>
            <p class="diag-legal">Te escribimos solo por esto. No compartimos tu correo con nadie.</p>
          </form>
          <div class="diag-aviso" id="diagAviso" role="status" hidden></div>
        </div>

        <a class="wa-box rv" href="https://wa.me/56956747949?text=Hola%20Manyobra%2C%20quiero%20informaci%C3%B3n" target="_blank" rel="noopener">
          <span class="label">Opción 3 · WhatsApp</span>
          <b>¿Prefieres escribir primero? Háblanos por WhatsApp <svg aria-hidden="true"><use href="#flecha"/></svg></b>
        </a>
      </div>
    </div>
  </div>
</section>

<!-- FOOTER -->
<footer class="pie">
  <div class="wrap">
    <div class="pie-top">
      <div class="pie-marca">
        <a href="<?php echo esc_url(home_url('/')); ?>" class="nav-logo" aria-label="Manyobra – Inicio">
          <img class="nav-logo-simbolo" src="<?php echo esc_url(home_url('/assets/marca/manyobra-onda-simbolo.jpg')); ?>" alt="" width="524" height="176" />
          <img class="nav-logo-texto" src="<?php echo esc_url(home_url('/assets/marca/manyobra-onda-texto.jpg')); ?>" alt="Manyobra" width="684" height="70" />
        </a>
        <p>Producción audiovisual y anuncios en Meta y Google para empresas de construcción en Chile.</p>
      </div>
      <ul class="pie-links">
          <li><a href="#portafolio">Portafolio</a></li>
        <li><a href="#servicios">Cómo funciona</a></li>
        <li><a href="/agente-ia/">Agente IA</a></li>
        <li><a href="/selder/">Selder</a></li>
        <li><a href="#contacto">Agendar reunión</a></li>
      </ul>
    </div>
    <div class="pie-stats">
      <div><b>+200</b><span>campañas</span></div>
      <div><b>+50</b><span>clientes</span></div>
      <div><b>4+</b><span>años</span></div>
      <p>Experiencia acumulada de la agencia en todos los rubros que hemos trabajado, no solo en construcción.</p>
    </div>
    <div class="pie-bottom">
      <p>© 2026 Manyobra SpA. Todos los derechos reservados.</p>
      <p><button type="button" class="link-legal" onclick="openPrivacy(event)">Privacidad</button> · <button type="button" class="link-legal" onclick="openTerms(event)">Términos</button></p>
    </div>
  </div>
</footer>

<!-- CTA FIJO EN MÓVIL -->
<div class="cta-movil">
  <a href="https://calendly.com/sebastian-vrique/reunion-manyobra-marketing-1-1?utm_source=web&utm_content=barra-movil" target="_blank" rel="noopener">Agendar reunión →</a>
</div>

<!-- WA FLOAT -->
<a href="https://wa.me/56956747949?text=Hola%20Manyobra%2C%20me%20interesa%20saber%20m%C3%A1s" target="_blank" rel="noopener" class="wa-float">
  <div class="wa-tip">Escríbenos</div>
  <svg viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
</a>

<!-- PRIVACY MODAL -->
<div class="modal-overlay" id="privacyModal">
  <div class="modal">
    <button class="modal-close" onclick="closeModal('privacyModal')">✕</button>
    <h2>Política de Privacidad</h2>
    <p><strong>Última actualización:</strong> Abril 2025</p>
    <h3>1. Responsable</h3><p>Manyobra SpA, con domicilio en Chile.</p>
    <h3>2. Datos recopilados</h3><p>Nombre, email, teléfono y mensaje al completar el formulario.</p>
    <h3>3. Finalidad</h3><p>Responder tu consulta, enviarte información si lo autorizas, y mejorar el sitio.</p>
    <h3>4. Conservación</h3><p>Hasta 2 años desde la última interacción.</p>
    <h3>5. Terceros</h3><p>No vendemos ni cedemos datos. Solo proveedores tecnológicos bajo confidencialidad.</p>
    <h3>6. Tus derechos</h3><p>Acceso, rectificación y cancelación: <a href="mailto:contacto@manyobra.cl">contacto@manyobra.cl</a></p>
    <h3>7. Cookies</h3><p>Usamos Meta Pixel y cookies analíticas. Puedes desactivarlas en tu navegador.</p>
    <h3>8. Legislación</h3><p>Ley N° 19.628 de Chile.</p>
  </div>
</div>

<!-- TERMS MODAL -->
<div class="modal-overlay" id="termsModal">
  <div class="modal">
    <button class="modal-close" onclick="closeModal('termsModal')">✕</button>
    <h2>Términos de Servicio</h2>
    <p><strong>Última actualización:</strong> Abril 2025</p>
    <h3>1. Objeto</h3><p>Regulan el uso de manyobra.cl y la contratación de servicios de gestión publicitaria y producción audiovisual.</p>
    <h3>2. Resultados</h3><p>Manyobra no garantiza resultados específicos. Los resultados dependen de factores externos al servicio.</p>
    <h3>3. Inversión publicitaria</h3><p>El presupuesto de pauta es administrado directamente por el cliente en su cuenta Meta.</p>
    <h3>4. Cancelación</h3><p>Con 15 días de aviso previo, sin penalidades.</p>
    <h3>5. Legislación</h3><p>Leyes de Chile. Disputas ante tribunales de Santiago.</p>
  </div>
</div>

<div class="toast" id="toast">Mensaje enviado. Te contactamos pronto.</div>

<?php wp_footer(); ?>
</body>
</html>
