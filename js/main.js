/* =====================================================================
   PORTAFOLIO · lógica (JavaScript sin frameworks)
    1. Utilidades
    2. Idioma ES / EN
    3. Pantalla de entrada
    4. Reloj de Barcelona
    5. Cortina diagonal
    6. Componente "lista + detalle"  ← createDeck()
    7. Secciones (configuración de cada createDeck)
    8. Navegación por #hash con historial y foco
    9. Menú principal
   10. Fondo de agua (canvas)
   11. Lightbox de capturas · 12. Imprimir resumen · 13. Barra de borrador · 14. Arranque
   Los datos están en js/data.js y los textos de interfaz en js/i18n.js.
   ===================================================================== */
{
  /* 1. UTILIDADES ---------------------------------------------------- */
  const P = window.PORTFOLIO;
  const html = document.documentElement;
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const mqReduce = window.matchMedia('(prefers-reduced-motion: reduce)');
  const mqMobile = window.matchMedia('(max-width: 860px)');   // mismo corte que en el CSS
  let reduce = mqReduce.matches;
  const isMobile = () => mqMobile.matches;

  const store = {
    get(k, s = localStorage) { try { return s.getItem(k); } catch (e) { return null; } },
    set(k, v, s = localStorage) { try { s.setItem(k, v); } catch (e) {} }
  };
  // Texto de interfaz (i18n.js) y texto de contenido ({es, en} de data.js)
  const t = key => (window.I18N[lang] || window.I18N.es)[key] ?? key;
  const L = v => v == null ? '' : typeof v === 'string' ? v : (v[lang] ?? v.es);
  // Escapa texto antes de meterlo en HTML
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  // Escapa y resalta los [RELLENAR] para que se vean
  const todo = s => esc(s).replace(/\[RELLENAR\]/g, '<mark class="todo">[RELLENAR]</mark>');
  const icon = (id, cls = '') => `<svg class="${cls}" aria-hidden="true" viewBox="0 0 24 24"><use href="#${id}"/></svg>`;
  const project = id => P.PROJECTS.find(p => p.id === id);

  // MODO (js/data.js): en 'publicacion' todo lo pendiente se oculta;
  // en 'borrador' se muestra resaltado.
  const DRAFT = P.MODO === 'borrador';
  const pend = v => L(v).includes(P.TODO);                 // ¿dato con [RELLENAR]?
  const show = v => DRAFT || (L(v) !== '' && !pend(v));    // ¿se muestra?
  const repoIsProfile = id => P.REPOS[id] === P.GH;        // el repo aún apunta solo al perfil
  // Botones de código: un repo, varios (lista con etiqueta) o aviso de repo privado
  function repoButtons(p) {
    const r = P.REPOS[p.id];
    if (r === null) return `<p class="repo-private">${icon('i-github')}<span>${t('privateRepo')}</span></p>`;
    const list = Array.isArray(r) ? r : [{ url: r, label: null }];
    return list.map((x, i) => `<a class="btn${i === 0 ? ' btn--main' : ''}" href="${esc(x.url)}" target="_blank" rel="noopener">${icon('i-github')}<span>${
      x.label ? esc(L(x.label)) : t(repoIsProfile(p.id) ? 'viewGithub' : 'viewCode')}</span></a>`).join('');
  }
  // El CV solo aparece si existe el PDF (en borrador se ve como "pronto")
  const LINKS = P.LINKS.filter(l => l.id !== 'cv' || P.CV.ready || DRAFT);
  const isTyping = () => ['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement?.tagName);
  const focus = el => el?.focus({ preventScroll: true });

  /* 2. IDIOMA --------------------------------------------------------- */
  // Español por defecto; inglés si el navegador está en inglés. Se recuerda la elección.
  // Prioridad: ?lang=es|en en la URL (para mandar a cada empresa su versión)
  // → idioma guardado → idioma del navegador.
  const qLang = new URLSearchParams(location.search).get('lang');
  let lang = (qLang && window.I18N[qLang] ? qLang : null) || store.get('lang')
    || ((navigator.language || 'es').toLowerCase().startsWith('en') ? 'en' : 'es');

  function applyLang(next) {
    if (!window.I18N[next]) return;
    lang = next;
    html.lang = next;
    document.title = t('title');
    $$('[data-i18n]').forEach(el => { el.textContent = t(el.dataset.i18n); });
    $$('[data-i18n-aria]').forEach(el => el.setAttribute('aria-label', t(el.dataset.i18nAria)));
    $$('.lang__btn').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.lang === next)));
    setupCv();
    renderFeat();
    Object.values(decks).forEach(d => d.rendered() && d.render());   // las demás se pintan al abrirlas
    store.set('lang', next);
  }
  $$('.lang__btn').forEach(b => b.addEventListener('click', () => applyLang(b.dataset.lang)));

  // Botón de CV de la portada: solo enlaza si el PDF existe (CV.ready en data.js)
  function setupCv() {
    $$('[data-cv]').forEach(a => {
      const label = $('[data-cv-label]', a);
      if (P.CV.ready) {
        a.href = P.CV.url; a.target = '_blank'; a.rel = 'noopener';
        a.removeAttribute('aria-disabled'); a.removeAttribute('title');
        label.textContent = t('cv');
      } else if (DRAFT) {
        a.removeAttribute('href');
        a.title = t('cvSoonTitle');
        label.textContent = t('cvSoon');
      } else {
        a.hidden = true;                             // publicación: sin PDF no hay botón
      }
    });
  }

  // Mini-tarjeta de la portada con el proyecto destacado (featured: true en data.js)
  function renderFeat() {
    const el = $('#feat'), p = P.PROJECTS.find(x => x.featured);
    if (!el || !p) { el?.remove(); return; }
    el.href = `#proyectos/${p.id}`;
    el.hidden = false;                             // en el HTML va oculta: si el JS no carga, no queda un enlace vacío
    el.innerHTML = `
      ${p.img ? `<img class="feat__img" src="assets/img/proyectos/${p.id}.webp" alt="" width="160" height="90" loading="lazy" decoding="async">` : ''}
      <span class="feat__text">
        <span class="feat__label label">${t('featHome')}</span>
        <span class="feat__name">${esc(L(p.name))}</span>
        <span class="feat__desc">${esc(L(p.teaser || p.problem))}</span>
      </span>
      <span class="feat__open">${t('featOpen')}</span>`;
  }

  /* 3. INTRO ---------------------------------------------------------- */
  const intro = $('#intro');
  let introDone = false;
  // Mientras se ve la intro, cualquier tecla la salta (y no hace nada más)
  const onIntroKey = e => { e.preventDefault(); e.stopPropagation(); finishIntro(); };
  function finishIntro() {
    if (introDone) return;
    introDone = true;
    window.removeEventListener('keydown', onIntroKey, true);   // la siguiente tecla ya funciona normal
    store.set('introVista', '1', sessionStorage);
    const done = () => { html.classList.remove('has-intro'); html.classList.add('ready'); menu.start(); };
    if (!html.classList.contains('has-intro')) return done();
    intro.classList.add('is-leaving');
    setTimeout(done, 250);
  }
  function initIntro() {
    if (!html.classList.contains('has-intro')) return finishIntro();
    setTimeout(finishIntro, 1250);                             // 1,25 s + 0,25 s de salida = 1,5 s
    window.addEventListener('keydown', onIntroKey, true);
    intro.addEventListener('click', finishIntro);
  }

  /* 4. RELOJ ---------------------------------------------------------- */
  const clockEl = $('#clock');
  const hands = { h: $('#hHand'), m: $('#mHand'), s: $('#sHand') };
  const fmt = new Intl.DateTimeFormat('es-ES', { timeZone: 'Europe/Madrid', hour: '2-digit', minute: '2-digit', second: '2-digit', hourCycle: 'h23' });
  $('#ticks').innerHTML = Array.from({ length: 60 }, (_, i) =>
    `<line class="c-tick${i % 5 ? '' : ' c-tick--major'}" x1="0" y1="${i % 5 ? -84 : -80}" x2="0" y2="-88" transform="rotate(${i * 6})"/>`).join('');
  function tick() {
    const p = Object.fromEntries(fmt.formatToParts(new Date()).map(x => [x.type, x.value]));
    const h = +p.hour, m = +p.minute, s = +p.second;
    clockEl.textContent = `${p.hour}:${p.minute}`;
    clockEl.dateTime = `${p.hour}:${p.minute}`;
    hands.h.setAttribute('transform', `rotate(${(h % 12) * 30 + m * .5})`);
    hands.m.setAttribute('transform', `rotate(${m * 6 + s * .1})`);
    hands.s.setAttribute('transform', `rotate(${s * 6})`);
  }
  tick(); setInterval(tick, 1000);

  /* 5. CORTINA DIAGONAL ---------------------------------------------- */
  const wipePanels = $$('.wipe i');
  async function wipe(mid) {
    if (reduce || !wipePanels[0].animate) { mid(); return; }
    const opts = d => ({ duration: 360, delay: d, easing: 'cubic-bezier(.65,0,.35,1)', fill: 'forwards' });
    await Promise.all(wipePanels.map((p, n) => p.animate(
      [{ transform: 'skewX(-20deg) translateX(-220vw)' }, { transform: 'skewX(-20deg) translateX(0)' }], opts(n * 55)).finished));
    mid();
    await Promise.all(wipePanels.slice().reverse().map((p, n) => p.animate(
      [{ transform: 'skewX(-20deg) translateX(0)' }, { transform: 'skewX(-20deg) translateX(220vw)' }], opts(60 + n * 55)).finished));
    wipePanels.forEach(p => p.getAnimations().forEach(a => a.cancel()));
  }

  /* 6. COMPONENTE "LISTA + DETALLE" ----------------------------------
     Un mismo patrón para todas las secciones:
       tarjetas inclinadas (izquierda) + panel de detalle (derecha)
       + "Volver al menú (Esc)" + teclado ↑↓ ←→ Enter Esc.
     En móvil (≤ 860 px) la lista ocupa la pantalla y el detalle se abre
     como panel deslizante desde la derecha.

     cfg = {
       key, num, titleKey,       // id de la <section>, "01", clave i18n del título
       items,                    // array de data.js (cada uno con id, name, icon, c)
       card(item)  → HTML        // contenido de la tarjeta
       detail(item) → HTML       // contenido del panel
       stripe?(item) → HTML      // contenido de la franja (por defecto, el icono)
       link?(item) → {href, blank} | null   // enlace externo en vez de abrir el detalle
       after?(item, body)        // tras pintar el detalle (p. ej. animar el diagrama)
     }                                                                    */
  const decks = {};

  function createDeck(cfg) {
    const section = $('#' + cfg.key);
    const id = cfg.key;
    section.setAttribute('aria-labelledby', `${id}-t`);
    section.innerHTML = `
      <header class="deck__head">
        <p class="deck__kicker sys"><span class="deck__num">${cfg.num}</span> / <span data-i18n="${cfg.titleKey}"></span></p>
        <!-- h1 de la vista mientras está visible (el de la portada se oculta con ella) -->
        <h1 class="deck__title" id="${id}-t" tabindex="-1" data-i18n="${cfg.titleKey}"></h1>
        ${cfg.head ? '<div class="deck__extra"></div>' : ''}
      </header>
      <ul class="cards" aria-labelledby="${id}-t"></ul>
      <a class="back back--menu" href="#" data-nav><span data-i18n="backMenu"></span> <kbd class="sys">Esc</kbd></a>
      <div class="detail" role="region" aria-labelledby="${id}-dname">
        <div class="detail__bar">
          <button type="button" class="detail__close"><span aria-hidden="true">←</span> <span data-i18n="back"></span></button>
        </div>
        <div class="detail__head">
          <button type="button" class="detail__arrow" data-step="-1" data-i18n-aria="prev"><span aria-hidden="true">‹</span></button>
          <h2 class="detail__name" id="${id}-dname" tabindex="-1"></h2>
          <button type="button" class="detail__arrow" data-step="1" data-i18n-aria="next"><span aria-hidden="true">›</span></button>
        </div>
        <div class="detail__body"></div>
        <p class="detail__more sys" aria-hidden="true"><span class="detail__more-pill"><span>↓</span> <span data-i18n="more"></span></span></p>
      </div>`;

    const list = $('.cards', section), panel = $('.detail', section);
    const body = $('.detail__body', section), nameEl = $('.detail__name', section);
    const n = cfg.items.length;
    let sel = 0, rendered = false;

    function cardAttrs(it) {
      const ext = cfg.link?.(it);
      if (ext) return `href="${esc(ext.href)}"${ext.blank ? ' target="_blank" rel="noopener"' : ''}`;
      return `href="#${id}/${it.id}" data-nav data-card`;
    }

    function render() {
      rendered = true;
      if (cfg.head) $('.deck__extra', section).innerHTML = cfg.head();
      list.innerHTML = cfg.items.map((it, i) => `
        <li class="card-li${i === sel ? ' is-active' : ''}" style="--i:${i}">
          <a class="card" ${cardAttrs(it)} style="--c:${it.c}" data-i="${i}"${i === sel ? ' aria-current="true"' : ''}>
            <span class="card__stripe" aria-hidden="true">${cfg.stripe ? cfg.stripe(it) : icon(it.icon)}</span>
            <span class="card__text">${cfg.card(it)}</span>
            ${icon(it.icon, 'card__icon')}
          </a>
        </li>`).join('');
      $$('.card', list).forEach(a => {
        const i = +a.dataset.i;
        // pointermove (y no mouseenter): solo selecciona si el ratón se MUEVE. Así, al
        // cambiar de vista, la tarjeta que aparece bajo un ratón quieto no se elige sola.
        a.addEventListener('pointermove', e => { if (e.pointerType === 'mouse' && !isMobile()) select(i, { url: true }); });
        a.addEventListener('focus', () => select(i, { url: !isMobile() }));
      });
      fill(false);
    }

    function fill(animate = true) {
      const it = cfg.items[sel];
      nameEl.textContent = L(it.name);
      panel.style.setProperty('--c', it.c);
      body.innerHTML = cfg.detail(it);
      panel.scrollTop = 0;                          // cada elemento nuevo empieza arriba
      cfg.after?.(it, body, panel);
      requestAnimationFrame(updateMore);
      $$('img', body).forEach(img => img.addEventListener('load', updateMore, { once: true }));
      if (!animate || reduce || !body.animate) return;
      // El detalle nuevo entra desde la derecha. Cancelamos la animación
      // anterior para que cambiar rápido no dé tirones.
      [body, nameEl].forEach(el => el.getAnimations().forEach(a => a.cancel()));
      const ease = 'cubic-bezier(.22,.9,.24,1)';
      body.animate([{ opacity: 0, transform: 'translateX(28px)' }, { opacity: 1, transform: 'none' }], { duration: 320, easing: ease });
      nameEl.animate([{ opacity: 0, transform: 'translateY(10px)' }, { opacity: 1, transform: 'none' }], { duration: 300, easing: ease });
    }

    // Cambia la selección. url: actualiza el #hash sin crear entrada de historial
    function select(i, o = {}) {
      i = (i + n) % n;
      if (i !== sel) {
        sel = i;
        $$('.card-li', list).forEach((li, k) => {
          li.classList.toggle('is-active', k === i);
          li.firstElementChild.toggleAttribute('aria-current', k === i);
          if (k === i) li.firstElementChild.setAttribute('aria-current', 'true');
        });
        fill(true);
      }
      if (o.url) replaceHash(`${id}/${cfg.items[i].id}`);
      if (o.focus) focus($$('.card', list)[i]);
    }

    // Indicador "↓ más": visible mientras quede contenido por debajo
    function updateMore() {
      const left = panel.scrollHeight - panel.clientHeight - panel.scrollTop;
      panel.classList.toggle('has-more', left > 24);
    }
    panel.addEventListener('scroll', updateMore, { passive: true });
    window.addEventListener('resize', updateMore);

    // Panel deslizante (solo móvil)
    const isOpen = () => section.classList.contains('is-open');
    function setInert(v) { [$('.deck__head', section), list, $('.back--menu', section)].forEach(el => { el.inert = v; }); }
    function open() {
      if (!isMobile()) return focus(nameEl);
      section.classList.add('is-open'); setInert(true); html.classList.add('sheet-open');
      panel.scrollTop = 0;
      requestAnimationFrame(updateMore);
      focus(nameEl);
    }
    function close() {
      if (!isOpen()) return;
      section.classList.remove('is-open'); setInert(false); html.classList.remove('sheet-open');
    }

    $('.detail__close', section).addEventListener('click', () => nav(id, { replace: true }));
    $$('.detail__arrow', section).forEach(b => b.addEventListener('click', () =>
      select(sel + +b.dataset.step, { url: !isMobile() || isOpen() })));

    // Copiar email (delegado: los botones se vuelven a pintar)
    section.addEventListener('click', async e => {
      const b = e.target.closest('[data-copy]');
      if (!b) return;
      const label = b.firstElementChild;
      try { await navigator.clipboard.writeText(b.dataset.copy); label.textContent = t('copied'); }
      catch (err) { label.textContent = t('copyFail'); }
      setTimeout(() => { label.textContent = t('copy'); }, 1800);
    });

    // Teclado dentro de la sección
    function onKey(e) {
      const step = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key];
      if (!step) return;
      // Dentro del panel, ↑↓ desplazan el texto (no cambian de elemento)
      if (panel.contains(document.activeElement) && (e.key === 'ArrowUp' || e.key === 'ArrowDown')) return;
      e.preventDefault();
      select(sel + step, { focus: !isOpen(), url: !isMobile() || isOpen() });
    }

    // Reinicia la entrada escalonada de las tarjetas
    function enter() {
      section.classList.remove('is-entering');
      void section.offsetWidth;
      section.classList.add('is-entering');
      requestAnimationFrame(updateMore);
    }

    const deck = {
      key: id, render, select, rendered: () => rendered, open, close, isOpen, enter, onKey, updateMore,
      index: itemId => cfg.items.findIndex(x => x.id === itemId),
      focusTitle: () => focus($(`#${id}-t`)),
      focusCard: () => focus($$('.card', list)[sel])
    };
    decks[id] = deck;
    return deck;
  }

  /* 7. SECCIONES ------------------------------------------------------ */

  // ---- 7.1 Proyectos -------------------------------------------------
  let archObserver = null;
  // Iniciales para el hueco de captura: "Vigía de precios" → "VP", "PROYECTADA" → "PR"
  const initials = name => {
    const w = name.split(/\s+/).filter(x => x.length > 2);
    return (w.length > 1 ? w[0][0] + w[1][0] : name.slice(0, 2)).toUpperCase();
  };
  // Dato de la ficha: en publicación, si está pendiente no se pinta (y la fila se reajusta)
  const stat = (k, v) => show(v) ? `<div><dt class="label">${t(k)}</dt><dd>${todo(L(v))}</dd></div>` : '';
  // Captura: botón que la amplía en el lightbox. Admite .webp animado (GIF).
  const media = p => p.img
    ? `<figure class="media">
         <button type="button" class="media__zoom" data-zoom aria-label="${esc(t('zoom') + ': ' + L(p.name))}">
           <img src="assets/img/proyectos/${p.id}.webp" alt="${esc(t('shotAlt') + ' ' + L(p.name))}" width="1600" height="900" loading="lazy" decoding="async">
         </button>
       </figure>`
    : !DRAFT ? ''
    : `<figure class="media media--empty">
         <div class="media__ph">
           <span class="media__mono" aria-hidden="true">${esc(initials(L(p.name)))}</span>
           <p class="label media__label">${t('shotPending')}</p>
           <p class="media__path">${t('shotWhere')} <code>assets/img/proyectos/${p.id}.webp</code></p>
         </div>
       </figure>`;

  // Diagrama de arquitectura del vigía (SVG propio). Vertical para que se lea en móvil.
  function diagram(p) {
    const box = (x, y, w, title, sub, k, cls = '') => `
      <g class="arch__node" style="--n:${k}">
        <rect class="arch__box ${cls}" x="${x}" y="${y}" width="${w}" height="${sub ? 54 : 44}"/>
        <text class="arch__t" x="${x + w / 2}" y="${y + (sub ? 23 : 27)}" text-anchor="middle">${esc(title)}</text>
        ${sub ? `<text class="arch__s" x="${x + w / 2}" y="${y + 42}" text-anchor="middle">${esc(sub)}</text>` : ''}
      </g>`;
    const flow = (y1, y2, k, both = false) => `
      <path class="arch__flow" style="--n:${k}" pathLength="1" d="M180 ${y1} V${y2}"/>
      <path class="arch__head" style="--n:${k}" d="M174 ${y2 - 8} L180 ${y2} L186 ${y2 - 8}"/>
      ${both ? `<path class="arch__head" style="--n:${k}" d="M174 ${y1 + 8} L180 ${y1} L186 ${y1 + 8}"/>` : ''}`;
    return `
      <figure class="arch">
        <svg class="arch__svg" viewBox="0 0 360 596" role="img" aria-labelledby="arch-t arch-d">
          <title id="arch-t">${esc(t('archTitle') + ' · ' + L(p.name))}</title>
          <desc id="arch-d">${esc(t('dgDesc'))}</desc>
          <g class="arch__node" style="--n:0">
            <rect class="arch__server" x="10" y="84" width="340" height="406"/>
            <text class="arch__label" x="24" y="106">${esc(t('dgServer'))}</text>
            <text class="arch__label arch__label--dim" x="336" y="480" text-anchor="end">${esc(t('dgSecure'))}</text>
          </g>
          ${box(110, 10, 140, 'Telegram', '', 0, 'arch__box--ext')}
          ${flow(56, 118, 1, true)}
          ${box(40, 120, 280, 'Hermes Agent', t('dgSkill'), 1, 'arch__box--hot')}
          ${flow(176, 208, 2)}
          ${box(40, 210, 280, t('dgScripts'), t('dgCron'), 2)}
          ${flow(266, 298, 3)}
          ${box(40, 300, 280, 'APIs REST', 'IsThereAnyDeal · GG.deals · SerpApi', 3)}
          ${flow(356, 388, 4)}
          ${box(40, 390, 280, 'SQLite', t('dgData'), 4)}
          <path class="arch__flow arch__flow--dash" style="--n:5" pathLength="1" d="M180 490 V530"/>
          ${box(40, 532, 280, 'GitHub Actions + pytest', t('dgTests'), 5, 'arch__box--ext')}
        </svg>
      </figure>`;
  }

  createDeck({
    key: 'proyectos', num: '01', titleKey: 'm1', items: P.PROJECTS,
    card: p => `
      ${p.featured ? `<span class="card__flag label">${t('featured')}</span>` : ''}
      ${p.demo ? `<span class="card__flag card__flag--live label">${t('live')}</span>` : ''}
      <span class="card__name">${esc(L(p.name))}</span>
      ${(() => { const sub = [p.type, p.team].filter(show).map(v => todo(L(v))).join(' · ');
                 return sub ? `<span class="card__sub">${sub}</span>` : ''; })()}
      <span class="chips chips--mini">${p.cardTech.map(x => `<span>${esc(x)}</span>`).join('')}</span>`,
    // Orden pensado para un reclutador: lo que hice y el diagrama, arriba
    detail: p => {
      const did = L(p.did).filter(x => DRAFT || !x.includes(P.TODO));
      const stats = stat('stType', p.type) + stat('stStatus', p.status) + stat('stTeam', p.team) + stat('stYear', p.year);
      return `
      <div class="ficha">
        ${p.featured ? `<p class="tag-featured label">◆ ${t('featured')}</p>` : ''}
        <p class="ficha__problem">${todo(L(p.problem))}</p>
        ${stats ? `<dl class="ficha__stats">${stats}</dl>` : ''}
        <div class="actions">
          ${p.demo ? `<a class="btn btn--main btn--live" href="${esc(p.demo)}" target="_blank" rel="noopener"><span class="live-dot" aria-hidden="true"></span><span>${t('demo')}</span> ↗</a>` : ''}
          ${p.demo ? repoButtons(p).replace(/btn btn--main/g, 'btn') : repoButtons(p)}
        </div>
        ${did.length ? `<h3 class="ficha__h label">${t('didTitle')}</h3>
        <ul class="did">${did.map(x => `<li>${todo(x)}</li>`).join('')}</ul>` : ''}
        ${p.diagram ? `<h3 class="ficha__h label">${t('archTitle')}</h3>${diagram(p)}` : ''}
        ${media(p)}
        <h3 class="ficha__h label">${t('techTitle')}</h3>
        <ul class="chips">${p.tech.map(x => `<li>${esc(x)}</li>`).join('')}</ul>
        ${show(p.challenge) ? `<h3 class="ficha__h label">${t('challengeTitle')}</h3>
        <p class="ficha__text">${todo(L(p.challenge))}</p>` : ''}
      </div>`;
    },
    // El diagrama se dibuja cuando entra en la parte visible del panel
    after: (p, body, panel) => {
      archObserver?.disconnect();
      const arch = $('.arch', body);
      if (!arch) return;
      if (reduce || !('IntersectionObserver' in window)) { arch.classList.add('is-drawn'); return; }
      archObserver = new IntersectionObserver(entries => {
        if (entries.some(e => e.isIntersecting)) { arch.classList.add('is-drawn'); archObserver.disconnect(); }
      }, { root: panel, threshold: 0.15 });
      archObserver.observe(arch);
    }
  });

  // ---- 7.2 Sobre mí ----------------------------------------------------
  createDeck({
    key: 'sobre-mi', num: '02', titleKey: 'm2', items: P.ABOUT,
    card: a => `<span class="card__name">${esc(L(a.name))}</span><span class="card__sub">${esc(L(a.sub))}</span>`,
    detail: a => {
      if (a.text) {
        // **texto** → palabra clave resaltada (se escapa primero: nunca entra HTML de los datos)
        const hl = s => esc(s).replace(/\*\*(.+?)\*\*/g, '<mark class="hl">$1</mark>');
        const gh = P.LINKS.find(l => l.id === 'github'), li = P.LINKS.find(l => l.id === 'linkedin');
        const social = [gh && [gh.url, 'i-github', 'GitHub'], li && [li.url, 'i-linkedin', 'LinkedIn'], ['mailto:' + P.EMAIL, 'i-mail', 'Email']].filter(Boolean);
        return `
        <div class="paper">
          <figure class="polaroid">
            <span class="polaroid__tape" aria-hidden="true"></span>
            <span class="polaroid__pic">${P.PHOTO.ready
              ? `<img src="${esc(P.PHOTO.url)}" alt="${t('photoAlt')}" width="600" height="600" loading="lazy" decoding="async">`
              : `<span class="photo__mono" aria-hidden="true">MMC</span>`}</span>
            <figcaption class="polaroid__cap label">Miguel · Barcelona</figcaption>
            <span class="polaroid__social">${social.map(([u, i, n]) =>
              `<a class="sq" href="${esc(u)}"${u.startsWith('http') ? ' target="_blank" rel="noopener"' : ''} aria-label="${n}">${icon(i)}</a>`).join('')}</span>
          </figure>
          ${L(a.text).map(x => `<p>${hl(x)}</p>`).join('')}
          ${a.cta ? `<p class="paper__cta">${hl(L(a.cta))}</p>` : ''}
          <div class="paper__actions">
            ${social.slice(0, 2).map(([u, i, n]) => `<a class="pbtn" href="${esc(u)}" target="_blank" rel="noopener">${icon(i)}<span>${n}</span> ↗</a>`).join('')}
            ${P.CV.ready ? `<a class="pbtn pbtn--cv" href="${esc(P.CV.url)}" target="_blank" rel="noopener">${icon('i-file')}<span>${t('cvDownload')}</span></a>` : ''}
          </div>
        </div>`;
      }
      if (a.soft) return `<ul class="soft">${a.soft.map(s => `
        <li class="soft__card"><h3 class="soft__name">${esc(L(s.name))}</h3><p>${esc(L(s.text))}</p></li>`).join('')}</ul>`;
      return `
        <ul class="langs">${a.langs.map(l => `<li><span class="langs__name">${esc(L(l.name))}</span><span class="langs__lvl label">${esc(L(l.level))}</span></li>`).join('')}</ul>
        <dl class="extra">${a.extra.map(x => `<div><dt class="label">${esc(L(x.k))}</dt><dd>${esc(L(x.v))}</dd></div>`).join('')}</dl>`;
    }
  });

  // ---- 7.3 Habilidades -------------------------------------------------
  createDeck({
    key: 'habilidades', num: '03', titleKey: 'm3', items: P.SKILLS,
    card: c => `<span class="card__name">${esc(L(c.name))}</span><span class="card__sub">${t('techCount')(c.items.length)}</span>`,
    detail: c => `
      <p class="deck__note">${t('skillsNote')}</p>
      <ul class="skills">${c.items.map(s => {
        const used = s.used.map(project).filter(Boolean);
        return `<li class="skill">
          <span class="skill__name">${esc(L(s.name))}</span>
          ${used.length
            ? `<span class="skill__used"><span class="label">${t('usedIn')}</span> ${used.map(p => `<a href="#proyectos/${p.id}" data-nav>${esc(L(p.name))}</a>`).join('<span aria-hidden="true">·</span>')}</span>`
            : `<span class="skill__none">${t('noProject')}</span>`}
        </li>`; }).join('')}</ul>`
  });

  // ---- 7.4 Experiencia (línea de tiempo) ------------------------------
  createDeck({
    key: 'experiencia', num: '04', titleKey: 'm4', items: P.EXPERIENCE,
    stripe: e => `<span class="tl-date">${esc(L(e.short || e.date))}</span>`,   // corta en la tarjeta, larga en el detalle
    card: e => `<span class="card__name">${esc(L(e.name))}</span><span class="tag tag--${e.kind}">${icon(e.kind === 'work' ? 'i-work' : 'i-study')}${t(e.kind)}</span>`,
    detail: e => {
      const p = e.project && project(e.project);
      return `
        <p class="tag tag--${e.kind}">${icon(e.kind === 'work' ? 'i-work' : 'i-study')}${t(e.kind)}</p>
        <p class="exp__title">${esc(L(e.title))}</p>
        <p class="exp__place">${esc(e.place)}</p>
        <p class="exp__date label">${esc(L(e.date))}</p>
        ${(() => { const pts = L(e.points).filter(x => DRAFT || !x.includes(P.TODO));
                   return pts.length ? `<ul class="did">${pts.map(x => `<li>${todo(x)}</li>`).join('')}</ul>` : ''; })()}
        ${p ? `<a class="btn" href="#proyectos/${p.id}" data-nav><span>${t('seeProject')}: ${esc(L(p.name))}</span> →</a>` : ''}`;
    }
  });

  // ---- 7.5 Contacto (antes "Enlaces sociales") ------------------------
  createDeck({
    key: 'contacto', num: '05', titleKey: 'm5', items: LINKS,
    // El email, arriba del todo y con botón Copiar
    head: () => `
      <p class="contact-mail">
        <a class="contact-mail__addr" href="mailto:${esc(P.EMAIL)}">${esc(P.EMAIL)}</a>
        <button type="button" class="btn contact-mail__copy" data-copy="${esc(P.EMAIL)}"><span>${t('copy')}</span></button>
      </p>`,
    link: l => l.url ? { href: l.url, blank: !l.url.startsWith('mailto:') } : null,
    card: l => `<span class="card__name">${esc(L(l.name))}</span><span class="card__handle">${esc(l.handle)}</span>`,
    detail: l => `
      ${l.url
        ? `<a class="detail__row" href="${esc(l.url)}"${l.url.startsWith('mailto:') ? '' : ' target="_blank" rel="noopener"'}>`
        : `<span class="detail__row is-disabled">`}
        <span class="detail__icon">${icon(l.icon)}</span>
        <span class="detail__action">${esc(L(l.action))}</span>
        <span class="detail__open label">${l.url ? t('open') + ' →' : t('soon')}</span>
      ${l.url ? '</a>' : '</span>'}
      <p class="detail__handle">${esc(l.handle)}</p>
      <p class="detail__desc">${esc(L(l.desc))}</p>
      ${l.copy ? `<button type="button" class="btn detail__copy" data-copy="${esc(l.handle)}"><span>${t('copy')}</span></button>` : ''}`
  });

  /* 8. NAVEGACIÓN -------------------------------------------------------
     URLs:  #proyectos  ·  #proyectos/vigia-precios  ·  (vacío) = portada
     - Clic en tarjetas, menú y enlaces internos → pushState (el botón
       "atrás" del navegador funciona).
     - Cambiar con flechas o ratón → replaceState (no llena el historial).
     - Al cambiar de sección, el foco va al título de la sección.        */
  const summary = $('#resumen');
  const views = { home: $('#home'), resumen: summary, ...Object.fromEntries(Object.keys(decks).map(k => [k, $('#' + k)])) };
  let cur = { view: null, item: null };
  let busy = false, pending = null, lastSource = null;

  function parse() {
    let h = location.hash.slice(1);
    try { h = decodeURIComponent(h); } catch (e) {}
    let [v, item] = h.split('/');
    if (v === 'enlaces') v = 'contacto';            // enlaces antiguos siguen funcionando
    if (v === 'resumen' && summary) return { view: 'resumen', item: null };
    return decks[v] ? { view: v, item: item || null } : { view: 'home', item: null };
  }
  function replaceHash(h) {
    if (location.hash === '#' + h) return;          // sin cambios: no tocar el historial
    try { history.replaceState(null, '', '#' + h); } catch (e) { /* entorno sin historial: no pasa nada */ }
    cur.item = h.split('/')[1] || null;
  }
  function nav(hash, o = {}) {
    const target = hash ? '#' + hash : '';
    if (target !== location.hash) {
      const url = hash ? target : location.pathname + location.search;
      try { history[o.replace ? 'replaceState' : 'pushState'](null, '', url); }
      catch (e) { location.hash = hash; return; }
    }
    route(o);
  }

  function showView(next, initial) {
    Object.entries(views).forEach(([k, el]) => { el.hidden = k !== next.view; });
    // Solo una región principal a la vez: el resumen es «main» únicamente cuando se ve
    // (en el HTML lleva role="main" para la versión sin JavaScript)
    if (summary) next.view === 'resumen' ? summary.setAttribute('role', 'main') : summary.removeAttribute('role');
    Object.values(decks).forEach(d => d.close());
    document.body.dataset.view = next.view;
    window.scrollTo(0, 0);
    const deck = decks[next.view];
    if (deck) {
      if (!deck.rendered()) deck.render();         // cada sección se construye la primera vez que se abre
      const i = next.item ? deck.index(next.item) : -1;
      if (i >= 0) deck.select(i);
      deck.enter();
      if (i >= 0 && isMobile()) deck.open();      // enlace directo en móvil: ficha abierta
      else deck.focusTitle();
    } else if (next.view === 'resumen') {
      focus($(`.summary__lang[lang="${lang}"] .summary__title`, summary));   // foco al título (idioma visible)
    } else if (!initial) {
      focus(lastSource || menu.items[menu.active()]);   // volvemos a donde estábamos
    }
    setTimeout(water.measure, 1250);               // la luna se desplaza con la vista
  }

  async function route(o = {}) {
    if (busy) { pending = o; return; }
    const next = parse();
    const deck = decks[next.view];
    if (next.view !== cur.view) {
      busy = true;
      (o.initial || cur.view === null) ? showView(next, true) : await wipe(() => showView(next, false));
      cur = next;
      busy = false;
      if (pending) { const p = pending; pending = null; route(p); }
      return;
    }
    if (deck) {                                     // misma sección: cambia de elemento
      if (next.item) {
        const i = deck.index(next.item);
        if (i >= 0) deck.select(i);
        // Móvil: abre el panel. Escritorio: al "seleccionar" (clic/Enter) el foco pasa al detalle
        if (isMobile() || o.activate) deck.open();
      } else if (deck.isOpen()) {
        deck.close(); deck.focusCard();
      }
    }
    cur = next;
  }

  window.addEventListener('popstate', () => route());
  window.addEventListener('hashchange', () => route());
  mqMobile.addEventListener?.('change', () => Object.values(decks).forEach(d => d.close()));

  // Enlaces internos (menú, tarjetas, "Volver", saltos a proyectos)
  document.addEventListener('click', e => {
    const a = e.target.closest('a[data-nav]');
    if (!a || e.ctrlKey || e.metaKey || e.shiftKey || e.button) return;
    e.preventDefault();
    if (a.closest('#home')) lastSource = a;          // al volver, el foco regresa aquí
    nav(a.getAttribute('href').slice(1), { activate: a.hasAttribute('data-card') });
  });

  // Al usar el teclado, las ayudas de teclado del pie se ven al 100 %
  window.addEventListener('keydown', e => {
    if (['Tab', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Enter', 'Escape'].includes(e.key)) html.classList.add('kbd');
  }, true);
  window.addEventListener('pointerdown', () => html.classList.remove('kbd'), true);

  window.addEventListener('keydown', e => {
    if (!introDone || isTyping()) return;
    const deck = decks[cur.view];
    if (lightbox.open) return;                          // con el lightbox abierto manda él (Esc lo cierra)
    if (e.key === 'Escape' && deck) {
      e.preventDefault();
      deck.isOpen() ? nav(cur.view, { replace: true }) : nav('');
      return;
    }
    if (e.key === 'Escape' && cur.view === 'resumen') { e.preventDefault(); nav(''); return; }
    if (cur.view === 'resumen') return;
    if (deck) deck.onKey(e); else menu.onKey(e);
  });

  /* 9. MENÚ ------------------------------------------------------------ */
  const menu = (() => {
    const items = $$('.menu__item');
    let active = -1;
    const set = i => { active = i; items.forEach((el, k) => el.classList.toggle('is-active', k === i)); };
    items.forEach((el, i) => {
      el.addEventListener('pointermove', e => { if (e.pointerType === 'mouse' && active !== i) set(i); });
      el.addEventListener('focus', () => set(i));
    });
    // ↑ ↓ / Inicio / Fin en la portada, aunque el foco no esté en el menú
    function onKey(e) {
      const keys = { ArrowDown: 1, ArrowUp: -1, Home: 'first', End: 'last' };
      if (!(e.key in keys)) return;
      e.preventDefault();
      const c = items.indexOf(document.activeElement);
      const k = keys[e.key];
      const next = k === 'first' ? 0 : k === 'last' ? items.length - 1
        : c < 0 ? Math.max(active, 0) : (c + k + items.length) % items.length;
      items[next].focus();
    }
    const start = () => setTimeout(() => { if (active < 0) set(0); }, reduce ? 0 : 600);
    return { items, start, onKey, active: () => Math.max(active, 0) };
  })();

  /* 10. FONDO DE AGUA -------------------------------------------------- */
  // Líneas onduladas + reflejo de la luna. Se pausa con la pestaña oculta
  // y queda quieto con "reducir movimiento".
  const water = (() => {
    const canvas = $('#water'), ctx = canvas.getContext('2d'), moon = $('.bg__moon');
    let w = 0, h = 0, moonX = 0, raf = 0;
    const LINES = 14;
    function measure() {
      // En ≤ 1000 px la luna es el ::after de .id (esquina derecha del bloque del nombre)
      if (getComputedStyle(moon).display === 'none') {
        const r = $('.id').getBoundingClientRect();
        moonX = r.right - parseFloat(getComputedStyle($('.id'), '::after').width || 0) / 2;
      } else {
        const r = moon.getBoundingClientRect(); moonX = r.left + r.width / 2;
      }
      if (reduce) draw(0);
    }
    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      w = canvas.clientWidth; h = canvas.clientHeight;
      canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      measure();
    }
    function draw(ms) {
      const time = ms / 1000;
      ctx.clearRect(0, 0, w, h);
      for (let i = 0; i < LINES; i++) {
        const k = i / (LINES - 1);
        const y = h * (0.05 + 0.95 * Math.pow(k, 1.7));
        const amp = 1.2 + k * 6, freq = 0.006 + (1 - k) * 0.01;
        ctx.beginPath();
        for (let x = 0; x <= w + 24; x += 24) {
          const yy = y + Math.sin(x * freq + time * (0.35 + k * 0.4) + i * 1.7) * amp;
          x ? ctx.lineTo(x, yy) : ctx.moveTo(x, yy);
        }
        ctx.strokeStyle = `rgba(${i % 3 ? '31,107,255' : '95,227,255'},${0.05 + k * 0.12})`;
        ctx.lineWidth = 1; ctx.stroke();
        const len = (18 + k * 70) * (0.75 + 0.25 * Math.sin(time * 1.3 + i));
        const ry = y + Math.sin(moonX * freq + time * 0.6 + i) * amp, dx = Math.sin(time + i) * 4;
        ctx.beginPath(); ctx.moveTo(moonX - len / 2 + dx, ry); ctx.lineTo(moonX + len / 2 + dx, ry);
        ctx.strokeStyle = `rgba(220,235,255,${0.2 - k * 0.13})`; ctx.lineWidth = 1.5; ctx.stroke();
      }
    }
    const loop = ms => { draw(ms); raf = requestAnimationFrame(loop); };
    const play = () => { cancelAnimationFrame(raf); if (!reduce && !document.hidden) raf = requestAnimationFrame(loop); };
    function restart() { resize(); reduce ? (cancelAnimationFrame(raf), draw(0)) : play(); }
    window.addEventListener('resize', resize);
    document.addEventListener('visibilitychange', () => document.hidden ? cancelAnimationFrame(raf) : play());
    (window.requestIdleCallback || (f => setTimeout(f, 200)))(restart);   // no retrasa la carga
    return { restart, measure };
  })();
  mqReduce.addEventListener?.('change', e => { reduce = e.matches; water.restart(); });

  /* 11. LIGHTBOX DE CAPTURAS -------------------------------------------
     <dialog> nativo: atrapa el foco, Esc lo cierra y al cerrar el foco
     vuelve a la miniatura que lo abrió.                                    */
  const lightbox = $('#lightbox');
  const lbImg = $('img', lightbox);
  let lbOpener = null;
  document.addEventListener('click', e => {
    const b = e.target.closest('[data-zoom]');
    if (!b) return;
    const img = $('img', b);
    lbImg.src = img.currentSrc || img.src;
    lbImg.alt = img.alt;
    lbOpener = b;
    lightbox.showModal();
  });
  // Clic fuera de la imagen (en el fondo) también cierra
  // Al cerrar, la imagen sale con un fundido corto en vez de desaparecer de golpe
  // Esc también usa el fundido; si el navegador no deja interceptarlo, cierra de golpe.
  let lbClosing = false;
  async function closeLightbox() {
    if (lbClosing || !lightbox.open) return;
    if (reduce || !lightbox.animate) return lightbox.close();
    lbClosing = true;
    lightbox.classList.add('is-closing');
    await lightbox.animate([{ opacity: 1, transform: 'none' }, { opacity: 0, transform: 'scale(.97)' }],
      { duration: 180, easing: 'cubic-bezier(.4,0,1,1)', fill: 'forwards' }).finished.catch(() => {});
    lightbox.close();
    lightbox.getAnimations().forEach(a => a.cancel());
    lightbox.classList.remove('is-closing');
    lbClosing = false;
  }
  lightbox.addEventListener('click', e => { if (e.target === lightbox) closeLightbox(); });
  $('.lightbox__close', lightbox).addEventListener('click', closeLightbox);
  lightbox.addEventListener('cancel', e => { if (!reduce) { e.preventDefault(); closeLightbox(); } });
  lightbox.addEventListener('close', () => { focus(lbOpener); lbImg.removeAttribute('src'); });

  /* 12. RESUMEN: imprimir -------------------------------------------- */
  $$('[data-print]').forEach(b => b.addEventListener('click', () => window.print()));

  /* 13. BARRA DE BORRADOR ---------------------------------------------
     Solo en MODO = 'borrador'. Recuerda que la web no está lista para
     publicar y lista lo que falta.                                         */
  if (DRAFT) {
    const items = P.pendientes();
    const bar = document.createElement('div');
    bar.className = 'draftbar';
    bar.innerHTML = `
      <button type="button" class="draftbar__btn" aria-expanded="false" aria-controls="draftlist">
        <span class="sys">BORRADOR</span> · faltan ${items.length} datos <span aria-hidden="true">▾</span>
      </button>
      <div class="draftbar__panel" id="draftlist" hidden>
        <p>Cambia <code>MODO</code> a <code>'publicacion'</code> en <code>js/data.js</code> antes de publicar.</p>
        <ol>${items.map(x => `<li>${esc(x)}</li>`).join('')}</ol>
      </div>`;
    document.body.prepend(bar);
    const btn = $('.draftbar__btn', bar), panelEl = $('.draftbar__panel', bar);
    btn.addEventListener('click', () => {
      const openNow = panelEl.hidden;
      panelEl.hidden = !openNow;
      btn.setAttribute('aria-expanded', String(openNow));
    });
  }

  /* 14. ARRANQUE ------------------------------------------------------- */
  applyLang(lang);
  route({ initial: true });
  initIntro();
}
