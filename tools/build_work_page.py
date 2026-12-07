# -*- coding: utf-8 -*-
"""Builds /work/ (Arabic) and /en/work/ (English): the Axentro portfolio of delivered projects.
Called from build_service_pages.py — edit the projects in work_content.py."""
import json
import build_service_pages as b
from work_content import PROJECTS

E = b.E
PORTFOLIO = "https://ahmed-hamouda-portfolio.pages.dev/"
T = {
    "ar": {
        "title": "أعمالنا — مشاريع ومواقع وأنظمة نفذتها اكسنترو | Axentro",
        "desc": "مشاريع حقيقية نفذتها اكسنترو: أنظمة مبيعات ومخازن، نظام تراخيص، متجر إلكتروني، طلبات بالـ QR للمطاعم، منصات حجز، حضور وانصراف ببصمة الوجه، وتحليل بالذكاء الاصطناعي.",
        "tagline": "أعمال اكسنترو", "h1": "أعمالنا",
        "lead": "مواقع وأنظمة حقيقية نفذناها لعملاء في مجالات مختلفة. الصور من المنتجات الفعلية، مع إخفاء بيانات العملاء.",
        "challenge": "التحدي", "solution": "الحل", "features": "أهم المميزات", "visit": "زيارة الموقع",
        "by": "كل المشاريع من تنفيذ أحمد حمودة، مؤسس اكسنترو.", "by_link": "شاهد البورتفوليو",
        "final_t": "عايز مشروع زي ده لشغلك؟", "cta": "اطلب عرض سعر على واتساب", "arrow": "fa-arrow-left",
        "msg": "مرحبًا فريق Axentro،\nشفت صفحة أعمالكم وعايز أعمل مشروع مشابه.\nبانتظار تواصلكم، شكرًا.",
    },
    "en": {
        "title": "Our Work — Websites & Business Systems Built by Axentro",
        "desc": "Real projects delivered by Axentro: sales and inventory systems, a licensing platform, an e-commerce store, QR restaurant ordering, booking platforms, face-recognition attendance and AI analytics.",
        "tagline": "Axentro Work", "h1": "Our Work",
        "lead": "Real websites and business systems we delivered for clients across different industries. Screenshots come from the live products; client data is blurred.",
        "challenge": "Challenge", "solution": "Solution", "features": "Key features", "visit": "Visit live site",
        "by": "Every project is built by Ahmed Hamouda, founder of Axentro.", "by_link": "View portfolio",
        "final_t": "Want a project like this for your business?", "cta": "Get a quote on WhatsApp", "arrow": "fa-arrow-right",
        "msg": "Hello Axentro team,\nI saw your work page and would like a similar project.\nThanks.",
    },
}
CSS = """<style>.work-grid{grid-template-columns:repeat(auto-fit,minmax(320px,1fr))}.work-card{padding:0;overflow:hidden;display:flex;flex-direction:column}.work-card img{width:100%;aspect-ratio:16/10;object-fit:cover;object-position:top;border-bottom:1px solid var(--glass-border)}.work-card .wc-body{padding:20px 22px 22px;display:flex;flex-direction:column;gap:6px;flex:1}.work-tags{display:flex;flex-wrap:wrap;gap:6px}.work-tags span{font-size:.72rem;padding:3px 9px;border-radius:999px;border:1px solid var(--glass-border);color:var(--muted)}.work-card details{margin-top:auto;padding-top:12px;border-top:1px solid var(--glass-border)}.work-card summary{cursor:pointer;font-weight:700;font-family:'Outfit',sans-serif;color:var(--text);font-size:.92rem}.work-card details p{margin-top:10px;font-size:.9rem}.work-card details strong{color:var(--text)}.work-live{display:inline-flex;align-items:center;gap:8px;margin-top:12px;font-weight:700;font-family:'Outfit',sans-serif;font-size:.9rem;color:var(--text);text-decoration:none;border-bottom:2px solid var(--accent);width:fit-content}.work-by{margin-top:18px}.work-by a{color:var(--text);font-weight:700}</style>"""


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
        name, desc, need, sol, feat = p[lang]
        live = (f'<a class="work-live" href="{p["live"]}" target="_blank" rel="noopener">{E(t["visit"])} '
                f'<i class="fas {t["arrow"]}" aria-hidden="true"></i></a>') if p.get("live") else ""
        cards.append(f'''<article class="tile work-card" id="{p["id"]}">
<img src="/assets/images/work/{p["id"]}-640.webp" srcset="/assets/images/work/{p["id"]}-640.webp 640w, /assets/images/work/{p["id"]}-1200.webp 1200w" sizes="(max-width: 700px) 92vw, 560px" alt="{E(name)}" width="640" height="400" loading="{"eager" if i < 2 else "lazy"}" decoding="async">
<div class="wc-body"><div class="work-tags">{"".join(f"<span>{E(x)}</span>" for x in p["tech"])}</div>
<h3>{E(name)}</h3><p>{E(desc)}</p>
<details><summary>{E(t["challenge"])} · {E(t["solution"])} · {E(t["features"])}</summary>
<p><strong>{E(t["challenge"])}:</strong> {E(need)}</p><p><strong>{E(t["solution"])}:</strong> {E(sol)}</p><p><strong>{E(t["features"])}:</strong> {E(feat)}</p></details>{live}</div></article>''')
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
        <p class="work-by">{E(t["by"])} <a href="{PORTFOLIO}" target="_blank" rel="noopener">{E(t["by_link"])}</a></p>
      </div>
    </div></section>
    <section class="svc-section"><div class="container">
      <div class="grid-3 work-grid">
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
</body>
</html>
'''
    first = PROJECTS[0]["id"]
    head = b.head(lang, t["title"], t["desc"], canonical, b.SITE + "/work/", b.SITE + "/en/work/",
                  b.SERVICES[0], t["h1"], jsonld, "(max-width: 700px) 92vw, 560px")
    # point preload + social image at this page's own assets
    import re
    head = re.sub(r'<link rel="preload" as="image"[^>]*>',
                  f'<link rel="preload" as="image" href="/assets/images/work/{first}-640.webp" fetchpriority="high">', head)
    head = re.sub(r'content="https://axentro\.site/assets/images/og/[^"]+"', 'content="https://axentro.site/assets/images/og-image.jpg"', head)
    head = head.replace("</head>", CSS + "\n</head>")
    return head + body
