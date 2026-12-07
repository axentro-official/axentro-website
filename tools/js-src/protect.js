/* Axentro content protection: discourages copying of images, code and design.
   Note: nothing sent to a browser can be made fully private; this blocks the
   casual routes (right-click, save/view-source shortcuts, image dragging). */
(function () {
  "use strict";
  if (window.__axProtect) return;
  window.__axProtect = true;

  function editable(t) {
    if (!t || !t.closest) return false;
    return !!t.closest("input,textarea,select,[contenteditable=''],[contenteditable='true'],.ax-ai-panel,a[href^='tel:'],a[href^='mailto:'],a[href*='wa.me']");
  }

  // No context menu (Save image / View source / Inspect) outside form fields.
  document.addEventListener("contextmenu", function (e) {
    if (!editable(e.target)) e.preventDefault();
  });

  // No dragging images, canvases or videos out of the page.
  document.addEventListener("dragstart", function (e) {
    var t = e.target;
    if (t && (t.tagName === "IMG" || t.tagName === "CANVAS" || t.tagName === "VIDEO")) e.preventDefault();
  });

  // Block the usual developer / save / source shortcuts.
  document.addEventListener("keydown", function (e) {
    var k = (e.key || "").toLowerCase();
    var mod = e.ctrlKey || e.metaKey;
    if (k === "f12" ||
        (mod && e.shiftKey && (k === "i" || k === "j" || k === "c" || k === "k")) ||
        (mod && e.altKey && (k === "i" || k === "j" || k === "c" || k === "u")) ||
        (mod && (k === "u" || k === "s" || k === "p") && !editable(e.target))) {
      e.preventDefault();
      e.stopPropagation();
    }
  }, true);

  // Text in the page can't be selected/copied, except form fields and contact links.
  var st = document.createElement("style");
  st.id = "ax-protect";
  st.textContent =
    "body{-webkit-user-select:none;user-select:none;-webkit-touch-callout:none}" +
    "input,textarea,select,[contenteditable],.ax-ai-panel,.ax-ai-panel *,a[href^='tel:'],a[href^='mailto:']" +
    "{-webkit-user-select:text;user-select:text;-webkit-touch-callout:default}" +
    "img,canvas,video{-webkit-user-drag:none;user-drag:none;pointer-events:auto}";
  (document.head || document.documentElement).appendChild(st);

  document.addEventListener("copy", function (e) {
    if (!editable(e.target)) e.preventDefault();
  });

  // A clear ownership notice for anyone who opens the console anyway.
  try {
    var ar = (document.documentElement.lang || "").indexOf("ar") === 0;
    console.log("%cAxentro", "font:800 28px Outfit,sans-serif;color:#9fff00;text-shadow:0 0 12px rgba(159,255,0,.5)");
    console.log("%c" + (ar
      ? "جميع الحقوق محفوظة © Axentro. محتوى هذا الموقع وتصميمه وأكواده ملكية خاصة، ويُمنع نسخها أو إعادة استخدامها بدون إذن كتابي."
      : "All rights reserved © Axentro. This site's content, design and code are proprietary and may not be copied or reused without written permission."),
      "font:600 13px sans-serif;color:#d4d4d8");
  } catch (e) {}
})();
