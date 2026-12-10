/* “La Católica” — Hojas que suben desde abajo (asistente y accesibilidad) y
   preferencias de accesibilidad: tamaño de texto, contraste, enlaces, espaciado,
   animaciones y lectura en voz alta. Las preferencias se guardan en este equipo. */
(function () {
  'use strict';
  var html = document.documentElement;
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var phone = window.matchMedia('(max-width: 767px)');

  /* ====================== Vidrio líquido ====================== */
  // La refracción del borde solo la dibuja Chromium (Safari y Firefox muestran vidrio esmerilado)
  var ua = navigator.userAgent;
  // Solo en computadoras: en celulares Android el filtro de refracción vuelve lento el scroll
  if (/Chrome\//.test(ua) && !/Edg\/|OPR\/|SamsungBrowser|Firefox/.test(ua) && !/iPhone|iPad|Android/.test(ua) && !html.classList.contains('touch')) html.classList.add('lg-refract');
  // Brillo que sigue al mouse o al dedo dentro de cada botón de vidrio
  document.addEventListener('pointermove', function (e) {
    var b = e.target.closest && e.target.closest('.a11y-btn, .header-cubicol, .menu-btn, .ask__fab');
    if (!b) return;
    var r = b.getBoundingClientRect();
    b.style.setProperty('--gx', ((e.clientX - r.left) / r.width * 100).toFixed(1) + '%');
    b.style.setProperty('--gy', ((e.clientY - r.top) / r.height * 100).toFixed(1) + '%');
  }, { passive: true });

  /* ====================== Hoja (sheet) ====================== */
  var scrim = $('[data-scrim]'), current = null, trigger = null;
  var FOCUSABLE = 'a[href], button:not([disabled]), input, [tabindex]:not([tabindex="-1"])';

  function moving() { return html.classList.contains('motion-full'); }

  function open(panel, from, focusEl) {
    if (current === panel) return;
    if (current) close(true);
    current = panel; trigger = from || null;
    panel.hidden = false;
    panel.style.transform = '';
    if (scrim) scrim.hidden = false;
    html.classList.add('sheet-open');
    if (trigger) trigger.setAttribute('aria-expanded', 'true');
    requestAnimationFrame(function () { requestAnimationFrame(function () {
      panel.classList.add('is-open');
      if (scrim) scrim.classList.add('is-on');
    }); });
    setTimeout(function () { (focusEl || $('.sheet__close', panel)).focus({ preventScroll: true }); }, moving() ? 260 : 0);
    panel.dispatchEvent(new CustomEvent('sheet:open'));
  }

  function close(instant) {
    if (!current) return;
    var panel = current, from = trigger;
    current = null; trigger = null;
    panel.classList.remove('is-open');
    if (scrim) scrim.classList.remove('is-on');
    html.classList.remove('sheet-open');
    if (from) from.setAttribute('aria-expanded', 'false');
    var done = function () {
      if (panel.classList.contains('is-open')) return;
      panel.hidden = true; panel.style.transform = '';
      if (scrim && !current) scrim.hidden = true;
    };
    if (instant || !moving()) done(); else setTimeout(done, 380);
    if (from && !instant) from.focus({ preventScroll: true });
    panel.dispatchEvent(new CustomEvent('sheet:close'));
  }

  if (scrim) scrim.addEventListener('click', function () { close(); });
  document.addEventListener('keydown', function (e) {
    if (!current) return;
    if (e.key === 'Escape') { e.preventDefault(); close(); return; }
    if (e.key !== 'Tab') return;
    var f = $$(FOCUSABLE, current).filter(function (el) { return el.offsetParent !== null; });
    if (!f.length) return;
    if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
    else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
  });

  // En celular, la hoja se cierra deslizándola hacia abajo desde su cabecera
  $$('.sheet').forEach(function (panel) {
    var head = $('.sheet__head', panel), y0 = null, dy = 0;
    $('.sheet__close', panel).addEventListener('click', function () { close(); });
    if (!head) return;
    head.addEventListener('pointerdown', function (e) {
      if (!phone.matches || e.target.closest('button')) return;
      y0 = e.clientY; dy = 0; panel.classList.add('is-dragging');
      head.setPointerCapture(e.pointerId);
    });
    head.addEventListener('pointermove', function (e) {
      if (y0 === null) return;
      dy = Math.max(0, e.clientY - y0);
      panel.style.transform = 'translateY(' + dy + 'px)';
    });
    function end() {
      if (y0 === null) return;
      y0 = null; panel.classList.remove('is-dragging');
      if (dy > 90) close(); else panel.style.transform = '';
    }
    head.addEventListener('pointerup', end);
    head.addEventListener('pointercancel', end);
  });

  window.LCSheet = { open: open, close: close, current: function () { return current; } };

  /* ====================== Preferencias de accesibilidad ====================== */
  var KEY = 'lc-a11y';
  var panel = $('#a11y-panel');
  var prefs = {};
  try { prefs = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) {}
  var systemReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches && !/[?&]motion=on/.test(location.search);

  function save() { try { localStorage.setItem(KEY, JSON.stringify(prefs)); } catch (e) {} }

  function apply() {
    [1, 2, 3].forEach(function (n) { html.classList.toggle('a11y-size-' + n, prefs.size === n); });
    ['contrast', 'links', 'spacing'].forEach(function (k) { html.classList.toggle('a11y-' + k, !!prefs[k]); });
    var still = !!prefs.still || systemReduced;
    html.classList.toggle('motion-reduced', still);
    html.classList.toggle('motion-full', !still);
    if (!panel) return;
    $$('[data-size]', panel).forEach(function (b) {
      var on = +b.getAttribute('data-size') === (prefs.size || 0);
      b.setAttribute('aria-checked', on ? 'true' : 'false');
      b.tabIndex = on ? 0 : -1;
    });
    $$('[data-pref]', panel).forEach(function (b) { b.setAttribute('aria-checked', prefs[b.getAttribute('data-pref')] ? 'true' : 'false'); });
    var any = prefs.size || prefs.contrast || prefs.links || prefs.spacing || prefs.still;
    $('[data-a11y-reset]', panel).hidden = !any;
    $$('[data-a11y-open]').forEach(function (b) { b.classList.toggle('is-active', !!any); });
  }

  if (panel) {
    $$('[data-a11y-open]').forEach(function (b) {
      b.addEventListener('click', function () { if (current === panel) close(); else open(panel, b); });
    });
    var sizes = $$('[data-size]', panel);
    sizes.forEach(function (b, i) {
      b.addEventListener('click', function () { prefs.size = +b.getAttribute('data-size'); save(); apply(); });
      b.addEventListener('keydown', function (e) {
        var d = e.key === 'ArrowRight' || e.key === 'ArrowDown' ? 1 : e.key === 'ArrowLeft' || e.key === 'ArrowUp' ? -1 : 0;
        if (!d) return;
        e.preventDefault();
        var n = sizes[Math.min(sizes.length - 1, Math.max(0, i + d))];
        n.focus(); n.click();
      });
    });
    $$('[data-pref]', panel).forEach(function (b) {
      b.addEventListener('click', function () {
        var k = b.getAttribute('data-pref');
        prefs[k] = !prefs[k]; save(); apply();
      });
    });
    $('[data-a11y-reset]', panel).addEventListener('click', function () {
      prefs = {}; save(); apply();
      $('[data-size="0"]', panel).focus();
    });
  }
  apply();

  /* ====================== Lectura en voz alta ====================== */
  var synth = window.speechSynthesis, readBtn = panel && $('[data-a11y-read]', panel), stopBar = $('[data-a11y-stop]');
  var queue = [], reading = false, voice = null;

  function pickVoice() {
    var vs = synth.getVoices();
    voice = vs.filter(function (v) { return /^es[-_](PE|419|MX|US|CO|AR)/i.test(v.lang); })[0] ||
      vs.filter(function (v) { return /^es/i.test(v.lang); })[0] || null;
  }
  function mark(el) {
    $$('.a11y-reading').forEach(function (x) { x.classList.remove('a11y-reading'); });
    if (el) {
      el.classList.add('a11y-reading');
      el.scrollIntoView({ block: 'center', behavior: moving() ? 'smooth' : 'auto' });
    }
  }
  function next() {
    if (!reading) return;
    var el = queue.shift();
    if (!el) { stop(); return; }
    var text = el.innerText.replace(/\s+/g, ' ').trim();
    if (!text) { next(); return; }
    mark(el);
    var u = new SpeechSynthesisUtterance(text);
    u.lang = voice ? voice.lang : 'es-PE';
    if (voice) u.voice = voice;
    u.rate = 0.95;
    u.onend = next;
    u.onerror = function () { if (reading) next(); };
    synth.speak(u);
  }
  function start() {
    var all = $$('main h1, main h2, main h3, main p, main li, main summary, main .faq__a').filter(function (el) {
      if (el.offsetParent === null || el.closest('[hidden], [aria-hidden="true"], .menu')) return false;
      // evita leer dos veces un texto que está dentro de otro elemento ya incluido
      var p = el.parentElement.closest('main p, main li, main h1, main h2, main h3, main summary');
      return !p;
    });
    var from = all.filter(function (el) { return el.getBoundingClientRect().bottom > 90; });
    queue = from.length ? from : all;
    reading = true;
    synth.cancel();
    if (stopBar) { stopBar.hidden = false; requestAnimationFrame(function () { stopBar.classList.add('is-on'); }); }
    close();
    next();
  }
  function stop() {
    reading = false; queue = [];
    synth.cancel(); mark(null);
    if (stopBar) { stopBar.classList.remove('is-on'); setTimeout(function () { if (!reading) stopBar.hidden = true; }, 300); }
  }
  if (synth && readBtn && window.SpeechSynthesisUtterance) {
    readBtn.hidden = false;
    pickVoice();
    if (typeof synth.addEventListener === 'function') synth.addEventListener('voiceschanged', pickVoice);
    readBtn.addEventListener('click', start);
    if (stopBar) $('button', stopBar).addEventListener('click', stop);
    window.addEventListener('pagehide', stop);
  }
})();
