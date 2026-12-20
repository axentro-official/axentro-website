# -*- coding: utf-8 -*-
"""Builds /work/ (Arabic) and /en/work/ (English): the Axentro portfolio of delivered projects.
Called from build_service_pages.py, edit the projects in work_content.py."""
import json
import build_service_pages as b
from work_content import PROJECTS

E = b.E
PORTFOLIO = "https://ahmed.axentro.site/"
T = {
    "ar": {
        "title": "أعمالنا | مواقع وأنظمة نفذتها اكسنترو Axentro",
        "desc": "أعمال نفذتها اكسنترو: أنظمة مبيعات ومخازن، منصة تراخيص برامج، متجر ملابس إلكتروني، طلبات بالـ QR للمطاعم، منصات حجز، حضور وانصراف ببصمة الوجه، وتحليل بالذكاء الاصطناعي.",
        "tagline": "أعمال اكسنترو", "h1": "أعمالنا",
        "lead": "نماذج مختارة من المواقع والأنظمة التي صممتها وطورتها Axentro لعملائها في قطاعات التجزئة والمطاعم والخدمات والتقنية، من الفكرة حتى الإطلاق.",
        "challenge": "التحدي", "solution": "الحل", "features": "أهم المميزات", "visit": "زيارة الموقع",
        "stats": [(12, "+", "", "مشروع منفذ"), (6, "+", "", "قطاعات أعمال"), (100, "", "%", "تنفيذ ومتابعة عن بُعد")], "lang_v": "AR · EN", "lang_l": "واجهات عربية وإنجليزية",
        "final_t": "عايز مشروع زي ده لشغلك؟", "cta": "اطلب عرض سعر على واتساب", "arrow": "fa-arrow-left",
        "msg": "مرحبًا فريق Axentro،\nشفت صفحة أعمالكم وعايز أعمل مشروع مشابه.\nبانتظار تواصلكم، شكرًا.",
    },
    "en": {
        "title": "Our Work | Websites & Business Systems by Axentro",
        "desc": "Real projects delivered by Axentro: sales and inventory systems, a licensing platform, an e-commerce store, QR restaurant ordering, booking platforms, face-recognition attendance and AI analytics.",
        "tagline": "Axentro Work", "h1": "Our Work",
        "lead": "A selection of websites and business systems designed and built by Axentro for clients in retail, hospitality, services and technology, from idea to launch.",
        "challenge": "Challenge", "solution": "Solution", "features": "Key features", "visit": "Visit live site",
        "stats": [(12, "+", "", "Delivered projects"), (6, "+", "", "Industries served"), (100, "", "%", "Remote delivery and support")], "lang_v": "AR · EN", "lang_l": "Arabic and English interfaces",
        "final_t": "Want a project like this for your business?", "cta": "Get a quote on WhatsApp", "arrow": "fa-arrow-right",
        "msg": "Hello Axentro team,\nI saw your work page and would like a similar project.\nThanks.",
    },
}
CSS = """<style>.work-cards{margin-top:0;text-align:start}.work-cards .service-img{aspect-ratio:16/10;object-position:top}.work-cards h3{margin:12px 0 8px}.work-cards p{margin:0}.work-tags{display:flex;flex-wrap:wrap;gap:6px;margin-top:4px}.work-tags span{font-size:.72rem;padding:3px 9px;border-radius:999px;border:1px solid var(--glass-border);color:var(--muted)}.work-feats{list-style:none;margin:10px 0 0;padding:12px 0 0;border-top:1px solid var(--glass-border);display:grid;gap:7px}.work-feats li{position:relative;padding-inline-start:18px;color:var(--muted);font-size:.9rem;line-height:1.6}.work-feats li::before{content:"";position:absolute;inset-inline-start:0;top:.62em;width:7px;height:7px;border-radius:50%;background:var(--accent)}.work-stats{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:14px;max-width:860px;margin:30px auto 0}.ws{background:var(--card-bg);border:1px solid var(--glass-border);border-radius:18px;padding:18px 12px;display:flex;flex-direction:column;gap:4px;align-items:center}.ws strong{font-family:'Outfit',sans-serif;font-size:clamp(1.6rem,3.2vw,2.2rem);font-weight:800;color:var(--text);line-height:1.1;font-variant-numeric:tabular-nums}.ws span{font-size:.85rem;color:var(--muted)}@media (max-width:700px){.work-stats{grid-template-columns:repeat(2,minmax(0,1fr))}}</style>"""


