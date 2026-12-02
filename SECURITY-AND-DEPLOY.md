# دليل الأمان والنشر والظهور في البحث — Axentro

## 1) الوضع الحالي للاستضافة
- الدومين `axentro.site` عليه **Cloudflare** (الـ DNS والحماية)، والموقع نفسه بيتجاب من **GitHub Pages**.
- المساعد الذكي شغال على Cloudflare Worker على المسار `/api/assistant`. الكود بتاعه **مش** في الريبو ده.
- ملف `_headers` (الـ headers الأمنية) **مش بيشتغل على GitHub Pages**. بيشتغل تلقائيًا بس على Cloudflare Pages.

## 2) القرار: ننقل الاستضافة لـ Cloudflare Pages ونخلي الريبو Private
ليه؟
- ملف `_headers` يشتغل تلقائيًا (HSTS، ومنع الـ iframe، والـ CSP كـ header حقيقي).
- الريبو يبقى **Private ببلاش**. GitHub Pages مع ريبو Private محتاج اشتراك مدفوع.
- كاش أسرع على شبكة Cloudflare، ونسخة معاينة (Preview) لكل تعديل قبل ما يوصل للموقع.

> ⚠️ **متخليش الريبو Private قبل ما النقل يخلص**، وإلا الموقع هيقع فورًا.

### خطوات النقل (حوالي 15 دقيقة)
1. ادخل Cloudflare Dashboard ← **Workers & Pages** ← **Create** ← **Pages** ← **Connect to Git**.
2. اختار الريبو `axentro-official/axentro-website` والـ branch `main`.
3. Build settings: **Framework = None**، و**Build command فاضي**، و**Output directory = `/`**.
4. اضغط Deploy. هيديك رابط زي `axentro-website.pages.dev`. افتحه واتأكد إن الموقع شغال.
5. في مشروع الـ Pages ← **Custom domains** ← أضف `axentro.site` و`www.axentro.site`. Cloudflare هيعدّل الـ DNS لوحده.
6. تأكد إن الـ Worker بتاع `/api/assistant` لسه شغال (Workers ← Routes). الـ route بتاع الـ Worker أولويته أعلى من Pages.
7. افتح `https://axentro.site` واتأكد إن كل حاجة شغالة، وجرّب المساعد الذكي.
8. **بعد كده بس:** GitHub ← Settings ← Pages ← Unpublish، وبعدين Settings ← General ← Change visibility ← **Private**.

### بديل لو مش عايز تنقل دلوقتي
Cloudflare ← الدومين ← **Rules ← Transform Rules ← Modify Response Header** ← Create rule (All incoming requests) ← أضف نفس الـ headers الموجودة في ملف `_headers` (Strict-Transport-Security، وX-Frame-Options، وX-Content-Type-Options، وReferrer-Policy، وPermissions-Policy).

## 3) حماية المساعد الذكي (مهم لرصيد الـ API)
الـ Worker بيرفض أي طلب جاي من دومين غريب وبيتحقق من البيانات، وده كويس. بس أي سكريبت يقدر يزوّر الـ Origin، فلازم حد لعدد الطلبات:
- Cloudflare ← الدومين ← **Security ← WAF ← Rate limiting rules** ← Create:
  - If: `URI Path equals /api/assistant`
  - Rate: **20 requests / 1 minute** لكل IP ← Action: **Block** لمدة 10 دقايق.
- اتأكد إن مفتاح الـ AI متخزن كـ **Secret** في الـ Worker (Settings ← Variables ← Encrypt)، ومش مكتوب في الكود.
- فعّل **Bot Fight Mode** من (Security ← Bots).

## 4) تأمين الحسابات (أهم من الكود نفسه)
- فعّل **2FA** على: GitHub، وCloudflare، وحساب الإيميل `axentroofficial@gmail.com`، وحساب مسجّل الدومين.
- GitHub ← Settings ← Branches ← **Add rule** للـ `main`: منع الـ force push ومنع الحذف.
- متدّيش صلاحية Write على الريبو لأي حد مش محتاجها.
- Cloudflare ← SSL/TLS: الوضع **Full (strict)**، و**Always Use HTTPS = On**، و**Min TLS 1.2**.

## 5) الظهور في جوجل وبرامج الذكاء الاصطناعي (خطوات مرة واحدة)
1. **Google Search Console**: الموقع متوثّق بالفعل (ملف `googlea37f45e87f62fdc3.html`). من Sitemaps ابعت `https://axentro.site/sitemap.xml`، ومن URL Inspection اطلب فهرسة لصفحات الخدمات الجديدة.
2. **Bing Webmaster Tools** (ده اللي ChatGPT وCopilot بيعتمدوا عليه): bing.com/webmasters ← Import from Google Search Console ← ابعت الـ sitemap.
3. **Google Business Profile**: اعمل ملف للشركة (Service-area business) بنفس الاسم والرقم والموقع. ده بيأثر جدًا على الظهور في الخرايط والبحث المحلي.
4. **السمعة والذكر بره الموقع** (أكتر حاجة بتخلي الـ AI يرشحك): Clutch.co، وGoodFirms، وDesignRush، وLinkedIn Company Page، ومقالات أو بوستات بتشاور على صفحات الخدمات، وتقييمات حقيقية من العملاء على Google.
5. بعد أي تعديل كبير: من Search Console اعمل "Request indexing" للصفحة اللي اتغيرت.

## 6) تعديل محتوى صفحات الخدمات
- النص كله موجود في `tools/services_content.py` (عربي وإنجليزي).
- بعد أي تعديل شغّل: `python3 tools/build_service_pages.py`
  - السكريبت ده بيولّد الـ 26 صفحة وصفحة الخدمات العربي و`sitemap.xml`.
  - وبيحدّث الـ CSS المضمّن جوه كل الصفحات من `assets/css/site.css` و`assets/css/service.css`، ويحدّث بصمة سكريبت الثيم في الـ CSP.
- **ممنوع** تكتب `onclick` أو `<script>` جوه الصفحات، لأن الـ CSP بيمنعهم. استخدم `data-ax-on` (شوف `assets/js/page.js`).
