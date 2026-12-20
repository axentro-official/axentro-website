/* Axentro scroll-scrubbed cinematic background.
   A fixed canvas behind the page draws one frame of the film per scroll position:
   scrolling down plays it forward, scrolling up plays it back. */
(function () {
  "use strict";
  if (window.__axScrollBg) return;
  window.__axScrollBg = true;

  var BASE = "/assets/video/scroll/";
  var SETS = { d: { dir: "d/", count: 239 }, m: { dir: "m/", count: 120 } };

  var conn = navigator.connection || {};
  /* weak link, Save-Data or a low-memory phone: only the first frame, as a still picture (no film) */
  var LITE = !!(conn.saveData || /(^|-)2g|3g/.test(conn.effectiveType || "") || (navigator.deviceMemory && navigator.deviceMemory <= 2));
  /* tiny blurred copy of the first frame: shows at once, with a soft shimmer, until the real frame arrives */
  var PH = { m: "data:image/webp;base64,UklGRkQBAABXRUJQVlA4IDgBAADQBgCdASogACsAPt1or1EopaSipWmZEBuJYwC90Y1KRz077FFT0YpAPPIx8PGkN5RVDxKDviR1HS6bXzkDcAAA/s8W8GDTAiwEdlhprUVsd0RQtgtHJQT8iJPVG2lVMgUuIA91CgziUtoz1y2+zmsbx8Fn/m0iKgt7Z2lzLbQvX2oUzzmFzHipAgLHaBhnKqkJw4sb2Ub1xB1sjPPXkfNwqvx0PdKRkBeDjpgapwLwEj/s79bpJiWkdF957fUl1e8vr4XHtXcN9GurelbKNO7ZImN8N+gK5X+VqzC48aSCXg+OaVfAbJ79+OpLjXdtsYB0cbldjavp1mh7K+37JkJTHuNBs0iZktXrwvObMRsxhHhkRjCVeT4g60+zVO/iy5z/oijtCwlCWz0JoBW2m1DLSSlQZygAAAA=", d: "data:image/webp;base64,UklGRrQAAABXRUJQVlA4IKgAAACwBACdASogABIAPt1irE8opSSiKAqpEBuJQBYdhcuchnduZKibSi3BJ1knRY0AAP73gxptkne9RrPtk6TZhNXlMuk4M1RDRBTfvDzKiK2T4ZHgmwqNCXv0mOxIChk5tDzeDvgsimpWAvK2exo+o2CMsYeD6mxHk18vM/1QJAdLh1slUkKFa+o/6CA5Sb8jYBnvjZuZnqL9jLYSYEzCOKGix0644nkAAAA=" };
  var small = window.matchMedia("(max-width: 767px)").matches;
  var set = (small || conn.saveData) ? SETS.m : SETS.d;
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  var css =
    "#ax-sbg,#ax-sbg-veil{position:fixed;inset:0;pointer-events:none}" +
    "#ax-sbg{z-index:-3;overflow:hidden;background:#0a0b0a}" +
    "#ax-sbg::before{content:\"\";position:absolute;inset:-40px;background:var(--ax-ph) center/cover no-repeat;filter:blur(22px) saturate(110%);opacity:.85;transition:opacity .9s ease}" +
    "#ax-sbg::after{content:\"\";position:absolute;inset:0;background:linear-gradient(105deg,transparent 35%,rgba(255,255,255,.07) 50%,transparent 65%) 0 0/250% 100%;animation:ax-sbg-sh 1.6s linear infinite}" +
    "@keyframes ax-sbg-sh{from{background-position:130% 0}to{background-position:-130% 0}}" +
    "#ax-sbg.ready::after{display:none}#ax-sbg.ready::before{opacity:0}" +
    "#ax-sbg canvas{position:relative;width:100%;height:100%;display:block;opacity:0;transition:opacity .9s ease}" +
    "#ax-sbg.ready canvas{opacity:1}" +
    "@media (prefers-reduced-motion:reduce){#ax-sbg::after{animation:none;display:none}}" +
    /* veil: light enough to see the robot, dark enough for text */
    "#ax-sbg-veil{z-index:-2;transition:background .4s ease;" +
    "background:radial-gradient(ellipse at center,rgba(8,8,10,.38) 0%,rgba(8,8,10,.62) 70%,rgba(8,8,10,.8) 100%)}" +
    "[data-theme=\"light\"] #ax-sbg-veil{background:none}" +
    "body.ax-sbg-on{background-color:transparent}" +
    "html.ax-sbg-html{background-color:var(--bg-base)}" +
    /* stronger, crisper text over the film */
    "body.ax-sbg-on main h1,body.ax-sbg-on main h2,body.ax-sbg-on main h3{text-shadow:0 2px 14px rgba(0,0,0,.85),0 0 2px rgba(0,0,0,.6)}" +
    "body.ax-sbg-on main p,body.ax-sbg-on main li,body.ax-sbg-on main summary,body.ax-sbg-on .hero-services{color:#f1f1f3;text-shadow:0 1px 10px rgba(0,0,0,.9),0 0 2px rgba(0,0,0,.7)}" +
    "body.ax-sbg-on main p{font-weight:500}" +
    "[data-theme=\"light\"] body.ax-sbg-on main h1,[data-theme=\"light\"] body.ax-sbg-on main h2,[data-theme=\"light\"] body.ax-sbg-on main h3{color:#050507;text-shadow:0 0 18px rgba(255,255,255,1),0 0 6px rgba(255,255,255,1),0 0 2px #fff}" +
    "[data-theme=\"light\"] body.ax-sbg-on main p,[data-theme=\"light\"] body.ax-sbg-on main li,[data-theme=\"light\"] body.ax-sbg-on main summary,[data-theme=\"light\"] body.ax-sbg-on .hero-services{color:#0d0d10;font-weight:600;text-shadow:0 0 14px rgba(255,255,255,1),0 0 5px rgba(255,255,255,1),0 0 2px #fff}" +
    /* glass cards: see-through but solid enough to read */
    "body.ax-sbg-on .card{background:rgba(14,14,18,.5);-webkit-backdrop-filter:blur(14px) saturate(160%);backdrop-filter:blur(14px) saturate(160%);border-color:rgba(255,255,255,.14)}" +
    "[data-theme=\"light\"] body.ax-sbg-on .card{background:rgba(255,255,255,.62);border-color:rgba(0,0,0,.08)}" +
    "body.ax-sbg-on .card p,body.ax-sbg-on .card li{text-shadow:none}" +
    "body.ax-sbg-on .hero-title .muted{color:#fff}" +
    "[data-theme=\"light\"] body.ax-sbg-on .hero-title{color:#050507}" +
    "[data-theme=\"light\"] body.ax-sbg-on .hero-title .muted{color:#15151a}" +
    "body.ax-sbg-on footer{background:rgba(10,10,12,.55)}" +
    "[data-theme=\"light\"] body.ax-sbg-on footer{background:rgba(255,255,255,.6)}" +
    "body.ax-sbg-on #particles-canvas{opacity:.5}";

  var style = document.createElement("style");
  style.id = "ax-sbg-style";
  style.textContent = css;
  document.head.appendChild(style);

  var wrap = document.createElement("div");
  wrap.id = "ax-sbg";
  wrap.setAttribute("aria-hidden", "true");
  wrap.style.setProperty("--ax-ph", "url(" + (set === SETS.m ? PH.m : PH.d) + ")");
  var cv = document.createElement("canvas");
  wrap.appendChild(cv);
  var veil = document.createElement("div");
  veil.id = "ax-sbg-veil";
  veil.setAttribute("aria-hidden", "true");

  function mount() {
    document.body.insertBefore(veil, document.body.firstChild);
    document.body.insertBefore(wrap, document.body.firstChild);
    document.documentElement.classList.add("ax-sbg-html");
    document.body.classList.add("ax-sbg-on");
    start();
  }

  var ctx = cv.getContext("2d");
  var COUNT = set.count;
  var imgs = new Array(COUNT), ok = new Array(COUNT);
  var target = 0, current = 0, drawn = -1, running = false;

  function src(i) { return BASE + set.dir + "f" + ("00" + (i + 1)).slice(-3) + ".webp"; }

  // Coarse-to-fine load order so the whole film is scrubbable quickly, then sharpens.
  var order = [], seen = {};
  [16, 8, 4, 2, 1].forEach(function (step) {
    for (var i = 0; i < COUNT; i += step) if (!seen[i]) { seen[i] = 1; order.push(i); }
  });
  var next = 0, inflight = 0, MAXP = 4;
  // Until the visitor scrolls, only a light preview set (every 16th frame) is fetched,
  // and only after the page has finished loading, so first paint stays instant.
  var PREVIEW = LITE ? 1 : Math.ceil(COUNT / 16), limit = PREVIEW, ready = false;

  function pump() {
    if (!ready) return;
    while (inflight < MAXP && next < Math.min(limit, order.length)) load(order[next++]);
  }
  function unlock() {
    if (LITE || limit === order.length) return;
    limit = order.length; pump();
  }
  function load(i) {
    inflight++;
    var fin = function (im) {
      imgs[i] = im; ok[i] = true; inflight--; drawn = -1;
      if (i === 0 || !wrap.classList.contains("ready")) wrap.classList.add("ready");
      kick(); pump();
    };
    var fail = function () { inflight--; pump(); };
    var viaImg = function () {
      var im = new Image();
      im.decoding = "async";
      /* decode off the main thread first, so drawing a frame never stalls scrolling */
      im.onload = function () { (im.decode ? im.decode() : Promise.resolve()).catch(function () {}).then(function () { fin(im); }); };
      im.onerror = fail;
      im.src = src(i);
    };
    /* ImageBitmap: decoded from the bytes on a background thread, ready to draw at once */
    if (window.createImageBitmap && window.fetch) {
      fetch(src(i)).then(function (r) { if (!r.ok) throw 0; return r.blob(); })
        .then(function (b) { return createImageBitmap(b); }).then(fin, viaImg);
    } else viaImg();
  }


  function nearest(i) {
    if (ok[i]) return i;
    for (var d = 1; d < COUNT; d++) {
      if (i - d >= 0 && ok[i - d]) return i - d;
      if (i + d < COUNT && ok[i + d]) return i + d;
    }
    return -1;
  }
  function resize() {
    var dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    cv.width = Math.round(innerWidth * dpr);
    cv.height = Math.round(innerHeight * dpr);
    drawn = -1; kick();
  }
  function draw(i) {
    var k = nearest(i);
    if (k < 0 || k === drawn) return;
    drawn = k;
    var im = imgs[k], cw = cv.width, ch = cv.height;
    var iw = im.naturalWidth || im.width, ih = im.naturalHeight || im.height;
    var s = Math.max(cw / iw, ch / ih);
    var w = iw * s, h = ih * s;
    ctx.drawImage(im, (cw - w) / 2, (ch - h) / 2, w, h);
  }
  function measure() {
    var max = document.documentElement.scrollHeight - innerHeight;
    var p = max > 0 ? Math.min(1, Math.max(0, (window.scrollY || pageYOffset) / max)) : 0;
    target = p * (COUNT - 1);
  }
  function tick() {
    if (reduce) current = target;
    else current += (target - current) * 0.12;
    if (Math.abs(target - current) < 0.02) current = target;
    draw(Math.round(current));
    if (current !== target) requestAnimationFrame(tick);
    else running = false;
  }
  function kick() {
    if (!running) { running = true; requestAnimationFrame(tick); }
  }
  function onScroll() { measure(); kick(); unlock(); }

  function start() {
    resize(); measure();
    /* the first frame is fetched straight away, not after the whole page has loaded */
    if (next === 0) load(order[next++]);
    addEventListener("resize", function () { resize(); measure(); }, { passive: true });
    addEventListener("scroll", onScroll, { passive: true });
    // Page height can change after images/fonts load.
    addEventListener("pointerdown", unlock, { passive: true, once: true });
    addEventListener("touchstart", unlock, { passive: true, once: true });
    addEventListener("keydown", unlock, { once: true });
    function go() {
      ready = true; measure(); pump();
      if (window.scrollY > 0) unlock();
    }
    if (document.readyState === "complete") setTimeout(go, 50);
    else addEventListener("load", function () { setTimeout(go, 50); }, { once: true });
  }

  if (document.body) mount();
  else document.addEventListener("DOMContentLoaded", mount);
})();
