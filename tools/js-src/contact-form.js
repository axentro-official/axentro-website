/* Axentro — Contact form (injected into #contact). Sends to /api/assistant/contact */
(function () {
  "use strict";

  var ENDPOINT = "https://axentro.site/api/assistant/contact";

  var T = {
    ar: {
      title: "ابعتلنا تفاصيل مشروعك",
      subtitle: "اختار الخدمة واكتب احتياجك، وفريق Axentro هيتواصل معاك.",
      service: "الخدمة المطلوبة",
      servicePlaceholder: "اختار الخدمة",
      details: "وصف المشروع",
      detailsPlaceholder: "اكتب نبذة عن نشاطك وإيه اللي محتاجه… مثلاً: عندي عيادة أسنان وعايز نظام حجز مواعيد وتذكير للمرضى على الواتساب.",
      name: "الاسم",
      namePlaceholder: "اسمك بالكامل",
      phone: "رقم الموبايل / واتساب",
      phonePlaceholder: "مثال: 01xxxxxxxxx أو +971…",
      email: "البريد الإلكتروني",
      emailPlaceholder: "name@example.com",
      optional: "(اختياري)",
      submit: "إرسال الاستفسار",
      sending: "جاري الإرسال…",
      or: "أو تواصل معنا مباشرة",
      successTitle: "تم إرسال استفسارك بنجاح ✅",
      successText: "شكرًا يا {name}! استلمنا طلبك، وفريق Axentro هيراجعه ويتواصل معاك في أقرب وقت على الواتساب أو البريد الإلكتروني.",
      again: "إرسال استفسار آخر",
      errService: "اختار الخدمة المطلوبة.",
      errDetails: "اكتب وصف للمشروع (10 حروف على الأقل).",
      errName: "اكتب اسمك.",
      errPhone: "اكتب رقم موبايل صحيح.",
      errEmail: "البريد الإلكتروني مش صحيح.",
      errRate: "طلبات كتير ورا بعض. استنى دقيقة وجرّب تاني.",
      errNetwork: "حصلت مشكلة في الإرسال. جرّب تاني أو كلّمنا على واتساب.",
      notePre: "بإرسال النموذج، أنت توافق على ",
      noteLink: "سياسة الخصوصية",
      noteHref: "/privacy.html",
      services: [
        "تصميم وبرمجة المواقع",
        "مواقع البورتفوليو والمواقع الشخصية",
        "أنظمة الحجز والمواعيد أونلاين",
        "برامج إدارة العيادات",
        "المتاجر الإلكترونية",
        "أنظمة المخازن والمبيعات",
        "نظام إدارة العملاء CRM",
        "منيو QR والطلب أونلاين للمطاعم",
        "منصات العقارات",
        "أتمتة الأعمال بالذكاء الاصطناعي",
        "ربط الأنظمة و API",
        "لوحات التحكم والتقارير",
        "برمجيات وتطبيقات مخصصة",
        "خدمة أخرى"
      ]
    },
    en: {
      title: "Tell us about your project",
      subtitle: "Choose a service, describe what you need, and the Axentro team will get in touch.",
      service: "Service",
      servicePlaceholder: "Choose a service",
      details: "Project description",
      detailsPlaceholder: "Tell us about your business and what you need… e.g. I run a dental clinic and need online booking with WhatsApp reminders.",
      name: "Name",
      namePlaceholder: "Your full name",
      phone: "Phone / WhatsApp",
      phonePlaceholder: "e.g. +44 7…, +971…, +20 1…",
      email: "Email",
      emailPlaceholder: "name@example.com",
      optional: "(optional)",
      submit: "Send inquiry",
      sending: "Sending…",
      or: "Or contact us directly",
      successTitle: "Your inquiry has been sent ✅",
      successText: "Thank you, {name}! We received your request and the Axentro team will review it and contact you soon via WhatsApp or email.",
      again: "Send another inquiry",
      errService: "Please choose a service.",
      errDetails: "Please describe your project (at least 10 characters).",
      errName: "Please enter your name.",
      errPhone: "Please enter a valid phone number.",
      errEmail: "Please enter a valid email address.",
      errRate: "Too many requests. Please wait a minute and try again.",
      errNetwork: "Something went wrong. Please try again or message us on WhatsApp.",
      notePre: "By sending this form, you agree to our ",
      noteLink: "Privacy Policy",
      noteHref: "/en/privacy.html",
      services: [
        "Web design & development",
        "Portfolio & personal websites",
        "Online booking & appointment systems",
        "Clinic management software",
        "E-commerce stores",
        "Inventory & sales systems",
        "Custom CRM",
        "QR menu & online ordering",
        "Real estate platforms",
        "AI business automation",
        "Systems integration & APIs",
        "Dashboards & reporting",
        "Custom software & web apps",
        "Other"
      ]
    }
  };

  var CSS =
    ".ax-cf{max-width:760px;margin:0 auto 10px;text-align:start;background:var(--card-bg);-webkit-backdrop-filter:blur(15px) saturate(180%);backdrop-filter:blur(15px) saturate(180%);border:1px solid var(--glass-border);border-radius:24px;padding:clamp(20px,4vw,36px);box-shadow:var(--shadow)}" +
    ".ax-cf h3{font-family:'Outfit',sans-serif;font-size:clamp(1.2rem,2.6vw,1.5rem);margin-bottom:6px;color:var(--text)}" +
    ".ax-cf-sub{color:var(--muted);font-size:.95rem;margin-bottom:22px}" +
    ".ax-cf-grid{display:grid;grid-template-columns:1fr 1fr;gap:16px}" +
    ".ax-cf-full{grid-column:1 / -1}" +
    ".ax-cf-field{display:flex;flex-direction:column;gap:7px}" +
    ".ax-cf-field label{font-weight:600;font-size:.9rem;color:var(--text)}" +
    ".ax-cf-field label .req{color:#e5484d;margin-inline-start:3px}" +
    ".ax-cf-field label .opt{color:var(--muted);font-weight:400;margin-inline-start:4px;font-size:.8rem}" +
    ".ax-cf input,.ax-cf select,.ax-cf textarea{width:100%;background:var(--bg-base);color:var(--text);border:1px solid var(--glass-border);border-radius:10px;padding:12px 14px;font:inherit;font-size:.95rem;transition:border-color .2s,box-shadow .2s;-webkit-appearance:none;appearance:none}" +
    ".ax-cf select{background-image:linear-gradient(45deg,transparent 50%,var(--muted) 50%),linear-gradient(135deg,var(--muted) 50%,transparent 50%);background-position:calc(100% - 20px) 55%,calc(100% - 15px) 55%;background-size:5px 5px,5px 5px;background-repeat:no-repeat;padding-inline-end:38px}" +
    "html[dir=rtl] .ax-cf select{background-position:20px 55%,25px 55%}" +
    ".ax-cf textarea{min-height:130px;resize:vertical;line-height:1.6}" +
    ".ax-cf input:focus,.ax-cf select:focus,.ax-cf textarea:focus{outline:none;border-color:var(--accent);box-shadow:0 0 0 3px rgba(159,255,0,.18)}" +
    ".ax-cf [aria-invalid=true]{border-color:#e5484d}" +
    ".ax-cf-err{color:#e5484d;font-size:.8rem;min-height:1em}" +
    ".ax-cf-hp{position:absolute!important;left:0!important;top:0!important;width:1px!important;height:1px!important;padding:0!important;border:0!important;opacity:0!important;overflow:hidden!important;clip-path:inset(50%)!important;pointer-events:none!important}" +
    ".ax-cf-actions{margin-top:20px;display:flex;flex-direction:column;gap:10px;align-items:stretch}" +
    ".ax-cf-submit{background:var(--accent);color:var(--btn-text);border:none;border-radius:10px;padding:15px 24px;font-family:'Outfit',sans-serif;font-weight:700;font-size:1.05rem;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;gap:10px;box-shadow:0 10px 30px rgba(159,255,0,.2);transition:transform .2s,box-shadow .2s,opacity .2s}" +
    ".ax-cf-submit:hover:not(:disabled){transform:translateY(-2px);box-shadow:0 15px 40px rgba(159,255,0,.35)}" +
    ".ax-cf-submit:disabled{opacity:.6;cursor:wait}" +
    ".ax-cf-status{font-size:.9rem;color:#e5484d;text-align:center;min-height:1.2em}" +
    ".ax-cf-success{text-align:center;padding:10px 0}" +
    ".ax-cf-success .icon{width:64px;height:64px;margin:0 auto 14px;border-radius:50%;background:rgba(159,255,0,.15);display:flex;align-items:center;justify-content:center;font-size:1.8rem;color:var(--accent-text)}" +
    ".ax-cf-success h3{margin-bottom:10px}" +
    ".ax-cf-success p{max-width:520px;margin:0 auto 18px}" +
    ".ax-cf-again{background:transparent;border:1px solid var(--glass-border);color:var(--text);border-radius:10px;padding:11px 20px;font:inherit;cursor:pointer}" +
    ".ax-cf-again:hover{border-color:var(--accent)}" +
    ".ax-cf-or{margin:34px auto 0;color:var(--muted);font-size:.95rem;display:flex;align-items:center;gap:14px;max-width:520px}" +
    ".ax-cf-or::before,.ax-cf-or::after{content:'';flex:1;height:1px;background:var(--glass-border)}" +
    ".ax-cf-note{font-size:.8rem;color:var(--muted);text-align:center;margin:0}.ax-cf-note a{color:var(--accent-text);font-weight:600}" +
    ".ax-cf-busy{animation:ax-cf-pulse 1s ease-in-out infinite}@keyframes ax-cf-pulse{50%{opacity:.25;transform:translateX(-4px)}}" +
    "@media (max-width:640px){.ax-cf-grid{grid-template-columns:1fr}}";

  function lang() {
    var p = window.location.pathname;
    return p === "/en" || p.indexOf("/en/") === 0 ? "en" : "ar";
  }

  function el(tag, attrs, text) {
    var e = document.createElement(tag);
    if (attrs) for (var k in attrs) if (Object.prototype.hasOwnProperty.call(attrs, k)) e.setAttribute(k, attrs[k]);
    if (text != null) e.textContent = text;
    return e;
  }

  function field(id, labelText, control, opts) {
    var wrap = el("div", { class: "ax-cf-field" + (opts && opts.full ? " ax-cf-full" : "") });
    var label = el("label", { for: id }, labelText);
    if (opts && opts.required) label.appendChild(el("span", { class: "req", "aria-hidden": "true" }, "*"));
    if (opts && opts.optional) label.appendChild(el("span", { class: "opt" }, opts.optional));
    control.id = id;
    var err = el("div", { class: "ax-cf-err", id: id + "-err", "aria-live": "polite" });
    control.setAttribute("aria-describedby", id + "-err");
    wrap.appendChild(label);
    wrap.appendChild(control);
    wrap.appendChild(err);
    return wrap;
  }

  var root, orLine;

  function render() {
    var L = lang();
    var t = T[L];
    root.replaceChildren();

    var form = el("form", { novalidate: "", "aria-labelledby": "ax-cf-title" });
    form.appendChild(el("h3", { id: "ax-cf-title" }, t.title));
    form.appendChild(el("p", { class: "ax-cf-sub" }, t.subtitle));

    var grid = el("div", { class: "ax-cf-grid" });

    var service = el("select", { name: "service", required: "" });
    service.appendChild(el("option", { value: "", disabled: "", selected: "" }, t.servicePlaceholder));
    t.services.forEach(function (s) { service.appendChild(el("option", { value: s }, s)); });

    var details = el("textarea", { name: "details", required: "", maxlength: "3000", placeholder: t.detailsPlaceholder });
    var name = el("input", { name: "name", type: "text", required: "", maxlength: "100", autocomplete: "name", placeholder: t.namePlaceholder });
    var phone = el("input", { name: "phone", type: "tel", required: "", maxlength: "30", autocomplete: "tel", inputmode: "tel", dir: "ltr", placeholder: t.phonePlaceholder });
    var email = el("input", { name: "email", type: "email", maxlength: "150", autocomplete: "email", inputmode: "email", dir: "ltr", placeholder: t.emailPlaceholder });
    var hp = el("input", { name: "website", type: "text", tabindex: "-1", autocomplete: "off", class: "ax-cf-hp", "aria-hidden": "true" });

    grid.appendChild(field("ax-cf-service", t.service, service, { required: true, full: true }));
    grid.appendChild(field("ax-cf-details", t.details, details, { required: true, full: true }));
    grid.appendChild(field("ax-cf-name", t.name, name, { required: true }));
    grid.appendChild(field("ax-cf-phone", t.phone, phone, { required: true }));
    grid.appendChild(field("ax-cf-email", t.email, email, { optional: t.optional, full: true }));
    form.appendChild(grid);
    form.appendChild(hp);

    var actions = el("div", { class: "ax-cf-actions" });
    var submit = el("button", { type: "submit", class: "ax-cf-submit ripple-btn" });
    var icon = el("i", { class: "fas fa-paper-plane", "aria-hidden": "true" });
    var label = el("span", null, t.submit);
    submit.appendChild(icon);
    submit.appendChild(label);
    var status = el("div", { class: "ax-cf-status", role: "status", "aria-live": "polite" });
    actions.appendChild(submit);
    actions.appendChild(status);
    var note = el("p", { class: "ax-cf-note" }, t.notePre);
    var noteA = el("a", { href: t.noteHref }, t.noteLink);
    note.appendChild(noteA);
    note.appendChild(document.createTextNode("."));
    actions.appendChild(note);
    form.appendChild(actions);

    function setErr(input, msg) {
      var e = document.getElementById(input.id + "-err");
      if (e) e.textContent = msg || "";
      if (msg) input.setAttribute("aria-invalid", "true");
      else input.removeAttribute("aria-invalid");
    }

    function validate() {
      var ok = true;
      var first = null;
      function check(input, bad, msg) {
        setErr(input, bad ? msg : "");
        if (bad) { ok = false; if (!first) first = input; }
      }
      check(service, !service.value, t.errService);
      check(details, details.value.trim().length < 10, t.errDetails);
      check(name, name.value.trim().length < 2, t.errName);
      var digits = phone.value.replace(/[٠-٩]/g, function (d) { return "٠١٢٣٤٥٦٧٨٩".indexOf(d); }).replace(/\D/g, "");
      check(phone, digits.length < 8 || digits.length > 15, t.errPhone);
      check(email, email.value.trim() !== "" && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.value.trim()), t.errEmail);
      if (first) first.focus();
      return ok;
    }

    [service, details, name, phone, email].forEach(function (input) {
      input.addEventListener("input", function () { setErr(input, ""); status.textContent = ""; });
      input.addEventListener("change", function () { setErr(input, ""); });
    });

    form.addEventListener("submit", function (ev) {
      ev.preventDefault();
      status.textContent = "";
      if (!validate()) return;
      submit.disabled = true;
      label.textContent = t.sending;
      icon.className = "fas fa-paper-plane ax-cf-busy";
      var payload = {
        service: service.value,
        details: details.value.trim(),
        name: name.value.trim(),
        phone: phone.value.trim(),
        email: email.value.trim(),
        website: hp.value,
        language: L
      };
      var controller = typeof AbortController === "function" ? new AbortController() : null;
      var timer = setTimeout(function () { if (controller) controller.abort(); }, 20000);
      fetch(ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
        signal: controller ? controller.signal : undefined
      })
        .then(function (r) {
          return r.json().catch(function () { return {}; }).then(function (j) { return { status: r.status, body: j }; });
        })
        .then(function (res) {
          clearTimeout(timer);
          if (res.status === 200 && res.body && res.body.ok) {
            if (typeof window.trackClick === "function") window.trackClick("contact_form", "Form Submitted", "contact_section");
            showSuccess(payload.name);
            return;
          }
          throw { status: res.status };
        })
        .catch(function (err) {
          clearTimeout(timer);
          submit.disabled = false;
          label.textContent = t.submit;
          icon.className = "fas fa-paper-plane";
          status.textContent = err && err.status === 429 ? t.errRate : t.errNetwork;
        });
    });

    root.appendChild(form);
    if (orLine) orLine.textContent = t.or;
  }

  function showSuccess(personName) {
    var t = T[lang()];
    root.replaceChildren();
    var box = el("div", { class: "ax-cf-success", role: "status", tabindex: "-1" });
    var ic = el("div", { class: "icon", "aria-hidden": "true" });
    ic.appendChild(el("i", { class: "fas fa-check-circle" }));
    box.appendChild(ic);
    box.appendChild(el("h3", null, t.successTitle));
    box.appendChild(el("p", null, t.successText.replace("{name}", personName.split(/\s+/)[0] || personName)));
    var again = el("button", { type: "button", class: "ax-cf-again" }, t.again);
    again.addEventListener("click", render);
    box.appendChild(again);
    root.appendChild(box);
    box.focus();
  }

  function init() {
    var section = document.getElementById("contact");
    if (!section || document.getElementById("ax-contact-form")) return;
    var container = section.querySelector(".container") || section;
    var style = el("style", { id: "ax-cf-style" });
    style.textContent = CSS;
    document.head.appendChild(style);

    root = el("div", { class: "ax-cf", id: "ax-contact-form" });
    orLine = el("div", { class: "ax-cf-or" });
    var cta = container.querySelector(".cta");
    if (cta) {
      container.insertBefore(root, cta);
      container.insertBefore(orLine, cta);
    } else {
      container.appendChild(root);
    }
    render();
    window.addEventListener("axentro:languagechange", render);
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
