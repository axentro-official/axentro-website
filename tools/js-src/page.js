/* Axentro page wiring: replaces all inline scripts and inline event handlers so the
   Content-Security-Policy can forbid inline JavaScript ('unsafe-inline' removed). */
(function () {
  'use strict';

  // Functions that markup may call through data-ax-on (allow-list; nothing else can be invoked).
  var ALLOWED = ['copyServiceLink', 'trackClick', 'trackService', 'trackVCardDownload', 'whatsapp'];

  // 1) Delegated click handling for elements carrying data-ax-on='[["fn",[args...]], ...]'
  document.addEventListener('click', function (ev) {
    var el = ev.target && ev.target.closest ? ev.target.closest('[data-ax-on]') : null;
    if (!el) return;
    var calls;
    try { calls = JSON.parse(el.getAttribute('data-ax-on')); } catch (e) { return; }
    if (el.hasAttribute('data-ax-prevent')) ev.preventDefault();
    for (var i = 0; i < calls.length; i++) {
      var fn = calls[i][0], args = calls[i][1] || [];
      if (ALLOWED.indexOf(fn) !== -1 && typeof window[fn] === 'function') {
        try { window[fn].apply(window, args); } catch (e) {}
      }
    }
  });

  // 2) Hero video: autoplay on larger screens only (saves mobile data)
  function heroVideo() {
    var v = document.querySelector('.video-wrapper video');
    if (!v || window.matchMedia('(max-width:767px)').matches) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    v.setAttribute('autoplay', '');
    v.load();
    var p = v.play();
    if (p && p.catch) p.catch(function () {});
  }

  // 3) Analytics init from a JSON data block (not executable, so allowed by CSP)
  function analytics() {
    var cfgEl = document.getElementById('ax-analytics');
    if (!cfgEl || !window.AxentroAnalytics) return;
    try { window.AxentroAnalytics.init(JSON.parse(cfgEl.textContent)); } catch (e) {}
  }

  function start() { heroVideo(); analytics(); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})();
