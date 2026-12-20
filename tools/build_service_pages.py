#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Generates the bilingual service landing pages, the Arabic services hub and sitemap.xml.

    python3 tools/build_service_pages.py

Output:
  services/index.html                  (Arabic services hub)
  services/<slug>/index.html           (Arabic service page)
  en/services/<slug>/index.html        (English service page)
  sitemap.xml
"""
import json, os, sys, html, datetime

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from services_content import SERVICES, UI, RELATED  # noqa: E402

SITE = "https://axentro.site"
TODAY = datetime.date.today().isoformat()
BY_SLUG = {s["slug"]: s for s in SERVICES}
IMG_DIR = "/assets/images/services/"
E = lambda t: html.escape(t, quote=True)

CSP = ("default-src 'self'; script-src 'self' https://www.googletagmanager.com https://static.cloudflareinsights.com; "
       "style-src 'self' 'unsafe-inline'; img-src 'self' data: https://*.google.com https://*.google.com.eg "
       "https://www.googletagmanager.com https://*.google-analytics.com; media-src 'self'; font-src 'self'; "
       "connect-src 'self' https://*.google-analytics.com https://analytics.google.com https://*.analytics.google.com https://www.google.com "
       "https://www.googletagmanager.com https://cloudflareinsights.com https://stats.g.doubleclick.net; "
       "object-src 'none'; base-uri 'self'; form-action 'self'; upgrade-insecure-requests")

AREAS = ["Egypt", "Saudi Arabia", "United Arab Emirates", "Kuwait", "Qatar", "Oman", "Bahrain", "Jordan",
         "United States", "United Kingdom", "Canada", "Germany", "France", "Australia", "Worldwide"]
ORG = {"@type": "Organization", "@id": SITE + "/#organization", "name": "Axentro", "alternateName": "اكسنترو",
       "url": SITE + "/", "logo": SITE + "/assets/icons/icon-512.png", "telephone": "+201146476993",
       "email": "axentroofficial@gmail.com"}


def url(lang, slug=None):
    if slug is None:
        return SITE + ("/services/" if lang == "ar" else "/en/services/")
    return SITE + ("/" if lang == "ar" else "/en/") + "services/" + slug + "/"


def img_url(s, w=800):
    return IMG_DIR + s["img"] + f"-{w}.webp"


def srcset(s):
    return ", ".join(f"{img_url(s, w)} {w}w" for w in (480, 800, 1200))


def og_url(s):
    return "/assets/images/og/" + s["img"] + ".jpg"


def wa_attr(origin, msg):
    calls = [["whatsapp", [origin, msg]]]
    return ' data-ax-on="' + E(json.dumps(calls, ensure_ascii=False)) + '" data-ax-prevent'


def nav(lang, active):
    u = UI[lang]
    def link(href, icon, key, label, is_active):
        return (f'<a href="{href}" class="nav-link{" active" if is_active else ""}" aria-label="{E(label)}"><i class="fas {icon}" aria-hidden="true"></i> '
                f'<span>{E(label)}</span></a>')
    return f'''<nav class="navbar" role="navigation" aria-label="Main Navigation">
    <a href="{u["home_url"]}" class="nav-brand">
      <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><path d="M12 2L2 7l10 5 10-5-10-5zm0 13.5L2 10.5v6.5l10 5 10-5v-6.5l-10 5z"/></svg>
      AXENTRO
    </a>
    <div class="nav-links">
      {link(u["home_url"], "fa-home", "home", u["home"], False)}
      {link(u["services_url"], "fa-cogs", "services", u["services"], active == "services")}
      {link(u["work_url"], "fa-diagram-project", "work", u["work"], active == "work")}
      {link(u["about_url"], "fa-circle-info", "about", u["about"], False)}
      {link(u["contact_url"], "fa-phone-alt", "contact", u["contact"], False)}
    </div>
    <div class="nav-controls">
      <button id="lang-switcher" class="nav-btn ripple-btn" aria-label="Switch Language">
        <i class="fas fa-globe" aria-hidden="true"></i>
        <span class="text-btn" id="lang-text">{u["lang_btn"]}</span>
      </button>
      <button id="theme-toggle" class="nav-btn ripple-btn" aria-label="Toggle Theme">
        <i class="fas fa-moon" id="theme-icon" aria-hidden="true"></i>
        <span class="text-btn" id="theme-text">Dark Mode</span>
      </button>
    </div>
  </nav>'''


def footer(lang):
    msg = UI[lang]["wa_msg"].format(name="Axentro")
    return f'''<footer>
    <div class="main" dir="ltr">© 2024 Axentro, All Rights Reserved</div>
    <div class="by">By Axentro Team</div>
    <div class="footer-icons">
      <a href="#" class="ripple-btn" aria-label="WhatsApp"{wa_attr("footer", msg)}><i class="fab fa-whatsapp" aria-hidden="true"></i></a>
      <a href="mailto:axentroofficial@gmail.com" class="ripple-btn" aria-label="Email"><i class="fas fa-envelope" aria-hidden="true"></i></a>
      <a href="https://www.facebook.com/axentro.site/" target="_blank" rel="noopener" class="ripple-btn" aria-label="Facebook"><i class="fab fa-facebook-f" aria-hidden="true"></i></a>
      <a href="https://www.instagram.com/axentro.official" target="_blank" rel="noopener" class="ripple-btn" aria-label="Instagram"><i class="fab fa-instagram" aria-hidden="true"></i></a>
      <a href="https://www.tiktok.com/@axentro.official" target="_blank" rel="noopener" class="ripple-btn" aria-label="TikTok"><i class="fab fa-tiktok" aria-hidden="true"></i></a>
    </div>
  </footer>

  <a class="floating-wa ripple-btn" href="#" aria-label="WhatsApp"{wa_attr("floating", msg)}><i class="fab fa-whatsapp" aria-hidden="true"></i></a>'''


def head(lang, title, desc, canonical, alt_ar, alt_en, svc, og_alt, jsonld, hero_sizes):
    og_img = og_url(svc)
    locale, alt_locale = ("ar_EG", "en_US") if lang == "ar" else ("en_US", "ar_EG")
    return f'''<!DOCTYPE html>
<html lang="{lang}" dir="{"rtl" if lang == "ar" else "ltr"}" data-theme="light">
<head>
  <meta charset="UTF-8">
  <title>{E(title)}</title>
  <link rel="preload" as="font" type="font/woff2" href="/assets/fonts/outfit-700-latin.woff2" crossorigin>
  <link rel="preload" as="font" type="font/woff2" href="/assets/fonts/outfit-500-latin.woff2" crossorigin>
  <meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover">
  <meta name="description" content="{E(desc)}">
  <meta http-equiv="Content-Security-Policy" content="{CSP}">
  <meta name="referrer" content="strict-origin-when-cross-origin">
  <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1">
  <meta name="theme-color" content="#EDEEF5">
  <meta name="format-detection" content="telephone=no">
  <link rel="canonical" href="{canonical}">
  <link rel="alternate" hreflang="ar" href="{alt_ar}">
  <link rel="alternate" hreflang="en" href="{alt_en}">
  <link rel="alternate" hreflang="x-default" href="{alt_en}">
  <meta property="og:site_name" content="Axentro">
  <meta property="og:type" content="website">
  <meta property="og:locale" content="{locale}">
  <meta property="og:locale:alternate" content="{alt_locale}">
  <meta property="og:url" content="{canonical}">
  <meta property="og:title" content="{E(title)}">
  <meta property="og:description" content="{E(desc)}">
  <meta property="og:image" content="{SITE}{og_img}">
  <meta property="og:image:type" content="image/jpeg">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta property="og:image:alt" content="{E(og_alt)}">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="{E(title)}">
  <meta name="twitter:description" content="{E(desc)}">
  <meta name="twitter:image" content="{SITE}{og_img}">
  <link rel="icon" type="image/png" href="/favicon.png">
  <link rel="apple-touch-icon" href="/assets/icons/icon-192.png">
  <link rel="manifest" href="/manifest.json">
  <link rel="preload" as="image" href="{img_url(svc)}" imagesrcset="{srcset(svc)}" imagesizes="{hero_sizes}" fetchpriority="high">
  <link rel="stylesheet" href="/assets/css/site.css">
  <link rel="stylesheet" href="/assets/css/service.css">
  <script src="/assets/js/head.js"></script>
  <script type="application/ld+json">{json.dumps(jsonld, ensure_ascii=False)}</script>
</head>'''


def scripts(page):
    cfg = {"page": page, "utm_campaign_default": "axentro", "enable_qr_scan": True, "enable_internal_utm_links": True}
    return f'''  <script defer src="/assets/js/ga.js"></script>
  <script src="/assets/js/language.js" defer></script>
  <script src="/assets/js/theme.js" defer></script>
  <script src="/assets/js/main.js" defer></script>
  <script src="/assets/js/ai-assistant.js" defer></script>
  <script src="/assets/js/ax-mascot.js?v=21" defer></script>
  <script type="application/json" id="ax-analytics">{json.dumps(cfg, ensure_ascii=False)}</script>
  <script src="/assets/js/page.js" defer></script>
  <script src="/assets/js/scroll-bg.js?v=2" defer></script>
  <script src="/assets/js/protect.js" defer></script>'''


def breadcrumb_html(lang, items):
    lis = "".join(
        (f'<li><a href="{E(h)}">{E(n)}</a></li>' if h else f'<li aria-current="page">{E(n)}</li>') for n, h in items)
    return f'<nav class="crumbs" aria-label="{E(UI[lang]["breadcrumb"])}"><ol>{lis}</ol></nav>'


def breadcrumb_ld(items):
    return {"@type": "BreadcrumbList", "itemListElement": [
        {"@type": "ListItem", "position": i + 1, "name": n, **({"item": SITE + h if h.startswith("/") else h} if h else {})}
        for i, (n, h) in enumerate(items)]}


def service_page(s, lang):
    c, u = s[lang], UI[lang]
    canonical = url(lang, s["slug"])
    arrow = "fa-arrow-left" if lang == "ar" else "fa-arrow-right"
    crumbs = [(u["home"], u["home_url"]), (u["services"], u["services_url"]), (c["name"], None)]
    wa_msg = u["wa_msg"].format(name=c["name"])
    jsonld = {"@context": "https://schema.org", "@graph": [
        ORG,
        {"@type": "WebPage", "@id": canonical + "#webpage", "url": canonical, "name": c["title"],
         "description": c["desc"], "inLanguage": lang, "isPartOf": {"@id": SITE + "/#website"},
         "primaryImageOfPage": SITE + img_url(s), "about": {"@id": canonical + "#service"}},
        {"@type": "Service", "@id": canonical + "#service", "name": c["name"], "serviceType": s["en"]["name"],
         "description": c["lead"], "url": canonical, "image": SITE + img_url(s),
         "provider": {"@id": SITE + "/#organization"},
         "areaServed": [{"@type": "Country", "name": a} if a != "Worldwide" else {"@type": "Place", "name": a} for a in AREAS],
         "availableLanguage": ["Arabic", "English"],
         "hasOfferCatalog": {"@type": "OfferCatalog", "name": c["name"], "itemListElement": [
             {"@type": "Offer", "itemOffered": {"@type": "Service", "name": t, "description": d}} for t, d in c["features"]]}},
        {"@id": canonical + "#breadcrumb", **breadcrumb_ld(crumbs)},
        {"@type": "FAQPage", "@id": canonical + "#faq", "mainEntity": [
            {"@type": "Question", "name": q, "acceptedAnswer": {"@type": "Answer", "text": a}} for q, a in c["faqs"]]},
    ]}
    features = "\n".join(
        f'<div class="card-wrapper"><div class="card"><div class="glare-card"></div><div class="card-content"><div class="ico"><i class="{s["icon"]}" aria-hidden="true"></i></div><h3>{E(t)}</h3><p>{E(d)}</p></div></div></div>'
        for t, d in c["features"])
    audience = "".join(f"<li>{E(a)}</li>" for a in c["audience"])
    steps = "".join(f'<div class="card-wrapper"><div class="card"><div class="glare-card"></div><div class="card-content"><span class="num">{i + 1:02d}</span><h3>{E(t)}</h3><p>{E(d)}</p></div></div></div>' for i, (t, d) in enumerate(u["process"]))
    why_icons = ["fa-gears", "fa-bolt", "fa-comments", "fa-headset"]
    why = "\n".join(
        f'<div class="card-wrapper"><div class="card"><div class="glare-card"></div><div class="card-content"><div class="ico"><i class="fas {why_icons[i]}" aria-hidden="true"></i></div><h3>{E(t)}</h3><p>{E(d)}</p></div></div></div>'
        for i, (t, d) in enumerate(u["why"]))
    faqs = "\n".join(
        f'<details class="faq-item"><summary>{E(q)} <i class="fas fa-chevron-down chev" aria-hidden="true"></i></summary><div class="ans">{E(a)}</div></details>'
        for q, a in c["faqs"])
    rel = "\n".join(
        f'<div class="card-wrapper"><div class="card"><div class="glare-card"></div><div class="card-content"><a class="card-link" href="{url(lang, r)[len(SITE):]}"><img class="service-img" src="{img_url(BY_SLUG[r])}" srcset="{srcset(BY_SLUG[r])}" sizes="(max-width: 700px) 92vw, 380px" alt="{E(BY_SLUG[r][lang]["name"])}" width="800" height="450" loading="lazy" decoding="async">'
        f'<h3>{E(BY_SLUG[r][lang]["name"])}</h3><p>{E(BY_SLUG[r][lang]["desc"])}</p><span class="more-link">{E(u["more"])} <i class="fas {arrow}" aria-hidden="true"></i></span></a></div></div></div>'
        for r in RELATED[s["slug"]])

    body = f'''
<body>
  <a href="#main-content" class="skip-link">{"تخطي إلى المحتوى" if lang == "ar" else "Skip to main content"}</a>
  <div class="scroll-progress" id="scrollProgress" aria-hidden="true"></div>
  {nav(lang, "services")}
  <main id="main-content">
    <section class="svc-hero">
      <div class="container">
        <div>
          {breadcrumb_html(lang, crumbs)}
          <span class="tagline">{E(u["tagline"])}</span>
          <h1>{E(c["h1"])}</h1>
          <p class="lead">{E(c["lead"])}</p>
          <div class="svc-actions">
            <a class="btn btn-wa ripple-btn" href="#"{wa_attr("service_" + s["slug"], wa_msg)}><i class="fab fa-whatsapp" aria-hidden="true"></i> {E(u["cta_wa"])}</a>
            <a class="btn btn-ghost ripple-btn" href="{u["services_url"]}">{E(u["cta_all"])}</a>
          </div>
          <p class="region">{E(u["region"])}</p>
        </div>
        <img src="{img_url(s)}" srcset="{srcset(s)}" sizes="(max-width: 860px) 92vw, 45vw" alt="{E(c["name"])}, Axentro" width="800" height="450" fetchpriority="high" decoding="async">
      </div>
    </section>

    <section class="svc-section"><div class="container">
      <h2>{E(u["features_t"])}</h2>
      <div class="cards svc-cards">
{features}
      </div>
    </div></section>

    <section class="svc-section"><div class="container">
      <h2>{E(u["audience_t"])}</h2>
      <ul class="chips">{audience}</ul>
    </div></section>

    <section class="svc-section"><div class="container">
      <h2>{E(u["process_t"])}</h2>
      <div class="cards svc-steps">{steps}</div>
    </div></section>

    <section class="svc-section"><div class="container">
      <h2>{E(u["why_t"])}</h2>
      <div class="cards svc-cards">
{why}
      </div>
    </div></section>

    <section class="svc-section" id="faq"><div class="container">
      <h2>{E(u["faq_t"])}</h2>
      <div class="faq-container">
{faqs}
      </div>
    </div></section>

    <section class="svc-section"><div class="container">
      <h2>{E(u["related_t"])}</h2>
      <div class="cards svc-related">
{rel}
      </div>
    </div></section>

    <section class="svc-section"><div class="container">
      <div class="final-cta">
        <h2>{E(u["final_t"])}</h2>
        <p>{E(u["final_p"])}</p>
        <a class="btn btn-wa ripple-btn" href="#"{wa_attr("service_final_" + s["slug"], wa_msg)}><i class="fab fa-whatsapp" aria-hidden="true"></i> {E(u["cta_wa"])}</a>
      </div>
    </div></section>
  </main>

  {footer(lang)}

{scripts(("svc-" if lang == "ar" else "svc-en-") + s["slug"])}
</body>
</html>
'''
    return head(lang, c["title"], c["desc"], canonical, url("ar", s["slug"]), url("en", s["slug"]),
                s, c["name"], jsonld, "(max-width: 860px) 92vw, 45vw") + body


def ar_hub():
    lang, u = "ar", UI["ar"]
    canonical = url("ar")
    crumbs = [(u["home"], u["home_url"]), (u["services"], None)]
    jsonld = {"@context": "https://schema.org", "@graph": [
        ORG,
        {"@type": "CollectionPage", "@id": canonical + "#webpage", "url": canonical, "name": u["hub_title"],
         "description": u["hub_desc"], "inLanguage": "ar", "isPartOf": {"@id": SITE + "/#website"}},
        {"@id": canonical + "#breadcrumb", **breadcrumb_ld(crumbs)},
        {"@type": "ItemList", "name": u["hub_h1"], "itemListElement": [
            {"@type": "ListItem", "position": i + 1, "url": url("ar", s["slug"]), "name": s["ar"]["name"]}
            for i, s in enumerate(SERVICES)]},
    ]}
    cards = "\n".join(
        f'''<div class="card-wrapper"><div class="card"><div class="glare-card"></div><div class="card-content">
<a class="card-link" href="/services/{s["slug"]}/"><img class="service-img" src="{img_url(s)}" srcset="{srcset(s)}" sizes="(max-width: 700px) 92vw, 380px" alt="{E(s["ar"]["name"])}" width="800" height="450" loading="{"eager" if i == 0 else "lazy"}"{' fetchpriority="high"' if i == 0 else ''} decoding="async">
<h3>{E(s["ar"]["name"])}</h3><p>{E(s["ar"]["desc"])}</p><span class="more-link">{E(u["more"])} <i class="fas fa-arrow-left" aria-hidden="true"></i></span></a>
</div></div></div>'''
        for i, s in enumerate(SERVICES))
    body = f'''
<body>
  <a href="#main-content" class="skip-link">تخطي إلى المحتوى</a>
  <div class="scroll-progress" id="scrollProgress" aria-hidden="true"></div>
  {nav(lang, "services")}
  <main id="main-content">
    <section class="svc-hero"><div class="container" style="grid-template-columns:1fr;text-align:center">
      <div>
        {breadcrumb_html(lang, crumbs)}
        <span class="tagline">{E(u["tagline"])}</span>
        <h1>{E(u["hub_h1"])}</h1>
        <p class="lead">{E(u["hub_lead"])}</p>
        <p class="region">{E(u["region"])}</p>
      </div>
    </div></section>
    <section class="svc-section"><div class="container">
      <h2>خدماتنا</h2>
      <div class="cards hub-cards">
{cards}
      </div>
    </div></section>
    <section class="svc-section"><div class="container">
      <h2>{E(u["process_t"])}</h2>
      <ol class="steps">{"".join(f"<li><strong>{E(t)}</strong><span>{E(d)}</span></li>" for t, d in u["process"])}</ol>
    </div></section>
    <section class="svc-section"><div class="container">
      <div class="final-cta">
        <h2>{E(u["final_t"])}</h2>
        <p>{E(u["final_p"])}</p>
        <a class="btn btn-wa ripple-btn" href="#"{wa_attr("services_hub", u["wa_msg"].format(name="Axentro"))}><i class="fab fa-whatsapp" aria-hidden="true"></i> {E(u["cta_wa"])}</a>
      </div>
    </div></section>
  </main>
  {footer(lang)}
{scripts("services-hub")}
</body>
</html>
'''
    return head(lang, u["hub_title"], u["hub_desc"], canonical, url("ar"), url("en"),
                SERVICES[0], u["hub_h1"], jsonld, "(max-width: 700px) 92vw, 380px") + body


def sitemap():
    pairs = [("/", "/en/", "1.0"), ("/services/", "/en/services/", "0.9"),
             ("/about/", "/en/about/", "0.8"), ("/links/", "/en/links/", "0.5")]
    pairs.insert(2, ("/work/", "/en/work/", "0.9"))
    pairs += [(f"/services/{s['slug']}/", f"/en/services/{s['slug']}/", "0.9") for s in SERVICES]
    out = ['<?xml version="1.0" encoding="UTF-8"?>',
           '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">']
    for ar, en, pr in pairs:
        for loc in (ar, en):
            out.append(f'''  <url>
    <loc>{SITE}{loc}</loc>
    <xhtml:link rel="alternate" hreflang="ar" href="{SITE}{ar}"/>
    <xhtml:link rel="alternate" hreflang="en" href="{SITE}{en}"/>
    <xhtml:link rel="alternate" hreflang="x-default" href="{SITE}{en}"/>
    <lastmod>{TODAY}</lastmod>
    <priority>{pr}</priority>
  </url>''')
    out.append('</urlset>\n')
    return "\n".join(out)


def inline_css(content):
    """site.css is shared by every page, so it is linked (cached once for the whole site; measured faster
    than inlining it). The small service.css stays inline. assets/css/*.css are the single source of truth."""
    import re
    site_tag = '<link rel="stylesheet" href="/assets/css/site.css?v=2">'
    content = content.replace('<link rel="stylesheet" href="/assets/css/site.css">', site_tag)
    content = re.sub(r'<style id="site-css">.*?</style>', lambda m: site_tag, content, flags=re.S)
    for name in ("service",):
        css = open(os.path.join(ROOT, "assets/css", name + ".css"), encoding="utf-8").read().strip()
        tag = f'<style id="{name}-css">' + css + "</style>"
        content = content.replace(f'<link rel="stylesheet" href="/assets/css/{name}.css">', tag)
        content = re.sub(rf'<style id="{name}-css">.*?</style>', lambda m: tag, content, flags=re.S)
    return content


def inline_head_js(content):
    """Inline the tiny theme-init script (avoids a render-blocking request) and allow exactly
    that script in the CSP through its SHA-256 hash, inline JavaScript stays forbidden."""
    import re, hashlib, base64
    js = open(os.path.join(ROOT, "assets/js/head.js"), encoding="utf-8").read().strip()
    h = "'sha256-" + base64.b64encode(hashlib.sha256(js.encode("utf-8")).digest()).decode() + "'"
    tag = '<script id="head-js">' + js + "</script>"
    content = content.replace('<script src="/assets/js/head.js"></script>', tag)
    content = re.sub(r'<script id="head-js">.*?</script>', lambda m: tag, content, flags=re.S)
    content = re.sub(r"script-src 'self'(?: 'sha256-[A-Za-z0-9+/=]+')?", "script-src 'self' " + h, content)
    return content


def write(rel, content):
    p = os.path.join(ROOT, rel)
    os.makedirs(os.path.dirname(p), exist_ok=True)
    with open(p, "w", encoding="utf-8") as f:
        f.write(inline_head_js(inline_css(content)) if rel.endswith(".html") else content)
    print("wrote", rel)


if __name__ == "__main__":
    for s in SERVICES:
        write(f"services/{s['slug']}/index.html", service_page(s, "ar"))
        write(f"en/services/{s['slug']}/index.html", service_page(s, "en"))
    write("services/index.html", ar_hub())
    from build_work_page import work_page
    write("work/index.html", work_page("ar"))
    write("en/work/index.html", work_page("en"))
    write("sitemap.xml", sitemap())
    # refresh the inlined stylesheet/script + CSP hash in the hand-written pages and _headers too
    for rel in ["index.html", "about/index.html", "links/index.html", "404.html", "en/index.html", "en/about/index.html",
                "en/links/index.html", "en/services/index.html"]:
        write(rel, open(os.path.join(ROOT, rel), encoding="utf-8").read())
    hp = os.path.join(ROOT, "_headers")
    hdr = inline_head_js(open(hp, encoding="utf-8").read())
    open(hp, "w", encoding="utf-8").write(hdr)
