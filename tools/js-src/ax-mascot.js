/* Axentro interactive mascot.
   Replaces the static robot image on the assistant button with a living robot:
   waves hello, knocks on the screen, tilts its head, hides and peeks out, and
   shows short speech bubbles. Clicking it still opens the assistant chat. */
(function () {
  "use strict";
  if (window.__axMascot) return;
  window.__axMascot = true;

  var BASE = "/assets/images/mascot/";
  var FPS = 18;
  var CLIPS = {
    tilt:  { n: 48, cols: 8, w: 161, h: 300 },
    wave:  { n: 48, cols: 8, w: 161, h: 300 },
    knock: { n: 48, cols: 8, w: 161, h: 300 },
    hide:  { n: 48, cols: 8, w: 161, h: 300 }
  };
  var HIDE_HOLD = 15;   // frame where only the top of the helmet peeks out
  var HIDE_RISE = 24;   // frame where it starts rising back up

  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var ar = (document.documentElement.lang || "ar").toLowerCase().indexOf("ar") === 0;
  var T = ar ? {
    name:  "مساعد Axentro",
    hello: "أهلًا بيك في Axentro! إزاي أقدر أساعدك النهارده؟",
    knock: "أنا هنا لو محتاج أي مساعدة في مشروعك",
    found: "لقيتني! دوس عليّا ونبدأ كلام",
    peek:  "دوس عليّا",
    tips:  ["عندك فكرة مشروع؟ احكيلي عنها", "محتاج موقع أو نظام لشغلك؟ أنا معاك", "اسألني عن أي خدمة وأنا أوضحهالك"]
  } : {
    name:  "Axentro Assistant",
    hello: "Welcome to Axentro! How can I help you today?",
    knock: "I'm right here if you need help with your project",
    found: "You found me! Tap me and let's talk",
    peek:  "Tap me",
    tips:  ["Got a project idea? Tell me about it", "Need a website or a business system? I can help", "Ask me about any of our services"]
  };

  var css =
    ".ax-ai-fab::before{display:none!important}" +
    ".ax-ai-fab{background:transparent!important;border:0!important;box-shadow:none!important}" +
    ".ax-ai-fab .ax-mascot-cv{display:block;width:100%;height:100%;pointer-events:none;" +
    "filter:drop-shadow(0 6px 12px rgba(0,0,0,.45))}" +
    ".ax-ai-fab.ax-m-idle .ax-mascot-cv{animation:ax-m-breathe 4.5s ease-in-out infinite;transform-origin:center bottom}" +
    "@keyframes ax-m-breathe{0%,100%{transform:translateY(0)}50%{transform:translateY(-3px)}}" +
    ".ax-ai-fab:hover .ax-mascot-cv{filter:drop-shadow(0 8px 16px rgba(159,255,0,.28))}" +
    ".ax-m-bubble{position:absolute;bottom:calc(100% - 4px);left:4px;width:max-content;max-width:228px;" +
    "padding:10px 14px 11px;border-radius:16px 16px 16px 5px;text-align:start;" +
    "font:500 13px/1.6 'Cairo','Inter',system-ui,sans-serif;color:#f4f4f5;" +
    "background:linear-gradient(160deg,rgba(24,26,20,.94),rgba(10,10,12,.94));" +
    "border:1px solid rgba(159,255,0,.35);border-inline-start:3px solid #9fff00;" +
    "box-shadow:0 14px 34px rgba(0,0,0,.4),0 0 0 1px rgba(255,255,255,.04) inset,0 0 22px rgba(159,255,0,.12);" +
    "-webkit-backdrop-filter:blur(12px);backdrop-filter:blur(12px);" +
    "opacity:0;transform:translateY(8px) scale(.95);transform-origin:bottom left;" +
    "transition:opacity .28s ease,transform .28s cubic-bezier(.2,.9,.3,1.2);pointer-events:none;z-index:2}" +
    ".ax-m-bubble b{display:flex;align-items:center;gap:6px;margin-bottom:2px;font:700 11px/1.3 'Outfit','Cairo',sans-serif;" +
    "letter-spacing:.3px;color:#9fff00}" +
    ".ax-m-bubble b::before{content:'';width:7px;height:7px;border-radius:50%;background:#9fff00;box-shadow:0 0 8px #9fff00}" +
    ".ax-m-bubble::after{content:'';position:absolute;top:100%;left:18px;border:7px solid transparent;border-top-color:rgba(159,255,0,.35)}" +
    ".ax-m-bubble.show{opacity:1;transform:none}" +
    "[data-theme='light'] .ax-m-bubble{color:#15151a;background:linear-gradient(160deg,rgba(255,255,255,.97),rgba(244,247,238,.97));" +
    "border-color:rgba(77,124,15,.3);border-inline-start-color:#4d7c0f;box-shadow:0 14px 30px rgba(0,0,0,.14)}" +
    "[data-theme='light'] .ax-m-bubble b{color:#3f6b00}" +
    "[data-theme='light'] .ax-m-bubble b::before{background:#4d7c0f;box-shadow:none}" +
    ".ax-ai-fab.ax-m-hidden{cursor:pointer}" +
    "@media (max-width:768px){.ax-m-bubble{max-width:190px;font-size:12.5px;padding:9px 12px}}";

  function injectCss() {
    var s = document.createElement("style");
    s.id = "ax-mascot-style";
    s.textContent = css;
    document.head.appendChild(s);
  }

  var fab, cv, ctx, bubble, still = null, sheets = {}, loading = {};
  var state = "idle";           // idle | playing | hidden
  var anim = null, bubbleTimer = 0, idleTimer = 0, lastInteract = Date.now();
  var greeted = false;

  function load(name) {
    if (sheets[name] || loading[name]) return loading[name] || Promise.resolve(sheets[name]);
    loading[name] = new Promise(function (res) {
      var im = new Image();
      im.decoding = "async";
      im.onload = function () { sheets[name] = im; res(im); };
      im.onerror = function () { res(null); };
      im.src = BASE + name + ".webp";
    });
    return loading[name];
  }

  function size() {
    var r = fab.getBoundingClientRect();
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    cv.width = Math.max(1, Math.round(r.width * dpr));
    cv.height = Math.max(1, Math.round(r.height * dpr));
  }

  // Draw a frame contained in the button, anchored bottom-centre.
  function blit(img, sx, sy, sw, sh) {
    var cw = cv.width, ch = cv.height;
    var s = Math.min(cw / sw, ch / sh);
    var w = sw * s, h = sh * s;
    ctx.clearRect(0, 0, cw, ch);
    ctx.drawImage(img, sx, sy, sw, sh, (cw - w) / 2, ch - h, w, h);
  }
  function drawFrame(name, i) {
    var c = CLIPS[name], img = sheets[name];
    if (!img) return drawStill();
    blit(img, (i % c.cols) * c.w, Math.floor(i / c.cols) * c.h, c.w, c.h);
  }
  function drawStill() {
    if (still) blit(still, 0, 0, still.naturalWidth, still.naturalHeight);
  }

  function play(name, from, to, done) {
    stop();
    load(name).then(function (img) {
      if (!img || reduce) { if (done) done(); return; }
      state = "playing";
      fab.classList.remove("ax-m-idle");
      var i = from, last = 0, step = 1000 / FPS;
      function tick(t) {
        if (!last) last = t;
        if (t - last >= step) {
          last += step * Math.max(1, Math.floor((t - last) / step));
          drawFrame(name, i);
          i++;
          if (i > to) { anim = null; if (done) done(); return; }
        }
        anim = requestAnimationFrame(tick);
      }
      anim = requestAnimationFrame(tick);
    });
  }
  function stop() { if (anim) cancelAnimationFrame(anim); anim = null; }
  function toIdle() {
    state = "idle";
    fab.classList.add("ax-m-idle");
    fab.classList.remove("ax-m-hidden");
    drawStill();
    scheduleIdle();
  }

  function say(text, ms) {
    clearTimeout(bubbleTimer);
    bubble.textContent = "";
    var h = document.createElement("b");
    h.textContent = T.name;
    bubble.appendChild(h);
    bubble.appendChild(document.createTextNode(text));
    bubble.classList.add("show");
    // ms === 0 keeps the bubble up until the visitor taps the robot.
    if (ms !== 0) bubbleTimer = setTimeout(function () { bubble.classList.remove("show"); }, ms || 4000);
  }

  function panelOpen() {
    var p = document.getElementById("ax-ai-panel");
    return p && p.classList.contains("is-open");
  }

  function scheduleIdle() {
    clearTimeout(idleTimer);
    idleTimer = setTimeout(idleAct, 1500 + Math.random() * 1500);
  }
  function idleAct() {
    if (state !== "idle" || panelOpen() || document.hidden) return scheduleIdle();
    var quiet = Date.now() - lastInteract;
    if (quiet > 30000) return hide();
    var r = Math.random();
    if (r < 0.4) play("tilt", 0, 47, toIdle);
    else if (r < 0.65) { play("knock", 0, 47, toIdle); setTimeout(function () { say(T.knock, 3500); }, 700); }
    else if (r < 0.85) { play("tilt", 0, 47, toIdle); setTimeout(function () { say(T.tips[Math.floor(Math.random() * T.tips.length)], 3500); }, 500); }
    else play("wave", 0, 47, toIdle);
  }

  function hide() {
    play("hide", 0, HIDE_HOLD, function () {
      state = "hidden";
      fab.classList.add("ax-m-hidden");
      setTimeout(function () { if (state === "hidden") say(T.peek, 0); }, 500);
    });
  }
  function popUp() {
    clearTimeout(bubbleTimer);
    bubble.classList.remove("show");
    play("hide", HIDE_RISE, 47, function () { toIdle(); say(T.found, 4000); });
  }

  function greet() {
    if (greeted || panelOpen()) return;
    greeted = true;
    play("wave", 0, 47, toIdle);
    setTimeout(function () { say(T.hello, 4500); }, 350);
  }

  function interact() { lastInteract = Date.now(); }

  // Chat box: wrap long messages onto new lines and grow with the text.
  function autoGrow(e) {
    var t = e.target;
    if (!t || !t.classList || !t.classList.contains("ax-ai-textarea")) return;
    t.style.height = "auto";
    var h = Math.min(t.scrollHeight, 140);
    t.style.height = h + "px";
    t.style.overflowY = t.scrollHeight > 140 ? "auto" : "hidden";
  }
  document.addEventListener("input", autoGrow, true);
  function resetGrow() {
    setTimeout(function () {
      var t = document.querySelector(".ax-ai-textarea");
      if (t && !t.value) { t.style.height = ""; t.style.overflowY = "hidden"; }
    }, 80);
  }
  document.addEventListener("click", function (e) { if (e.target.closest && e.target.closest(".ax-ai-send-btn,.ax-ai-quick-btn")) resetGrow(); }, true);
  document.addEventListener("keydown", function (e) { if (e.key === "Enter" && !e.shiftKey) resetGrow(); }, true);

  function init() {
    fab = document.querySelector(".ax-ai-fab");
    if (!fab) return false;
    injectCss();
    var old = fab.querySelector(".ax-ai-mascot");
    cv = document.createElement("canvas");
    cv.className = "ax-mascot-cv";
    cv.setAttribute("aria-hidden", "true");
    ctx = cv.getContext("2d");
    bubble = document.createElement("span");
    bubble.className = "ax-m-bubble";
    bubble.setAttribute("aria-hidden", "true");
    fab.appendChild(bubble);

    still = new Image();
    still.decoding = "async";
    still.onload = function () {
      if (old) old.remove();
      fab.insertBefore(cv, fab.firstChild);
      size();
      toIdle();
      // Greet once the page has fully loaded; fetch the other clips only when the visitor engages.
      var afterLoad = function (fn) {
        if (document.readyState === "complete") setTimeout(fn, 300);
        else addEventListener("load", function () { setTimeout(fn, 300); }, { once: true });
      };
      afterLoad(function () { load("wave").then(function () { setTimeout(greet, reduce ? 200 : 600); }); });
      var warmed = false, warm = function () {
        if (warmed) return; warmed = true;
        ["tilt", "knock", "hide"].forEach(load);
      };
      ["scroll", "pointerdown", "touchstart", "mousemove", "keydown"].forEach(function (ev) {
        addEventListener(ev, warm, { passive: true, once: true });
      });
      afterLoad(function () { setTimeout(warm, 9000); });
    };
    still.src = BASE + "still.webp";

    // When hidden, the first tap brings it back instead of opening the chat.
    fab.addEventListener("click", function (e) {
      interact();
      if (state === "hidden") {
        e.stopImmediatePropagation();
        e.preventDefault();
        popUp();
      } else {
        bubble.classList.remove("show");
      }
    }, true);
    fab.addEventListener("mouseenter", function () {
      interact();
      if (state === "idle" && !reduce) play("tilt", 0, 47, toIdle);
    });
    ["scroll", "pointerdown", "keydown"].forEach(function (ev) {
      addEventListener(ev, interact, { passive: true });
    });
    addEventListener("resize", function () { size(); if (state === "hidden") drawFrame("hide", HIDE_HOLD); else if (state !== "playing") drawStill(); });
    return true;
  }

  function boot() {
    if (init()) return;
    // ai-assistant.js builds the button on DOMContentLoaded; wait for it.
    var tries = 0, t = setInterval(function () {
      if (init() || ++tries > 40) clearInterval(t);
    }, 150);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
