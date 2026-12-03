/* “La Católica” — Admisión 2027: lógica del recorrido hacia “Solicitar vacante”.
   Funciones puras (probadas con `node --test tests/`) + interfaz (pop-up, botón fijo,
   selector de edad, testimonios, preguntas frecuentes) que solo corre en el navegador. */
(function () {
  'use strict';

  var GRADES = {
    Kinder: ['Kinder I', 'Kinder II', 'Kinder III'],
    Primaria: ['1.º grado', '2.º grado', '3.º grado', '4.º grado', '5.º grado', '6.º grado'],
    Secundaria: ['1.º año', '2.º año', '3.º año', '4.º año', '5.º año']
  };
  var LEVEL_START = { Kinder: 3, Primaria: 6, Secundaria: 12 };
  var WA = 'https://wa.me/51994384050';

  function gradeForAge(age) {
    if (typeof age !== 'number' || age !== Math.floor(age)) return null;
    var levels = ['Kinder', 'Primaria', 'Secundaria'];
    for (var i = 0; i < levels.length; i++) {
      var k = levels[i], idx = age - LEVEL_START[k];
      if (idx >= 0 && idx < GRADES[k].length) return { level: k, grade: GRADES[k][idx] };
    }
    return null;
  }

  function param(search, name) {
    var m = new RegExp('[?&]' + name + '=([^&#]*)').exec(search || '');
    if (!m) return '';
    try { return decodeURIComponent(m[1].replace(/\+/g, ' ')); } catch (e) { return ''; } // enlace con % malformado
  }

  function parsePrefill(search) {
    var raw = param(search, 'nivel').toLowerCase(), nivel = '';
    Object.keys(GRADES).forEach(function (k) { if (k.toLowerCase() === raw) nivel = k; });
    var n = parseInt(param(search, 'grado'), 10);
    var grado = nivel && n >= 1 && n <= GRADES[nivel].length ? GRADES[nivel][n - 1] : '';
    return { nivel: nivel, grado: grado };
  }

  function formUrl(level, grade) {
    var i = GRADES[level] ? GRADES[level].indexOf(grade) : -1;
    return 'admision.html?nivel=' + encodeURIComponent(level) + (i >= 0 ? '&grado=' + (i + 1) : '') + '#solicitar';
  }

  function waText(f) {
    return [
      'Hola, deseo solicitar una vacante para el año escolar 2027 en “La Católica”.',
      'Apoderado: ' + f.nombre,
      'Celular: ' + f.telefono,
      'Nivel: ' + f.nivel + ' · ' + f.grado
    ].join('\n');
  }

  // Días enteros que faltan hasta una fecha 'AAAA-MM-DD' (0 si ya llegó o pasó)
  function daysUntil(iso, now) {
    var p = String(iso).split('-');
    var end = new Date(+p[0], +p[1] - 1, +p[2]);
    var today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    return Math.max(0, Math.round((end - today) / 86400000));
  }

  var LCAdm = { GRADES: GRADES, WA: WA, gradeForAge: gradeForAge, parsePrefill: parsePrefill, formUrl: formUrl, waText: waText, daysUntil: daysUntil };

  if (typeof module !== 'undefined' && module.exports) { module.exports = LCAdm; return; }
  window.LCAdm = LCAdm;

  /* ====================== Interfaz (solo navegador) ====================== */
  var html = document.documentElement;
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var DATA = window.LC_ADMISION || { seats: {} };
  function full() { return html.classList.contains('motion-full'); }
  function store(kind, key, val) { try { return val === undefined ? window[kind].getItem(key) : window[kind].setItem(key, val); } catch (e) { return null; } }

  /* ---------- Vacantes: rellena [data-seats="Nivel"] y [data-seats-total] ---------- */
  function fillSeats() {
    var seats = DATA.seats || {}, total = 0;
    Object.keys(seats).forEach(function (k) { total += seats[k]; });
    $$('[data-seats]').forEach(function (el) { var v = seats[el.getAttribute('data-seats')]; if (v != null) { el.textContent = v; el.setAttribute('data-count', v); } });
    $$('[data-seats-total]').forEach(function (el) { el.textContent = total; el.setAttribute('data-count', total); });
  }

  /* ---------- Pop-up “Admisión 2027” ---------- */
  function initPopup() {
    var pop = $('.adm-pop');
    if (!pop) return;
    var card = $('.adm-pop__card', pop), lastFocus = null;
    // Letras del título en <span> para la animación de entrada
    var i = 0;
    $$('.adm-pop__word, .adm-pop__year', pop).forEach(function (w) {
      var txt = w.textContent; w.setAttribute('aria-label', txt); w.textContent = '';
      txt.split('').forEach(function (c) { var s = document.createElement('span'); s.className = 'ch'; s.setAttribute('aria-hidden', 'true'); s.style.setProperty('--i', i++); s.textContent = c; w.appendChild(s); });
    });
    function focusables() { return $$('a[href], button', card).filter(function (el) { return el.offsetParent !== null; }); }
    // Mientras el pop-up está abierto, el resto de la página queda inerte (sin foco ni clics)
    function setInert(on) {
      Array.prototype.forEach.call(document.body.children, function (el) {
        if (el !== pop && el.tagName !== 'SCRIPT') { if (on) el.setAttribute('inert', ''); else el.removeAttribute('inert'); }
      });
    }
    function onKey(e) {
      if (pop.hidden) return;
      if (e.key === 'Escape') { e.preventDefault(); close(); return; }
      if (e.key !== 'Tab') return;
      var f = focusables(), first = f[0], last = f[f.length - 1];
      if (!card.contains(document.activeElement)) { e.preventDefault(); (e.shiftKey ? last : first).focus(); }
      else if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
    function open() {
      if (document.body.classList.contains('menu-open')) return;
      store('sessionStorage', 'lc-adm-pop', '1');
      lastFocus = document.activeElement;
      pop.hidden = false;
      html.classList.add('adm-pop-open');
      setInert(true);
      document.addEventListener('keydown', onKey);
      requestAnimationFrame(function () { requestAnimationFrame(function () { pop.classList.add('is-open'); }); });
      setTimeout(function () { var c = $('.adm-pop__close', pop); if (c) c.focus(); }, 60);
      document.dispatchEvent(new CustomEvent('adm:pop', { detail: true }));
    }
    function close() {
      if (pop.hidden) return;
      pop.classList.remove('is-open');
      html.classList.remove('adm-pop-open');
      setInert(false);
      document.removeEventListener('keydown', onKey);
      setTimeout(function () { if (!pop.classList.contains('is-open')) pop.hidden = true; }, full() ? 380 : 300);
      if (lastFocus && lastFocus.focus) lastFocus.focus();
      document.dispatchEvent(new CustomEvent('adm:pop', { detail: false }));
    }
    $$('[data-adm-close]', pop).forEach(function (b) { b.addEventListener('click', close); });
    $('.adm-pop__cta', pop).addEventListener('click', close);
    LCAdm.openPopup = open; LCAdm.closePopup = close;

    // En el inicio sale siempre, como anuncio; en las demás páginas, una vez por visita
    var home = document.body.getAttribute('data-page') === 'inicio';
    if ((!home && store('sessionStorage', 'lc-adm-pop')) || location.hash === '#solicitar') return;
    function schedule() { setTimeout(open, home ? 700 : 1500); }
    if (html.classList.contains('is-ready')) schedule();
    else {
      var mo = new MutationObserver(function () { if (html.classList.contains('is-ready')) { mo.disconnect(); schedule(); } });
      mo.observe(html, { attributes: true, attributeFilter: ['class'] });
    }
  }

  /* ---------- Botón fijo “Solicitar vacante” en celular ---------- */
  function initStickyCta() {
    var bar = $('.adm-bar');
    if (!bar) return;
    var mq = window.matchMedia('(max-width: 767px)');
    var covered = {}, popOpen = false, ticking = false;
    function update() {
      ticking = false;
      var blocked = Object.keys(covered).some(function (k) { return covered[k]; });
      var show = mq.matches && window.scrollY > 0.6 * innerHeight && !blocked && !popOpen && !document.body.classList.contains('menu-open');
      bar.classList.toggle('is-shown', show);
      document.body.classList.toggle('has-adm-bar', mq.matches);
    }
    function req() { if (!ticking) { ticking = true; requestAnimationFrame(update); } }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { covered[en.target.id || en.target.className] = en.isIntersecting; });
      req();
    });
    $$('#solicitar, .pre-footer, .footer, footer').forEach(function (el) { io.observe(el); });
    document.addEventListener('adm:pop', function (e) { popOpen = e.detail; req(); });
    new MutationObserver(req).observe(document.body, { attributes: true, attributeFilter: ['class'] });
    window.addEventListener('scroll', req, { passive: true });
    window.addEventListener('resize', req);
    req();
  }

  /* ---------- Selector “¿Qué edad tiene su hijo?” ---------- */
  function initAgePicker() {
    var box = $('[data-age-result]');
    if (!box) return;
    var btns = $$('[data-age]');
    btns.forEach(function (b) {
      b.addEventListener('click', function () {
        btns.forEach(function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
        var age = parseInt(b.getAttribute('data-age'), 10), g = gradeForAge(age);
        box.hidden = false;
        if (!g) {
          box.innerHTML = '<p class="age__level">Conversemos su caso</p><p class="age__seats">Escríbanos y le orientamos sobre el grado adecuado.</p><a class="btn btn--gold btn--xl" href="' + WA + '" target="_blank" rel="noopener">Escríbanos por WhatsApp</a>';
        } else {
          var seats = (DATA.seats || {})[g.level];
          box.innerHTML = '<p class="age__eyebrow">Para el año escolar 2027 le corresponde</p>' +
            '<p class="age__level">' + g.level + ' · <em>' + g.grade + '</em></p>' +
            (seats != null ? '<p class="age__seats"><i class="ph-fill ph-users-three" aria-hidden="true"></i> Quedan <b>' + seats + '</b> vacantes en ' + g.level + '</p>' : '') +
            '<a class="btn btn--gold btn--xl btn--shine" href="' + formUrl(g.level, g.grade) + '">Solicitar vacante para ' + g.grade + ' <i class="ph-fill ph-arrow-right" aria-hidden="true"></i></a>';
        }
        box.classList.remove('is-in'); void box.offsetWidth; box.classList.add('is-in');
      });
    });
  }

  /* ---------- Testimonios de familias ---------- */
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function initTestimonials() {
    var track = $('[data-testi]');
    if (!track || !DATA.testimonials) return;
    track.innerHTML = DATA.testimonials.map(function (t, i) {
      return '<figure class="testi__card"><blockquote>“' + esc(t.text) + '”</blockquote>' +
        '<figcaption><b>' + esc(t.name) + '</b><span>Familia de ' + esc(t.child) + '</span></figcaption></figure>';
    }).join('');
  }

  /* ---------- Preguntas frecuentes (acordeón accesible con <details>) ---------- */
  function renderFaq() {
    var list = $('[data-faq]');
    if (!list || !DATA.faq) return;
    list.innerHTML = DATA.faq.map(function (f, i) {
      return '<details class="faq__item" data-reveal style="--d:' + Math.min(i, 6) * 60 + 'ms"' + (i === 0 ? ' open' : '') + '>' +
        '<summary><span>' + esc(f.q) + '</span><i class="ph-fill ph-plus" aria-hidden="true"></i></summary>' +
        '<div class="faq__a"><p>' + esc(f.a) + (f.link ? ' <a href="' + f.link + '">Ver detalle</a>' : '') + '</p></div></details>';
    }).join('');
  }

  /* ---------- Fechas clave de admisión ---------- */
  var MONTHS = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
  function longDate(iso) { var p = iso.split('-'); return parseInt(p[2], 10) + ' de ' + MONTHS[parseInt(p[1], 10) - 1] + ' de ' + p[0]; }
  function renderCalendar() {
    var ul = $('[data-adm-calendar]');
    if (!ul || !DATA.calendar) return;
    ul.innerHTML = DATA.calendar.map(function (c) {
      return '<li class="date-chip" data-reveal="scale"><small>' + esc(c.label) + '</small><b>' + longDate(c.date) + '</b></li>';
    }).join('');
  }

  /* ---------- Cuenta regresiva al cierre de matrícula ---------- */
  function fillCountdown() {
    if (!DATA.closeDate) return;
    var d = LCAdm.daysUntil(DATA.closeDate, new Date());
    $$('[data-days-left]').forEach(function (el) { el.textContent = d; el.setAttribute('data-count', d); });
  }

  /* ---------- Reels: carrusel 3D; el del centro carga el reproductor oficial de Instagram ---------- */
  function initReels() {
    var cf = $('[data-coverflow]');
    if (!cf) return;
    var cards = $$('.cf__card', cf), n = cards.length, active = 0, visible = false;
    var dots = $('.cf__dots', cf);
    cards.forEach(function (c, i) {
      var d = document.createElement('span'); dots.appendChild(d);
      c.addEventListener('click', function (e) { if (i !== active && !e.target.closest('.cf__btn')) go(i); });
    });
    function offset(i) { var o = i - active; if (o > n / 2) o -= n; if (o < -n / 2) o += n; return o; }
    // El reproductor de Instagram muestra el reel 9:16 dentro de un cuadro 4:5 con una cabecera de 54 px:
    // se agranda el iframe y se recorta para que solo se vea el video
    function sizeFrame(c) {
      var f = $('iframe', c); if (!f) return;
      var w = c.offsetWidth, fw = w * 1.4222;
      f.style.width = fw + 'px'; f.style.left = (-(fw - w) / 2) + 'px';
      f.style.height = (54 + fw * 1.25 + 2) + 'px';
    }
    function load() {
      cards.forEach(function (c, i) {
        var box = $('.cf__ig', c), f = $('iframe', box);
        if (i === active && visible) {
          if (!f) {
            f = document.createElement('iframe');
            f.src = 'https://www.instagram.com/reel/' + c.getAttribute('data-reel') + '/embed/';
            f.title = c.querySelector('.cf__title').textContent + ' (reel de Instagram)';
            f.loading = 'lazy'; f.allow = 'autoplay; encrypted-media; picture-in-picture'; f.setAttribute('scrolling', 'no');
            f.addEventListener('load', function () { c.classList.add('is-loaded'); });
            box.appendChild(f); sizeFrame(c);
          }
        } else if (f) { box.removeChild(f); c.classList.remove('is-loaded'); }
      });
    }
    function layout() {
      var w = cards[0].offsetWidth, step = Math.min(w * 0.62, innerWidth * 0.3);
      cards.forEach(function (c, i) {
        var o = offset(i), a = Math.abs(o);
        var x = o === 0 ? 0 : Math.sign(o) * (step + (a - 1) * step * 0.62);
        c.style.transform = 'translate3d(' + x.toFixed(1) + 'px,0,' + (-a * 140) + 'px) rotateY(' + (-Math.sign(o) * Math.min(a, 2) * 18) + 'deg)';
        c.style.zIndex = 10 - a;
        c.style.opacity = a > 2 ? 0 : 1;
        c.classList.toggle('is-active', o === 0);
        c.classList.toggle('is-far', a > 2);
        c.setAttribute('aria-hidden', o === 0 ? 'false' : 'true');
        $$('a, iframe', c).forEach(function (el) { el.tabIndex = o === 0 ? 0 : -1; });
        sizeFrame(c);
      });
      Array.prototype.forEach.call(dots.children, function (d, i) { d.classList.toggle('is-on', i === active); });
    }
    var t = null;
    function go(i) { active = (i % n + n) % n; layout(); clearTimeout(t); t = setTimeout(load, 450); }
    cf.addEventListener('click', function (e) { var g = e.target.closest('[data-cf-go]'); if (g) go(active + (+g.getAttribute('data-cf-go'))); });
    cf.addEventListener('keydown', function (e) {
      if (e.target.tagName === 'IFRAME') return;
      if (e.key === 'ArrowLeft') { e.preventDefault(); go(active - 1); }
      if (e.key === 'ArrowRight') { e.preventDefault(); go(active + 1); }
    });
    // Deslizar con el dedo (fuera del video)
    var sx = null, sy = 0;
    cf.addEventListener('touchstart', function (e) { sx = e.touches[0].clientX; sy = e.touches[0].clientY; }, { passive: true });
    cf.addEventListener('touchend', function (e) {
      if (sx === null) return;
      var dx = e.changedTouches[0].clientX - sx, dy = e.changedTouches[0].clientY - sy; sx = null;
      if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) go(active + (dx < 0 ? 1 : -1));
    }, { passive: true });
    // El reproductor solo se carga cuando el carrusel se acerca a la pantalla
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (en) { if (en[0].isIntersecting && !visible) { visible = true; load(); } }, { rootMargin: '300px 0px' }).observe(cf);
    } else { visible = true; }
    window.addEventListener('resize', layout);
    layout(); load();
  }

  /* ---------- Anuncio pequeño "Matrículas 2027" que aparece cada cierto tiempo ---------- */
  function initToast() {
    var box = $('.adm-toast');
    if (!box) return;
    var txt = $('[data-toast-text]', box), k = 0, timer = null, hideT = null;
    var seats = 0; Object.keys(DATA.seats || {}).forEach(function (s) { seats += DATA.seats[s]; });
    var msgs = [
      'Quedan solo <b>' + seats + '</b> vacantes para Kinder, Primaria y Secundaria.',
      'Faltan <b>' + (DATA.closeDate ? LCAdm.daysUntil(DATA.closeDate, new Date()) : '') + ' días</b> para el cierre de matrícula.',
      'Agende una <b>visita guiada</b> y conozca el colegio con su hijo.'
    ];
    function blocked() {
      return html.classList.contains('adm-pop-open') || document.body.classList.contains('menu-open') ||
        ($('#solicitar') && (function (r) { return r.top < innerHeight && r.bottom > 0; })($('#solicitar').getBoundingClientRect()));
    }
    function show() {
      if (blocked()) { schedule(15000); return; }
      txt.innerHTML = msgs[k++ % msgs.length];
      box.hidden = false;
      requestAnimationFrame(function () { requestAnimationFrame(function () { box.classList.add('is-in'); }); });
      clearTimeout(hideT); hideT = setTimeout(hide, 9000);
      schedule(45000);
    }
    function hide() { box.classList.remove('is-in'); setTimeout(function () { if (!box.classList.contains('is-in')) box.hidden = true; }, 500); }
    function schedule(ms) { clearTimeout(timer); timer = setTimeout(show, ms); }
    $('.adm-toast__x', box).addEventListener('click', function () { hide(); schedule(90000); });
    box.addEventListener('pointerenter', function () { clearTimeout(hideT); });
    box.addEventListener('pointerleave', function () { clearTimeout(hideT); hideT = setTimeout(hide, 4000); });
    schedule(document.body.getAttribute('data-page') === 'inicio' ? 18000 : 12000);
  }

  fillSeats();
  fillCountdown();
  initReels();
  initToast();
  renderFaq();
  renderCalendar();
  initAgePicker();
  initTestimonials();
  initPopup();
  initStickyCta();
})();