def work_page(lang):
    t, u = T[lang], b.UI[lang]
    canonical = b.SITE + ("/work/" if lang == "ar" else "/en/work/")
    crumbs = [(u["home"], u["home_url"]), (t["h1"], None)]
    jsonld = {"@context": "https://schema.org", "@graph": [
        b.ORG,
        {"@type": "CollectionPage", "@id": canonical + "#webpage", "url": canonical, "name": t["title"],
         "description": t["desc"], "inLanguage": lang, "isPartOf": {"@id": b.SITE + "/#website"}},
        {"@id": canonical + "#breadcrumb", **b.breadcrumb_ld(crumbs)},
        {"@type": "ItemList", "name": t["h1"], "itemListElement": [
            {"@type": "ListItem", "position": i + 1, "name": p[lang][0]} for i, p in enumerate(PROJECTS)]},
    ]}
    cards = []
    for i, p in enumerate(PROJECTS):
        name, desc, feats = p[lang]
        cards.append(f'''<div class="card-wrapper"><div class="card"><div class="glare-card"></div><div class="card-content">
<img class="service-img" src="/assets/images/work/{p["id"]}-640.webp" srcset="/assets/images/work/{p["id"]}-640.webp 640w, /assets/images/work/{p["id"]}-1200.webp 1200w" sizes="(max-width: 700px) 92vw, 380px" alt="{E(name)}" width="640" height="400" loading="{"eager" if i < 2 else "lazy"}" decoding="async">
<h3>{E(name)}</h3><p>{E(desc)}</p>
<ul class="work-feats">{"".join(f"<li>{E(f)}</li>" for f in feats)}</ul>
</div></div></div>''')
    body = f'''
<body>
  <a href="#main-content" class="skip-link">{"تخطي إلى المحتوى" if lang == "ar" else "Skip to content"}</a>
  <div class="scroll-progress" id="scrollProgress" aria-hidden="true"></div>
  {b.nav(lang, "work")}
  <main id="main-content">
    <section class="svc-hero"><div class="container" style="grid-template-columns:1fr;text-align:center">
      <div>
        {b.breadcrumb_html(lang, crumbs)}
        <span class="tagline">{E(t["tagline"])}</span>
        <h1>{E(t["h1"])}</h1>
        <p class="lead">{E(t["lead"])}</p>
        <div class="work-stats">{"".join(f'<div class="ws"><strong data-count="{n}" data-prefix="{pre}" data-suffix="{suf}">{pre}{n}{suf}</strong><span>{E(l)}</span></div>' for n, pre, suf, l in t["stats"])}<div class="ws"><strong>{E(t["lang_v"])}</strong><span>{E(t["lang_l"])}</span></div></div>
      </div>
    </div></section>
    <section class="svc-section"><div class="container">
      <h2 class="sr-only">{"المشاريع" if lang == "ar" else "Projects"}</h2>
      <div class="cards work-cards">
{chr(10).join(cards)}
      </div>
    </div></section>
    <section class="svc-section"><div class="container">
      <div class="final-cta">
        <h2>{E(t["final_t"])}</h2>
        <p>{E(u["final_p"])}</p>
        <a class="btn btn-wa ripple-btn" href="#"{b.wa_attr("work_page", t["msg"])}><i class="fab fa-whatsapp" aria-hidden="true"></i> {E(t["cta"])}</a>
      </div>
    </div></section>
  </main>
  {b.footer(lang)}
{b.scripts("work")}
  <script src="/assets/js/work.js" defer></script>
</body>
</html>
'''
    first = PROJECTS[0]["id"]
    head = b.head(lang, t["title"], t["desc"], canonical, b.SITE + "/work/", b.SITE + "/en/work/",
                  b.SERVICES[0], t["h1"], jsonld, "(max-width: 700px) 92vw, 560px")
    # point preload + social image at this page's own assets
    import re
    head = re.sub(r'<link rel="preload" as="image"[^>]*>',
                  f'<link rel="preload" as="image" href="/assets/images/work/{first}-640.webp" imagesrcset="/assets/images/work/{first}-640.webp 640w, /assets/images/work/{first}-1200.webp 1200w" imagesizes="(max-width: 700px) 92vw, 380px" fetchpriority="high">', head)
    head = re.sub(r'content="https://axentro\.site/assets/images/og/[^"]+"', 'content="https://axentro.site/assets/images/og-image.jpg"', head)
    head = head.replace("</head>", CSS + "\n</head>")
    return head + body
