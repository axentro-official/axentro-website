/* Axentro assistant mascot: sprite engine, behaviours and smart bubbles */
(function () {
  'use strict';
  if (window.__axMascot) return;
  window.__axMascot = true;

  var BASE = '/assets/images/mascot/clips/', FPS = 12, VER = 12;
  var CL = {"amazed":{"n":52,"cols":11,"cw":145,"ch":226,"box":[140,454,542,1082]},"beckon":{"n":62,"cols":11,"cw":146,"ch":231,"box":[134,454,540,1096]},"bow":{"n":52,"cols":11,"cw":136,"ch":235,"box":[162,452,540,1104]},"bye":{"n":81,"cols":12,"cw":159,"ch":235,"box":[97,454,540,1106]},"celebrate":{"n":55,"cols":9,"cw":224,"ch":329,"box":[49,229,672,1142]},"clap":{"n":81,"cols":14,"cw":125,"ch":232,"box":[192,454,540,1098]},"coin":{"n":78,"cols":14,"cw":142,"ch":283,"box":[182,318,576,1104]},"dance":{"n":92,"cols":12,"cw":200,"ch":237,"box":[88,446,644,1104]},"decline":{"n":62,"cols":11,"cw":150,"ch":235,"box":[122,454,540,1106]},"down":{"n":82,"cols":12,"cw":184,"ch":236,"box":[98,448,610,1104]},"edgeout":{"n":15,"cols":4,"cw":172,"ch":215,"box":[136,460,614,1058]},"edgepeek":{"n":29,"cols":11,"cw":36,"ch":151,"box":[136,586,237,1006]},"flip":{"n":87,"cols":14,"cw":186,"ch":313,"box":[90,192,608,1062]},"guard":{"n":65,"cols":12,"cw":134,"ch":238,"box":[168,442,540,1104]},"heart":{"n":78,"cols":13,"cw":132,"ch":238,"box":[174,444,540,1106]},"hello":{"n":48,"cols":10,"cw":117,"ch":220,"box":[146,449,471,1060]},"hide":{"n":29,"cols":8,"cw":161,"ch":300,"box":[172,443,515,1082]},"highfive":{"n":66,"cols":12,"cw":152,"ch":254,"box":[118,398,540,1104]},"hint":{"n":96,"cols":14,"cw":113,"ch":216,"box":[196,458,509,1059]},"idea":{"n":71,"cols":15,"cw":141,"ch":373,"box":[150,72,542,1108]},"idle":{"n":1,"cols":1,"cw":93,"ch":217,"box":[214,458,472,1060]},"impatient":{"n":77,"cols":13,"cw":135,"ch":235,"box":[164,454,540,1106]},"knock":{"n":48,"cols":12,"cw":216,"ch":360,"box":[150,437,536,1080]},"listen":{"n":51,"cols":10,"cw":149,"ch":234,"box":[160,454,574,1104]},"look":{"n":75,"cols":13,"cw":137,"ch":235,"box":[160,452,540,1104]},"mail":{"n":86,"cols":11,"cw":230,"ch":226,"box":[62,454,700,1082]},"nod":{"n":96,"cols":14,"cw":105,"ch":218,"box":[188,454,481,1059]},"phone":{"n":80,"cols":12,"cw":175,"ch":234,"box":[110,454,596,1104]},"point":{"n":79,"cols":12,"cw":158,"ch":235,"box":[166,452,606,1106]},"present":{"n":45,"cols":10,"cw":158,"ch":234,"box":[190,454,630,1104]},"read":{"n":70,"cols":13,"cw":122,"ch":234,"box":[200,454,540,1104]},"sad":{"n":80,"cols":14,"cw":126,"ch":235,"box":[190,450,540,1104]},"search":{"n":76,"cols":12,"cw":161,"ch":220,"box":[118,452,566,1062]},"shrug":{"n":76,"cols":13,"cw":192,"ch":322,"box":[84,212,618,1106]},"shy":{"n":73,"cols":13,"cw":132,"ch":234,"box":[174,454,540,1104]},"sneak":{"n":87,"cols":11,"cw":223,"ch":235,"box":[0,432,620,1084]},"spin":{"n":86,"cols":13,"cw":158,"ch":238,"box":[168,446,608,1106]},"startle":{"n":85,"cols":15,"cw":161,"ch":357,"box":[126,112,572,1104]},"think":{"n":65,"cols":11,"cw":197,"ch":297,"box":[74,282,622,1106]},"thumbs":{"n":32,"cols":9,"cw":145,"ch":234,"box":[136,454,540,1104]},"tilt":{"n":48,"cols":11,"cw":93,"ch":216,"box":[216,459,473,1060]},"type":{"n":90,"cols":14,"cw":259,"ch":461,"box":[0,0,720,1280]},"wait":{"n":80,"cols":13,"cw":132,"ch":233,"box":[174,450,540,1096]},"wake":{"n":84,"cols":13,"cw":226,"ch":368,"box":[32,40,660,1062]},"walkin":{"n":92,"cols":13,"cw":204,"ch":271,"box":[0,334,566,1086]},"yawn":{"n":75,"cols":12,"cw":228,"ch":353,"box":[26,82,660,1062]}};
  /* the standing pose inside the 720x1280 source frames (every clip starts from it) */
  var IDLE = [220, 464, 466, 1054];
  /* sounds tied to moments of a clip: [fraction of the clip, sound] */
  var SFX = {
    walkin: [[.06, 'step'], [.14, 'step'], [.22, 'step'], [.3, 'step'], [.6, 'chatter']],
    sneak: [[.06, 'tiptoe'], [.16, 'tiptoe'], [.26, 'tiptoe'], [.36, 'tiptoe'], [.46, 'tiptoe'], [.56, 'tiptoe']],
    knock: [[.34, 'glass'], [.46, 'glass']], wake: [[.2, 'up']], yawn: [[.4, 'down']], startle: [[.12, 'startle']],
    impatient: [[.3, 'hmm']], shy: [[.2, 'pop']], thumbs: [[.3, 'pop']], idea: [[.35, 'ding']], think: [[.2, 'hmm']],
    heart: [[.3, 'love']], dance: [[.1, 'melody']], clap: [[.2, 'sparkle']], spin: [[.2, 'whoosh']], flip: [[.18, 'whoosh'], [.7, 'thud']],
    amazed: [[.2, 'wow']], sad: [[.2, 'down']], bow: [[.25, 'swish']], highfive: [[.3, 'pop']], mail: [[.35, 'swish']], coin: [[.25, 'ding']], present: [[.15, 'chime']],
    celebrate: [[.1, 'sparkle'], [.16, 'pop'], [.3, 'sparkle']], hello: [[.25, 'chatter']], tilt: [[.3, 'hmm']],
    edgeout: [[.1, 'tiptoe'], [.35, 'tiptoe'], [.6, 'hush']], edgepeek: [[.3, 'pop']], hide: [[.3, 'swish']], hint: [[.4, 'pop']], nod: [[.3, 'pop']]
  };
  var RM = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var FINE = window.matchMedia('(pointer: fine)').matches;
  /* old phones, Save-Data or a 2G/3G link: no preloading, and only clips that are already downloaded play while idle */
  var NET = navigator.connection || {};
  var LITE = !!(NET.saveData || /(^|-)2g|3g/.test(NET.effectiveType || '') || (navigator.deviceMemory && navigator.deviceMemory <= 2) || (navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 2));

  /* ---------- where are we ---------- */
  var PAGE_AR = (document.documentElement.lang || 'ar').toLowerCase().indexOf('ar') === 0;
  var NAV_AR = (navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language || 'ar'])
    .some(function (l) { return /^ar\b/i.test(l); });
  /* Arabic pages talk Egyptian Arabic unless the visitor's browser is not Arabic; English pages talk English */
  var AR = PAGE_AR && NAV_AR;
  var path = location.pathname.replace(/^\/en(?=\/|$)/, '').replace(/index\.html$/, '').replace(/\.html$/, '');
  if (!path) path = '/';
  var slug = (path.match(/^\/services\/([^/]+)/) || [])[1] || '';
  var NOTFOUND = /404/.test(document.title);
  var PAGE = NOTFOUND ? 'notfound' : path === '/' ? 'home' : slug ? 'service' : /^\/services\/?$/.test(path) ? 'services'
    : /^\/about/.test(path) ? 'about' : /^\/links/.test(path) ? 'links' : /^\/privacy/.test(path) ? 'privacy' : /^\/work/.test(path) ? 'work' : 'other';
  var SVC = {
    'ai-automation': ['أتمتة الأعمال', 'business automation'],
    'booking-systems': ['نظام الحجز', 'a booking system'],
    'clinic-management-software': ['نظام إدارة العيادات', 'clinic management software'],
    'crm-software': ['نظام إدارة العملاء CRM', 'CRM software'],
    'custom-software-development': ['البرمجيات المخصصة', 'custom software'],
    'dashboards-reports': ['لوحات التحكم والتقارير', 'dashboards & reports'],
    'ecommerce-development': ['المتجر الإلكتروني', 'an online store'],
    'inventory-sales-system': ['نظام المخزون والمبيعات', 'an inventory & sales system'],
    'portfolio-websites': ['موقع البورتفوليو', 'a portfolio website'],
    'qr-menu': ['منيو QR', 'a QR menu'],
    'real-estate-platforms': ['منصة العقارات', 'a real-estate platform'],
    'systems-integration': ['ربط الأنظمة', 'systems integration'],
    'web-development': ['تصميم المواقع', 'web development']
  };
  var S = SVC[slug] ? SVC[slug][AR ? 0 : 1] : (AR ? 'الخدمة دي' : 'this service');
  var EN_HREF = { home: '/en/', about: '/en/about.html', services: '/en/services.html', service: '/en/services/' + slug + '/', links: '/en/links.html', privacy: '/en/privacy.html' };
  var AR_HREF = { home: '/', about: '/about.html', services: '/services/', service: '/services/' + slug + '/', links: '/links.html', privacy: '/privacy.html' };
  /* offer the other language when page and visitor don't match */
  var LANG_SWITCH = PAGE_AR && !NAV_AR ? { label: 'Switch to English 🇬🇧', href: EN_HREF[PAGE] || '/en/' }
    : !PAGE_AR && NAV_AR ? { label: 'اقرأ الموقع بالعربي 🇪🇬', href: AR_HREF[PAGE] || '/' } : null;
  var homeHref = PAGE_AR ? '/' : '/en/';
  var servicesHref = PAGE_AR ? '/services/' : '/en/services.html';

  /* ---------- copy ---------- */
  var T = AR ? {
    hush: 'هوووش…', name: 'مساعد Axentro', status: 'متصل الآن', close: 'إغلاق', sndOn: 'كتم الصوت', sndOff: 'تشغيل الصوت',
    chat: 'ابدأ محادثة 💬', services: 'شوف الخدمات', home: 'الرئيسية 🏠',
    morning: ['صباح الخير ☀️ نورت Axentro!', 'صباح الفل ☕ أهلاً بيك في Axentro'],
    noon: ['أهلاً بيك في Axentro 👋', 'نورتنا 👋 أهلاً بيك'],
    evening: ['مساء الخير 🌙 نورت Axentro', 'مساء النور ✨ أهلاً بيك'],
    back: ['رجعت تاني! 😄 وحشتنا', 'أهلاً بيك تاني 👋 مبسوطين إنك رجعت'],
    hi: {
      home: ['أنا مساعدك هنا، اسألني عن أي خدمة أو فكرة مشروع 👇', 'قولي نشاطك وأنا أقولك نبدأ منين 👇'],
      services: ['هنا كل خدماتنا… محتار تختار؟ اسألني 👇', 'قولي نوع شغلك وأنا أرشحلك الأنسب 👇'],
      service: ['شايفك مهتم بـ' + S + ' 👀 اسألني أي حاجة عنه', 'دي صفحة ' + S + '… عندك سؤال؟ 👇'],
      about: ['عايز تعرفنا أكتر؟ اسألني أي حاجة عن Axentro 👇', 'هنا هتعرف إحنا مين وبنشتغل إزاي… وأنا أجاوبك 👇'],
      links: ['كل طرق التواصل معانا في مكان واحد 👇 أو اسألني هنا', 'اختار الطريقة اللي تريحك، أو كلمني على طول 👇'],
      privacy: ['بياناتك في أمان معانا 🔒 عندك سؤال عن الخصوصية؟', 'لو في أي نقطة مش واضحة في الخصوصية، اسألني 👇'],
      notfound: ['أوبس! 🤔 الصفحة دي تاهت مني… بس متقلقش، أوصلك للي محتاجه', 'الصفحة دي مش موجودة 😅 خليني أساعدك تلاقي اللي بتدور عليه'],
      work: ['دي نماذج من شغلنا 👀 لو عجبك حاجة اسألني عنها', 'شوف المشاريع اللي نفذناها… وقولي تحب نعملك إيه 👇'],
      other: ['محتاج مساعدة؟ أنا هنا 👋']
    },
    qs: {
      home: ['إيه الخدمات اللي بتقدموها؟', 'محتاج موقع لشركتي، أبدأ إزاي؟', 'المشروع بياخد وقت قد إيه؟', 'بتعملوا أنظمة للمحلات والشركات؟'],
      services: ['أنهي خدمة تناسب نشاطي؟', 'ممكن تعملولي نظام مخصص؟', 'بتقدموا دعم بعد التسليم؟', 'الفرق بين الموقع والنظام إيه؟'],
      service: ['إيه مميزات ' + S + '؟', S + ' بياخد وقت قد إيه؟', 'ينفع أشوف أمثلة على ' + S + '؟', 'التكلفة بتتحدد إزاي في ' + S + '؟'],
      about: ['مين ورا Axentro؟', 'بتشتغلوا إزاي من الفكرة للتسليم؟', 'إيه اللي يميزكم؟', 'بتشتغلوا مع عملاء برا مصر؟'],
      links: ['أسرع طريقة أكلمكم بيها إيه؟', 'فين أشوف شغلكم؟', 'بتردوا إمتى عادةً؟'],
      privacy: ['بتعملوا إيه ببياناتي؟', 'بياناتي بتتشارك مع حد؟', 'إزاي أطلب مسح بياناتي؟'],
      notfound: ['ساعدني ألاقي اللي بدور عليه', 'إيه الخدمات اللي عندكم؟'],
      work: ['ممكن تعملولي حاجة زي دي؟', 'المشروع ده اتعمل في قد إيه؟', 'إيه الخدمة المناسبة لنشاطي؟'],
      other: ['إيه الخدمات اللي بتقدموها؟', 'عايز أبدأ مشروع']
    },
    page: {
      home: ['عندك فكرة مشروع؟ احكيلي عنها وأنا أقولك نبدأ منين ✨', 'محتاج موقع أو نظام لشغلك؟ أنا معاك خطوة بخطوة', '💬 اسألني عن أي خدمة وأنا أوضحهالك في ثواني'],
      services: ['🎯 قولي نوع نشاطك وأنا أرشحلك أنسب حل', 'مش لاقي اللي محتاجه؟ بنعمل حلول مخصصة كمان 🛠️', 'كل خدمة هنا معمولة لمشكلة حقيقية في الشغل… دوس على أي واحدة'],
      service: ['عايز تعرف ' + S + ' هيخدم شغلك إزاي؟ احكيلي عن نشاطك', '💡 عندك سؤال عن ' + S + '؟ اسألني على طول', '⏱️ عايز تعرف المدة المتوقعة لـ' + S + '؟ اسألني'],
      about: ['🤝 هدفنا نبني حاجة تخدم شغلك فعلاً، مش مجرد شكل حلو', 'عايز تعرف خطوات شغلنا؟ اسألني 🧩'],
      links: ['📲 دوس على أي لينك وهتوصلنا على طول', 'لو مستعجل، واتساب أسرع طريقة ⚡'],
      privacy: ['🔒 لو في جزء مش واضح، اسألني وأشرحهولك ببساطة', 'خصوصيتك تهمنا… أي سؤال أنا موجود'],
      notfound: ['جرب ترجع للرئيسية أو شوف خدماتنا 👇', 'ممكن اللينك فيه غلطة صغيرة… قولي كنت بتدور على إيه 🔍'],
      work: ['✨ كل مشروع هنا اتعمل لعميل حقيقي… دوس على أي واحد', 'عايز حاجة شبه دي لشغلك؟ اسألني 👇'],
      other: ['محتاج مساعدة؟ أنا هنا 👋']
    },
    sec: {
      services: ['💡 مش عارف تختار أنهي خدمة؟ قولي نشاطك وأنا أرشحلك', 'دوس على أي خدمة وشوف تفاصيلها… ولو محتار اسألني 😉'],
      contact: ['🚀 خطوة واحدة وتبدأ مشروعك! املا الفورم أو كلمني هنا', 'بنرد عليك في أسرع وقت ⚡ ابعتلنا تفاصيل فكرتك'],
      faq: ['لو سؤالك مش موجود هنا، اسألني أنا مباشرة 😉'],
      process: ['🧩 دي خطواتنا من الفكرة للتسليم… عايز تعرف مدة مشروعك؟'],
      'what-we-do': ['قولي محتاج إيه بالظبط وأنا أوصلك للخدمة المناسبة 🎯'],
      values: ['🤝 الشفافية والجودة أساس شغلنا… جرب تسألني أي حاجة']
    },
    knock: ['طق طق 👀 لسه هنا؟ لو محتاج مساعدة أنا جاهز', 'ممكن أختصرلك وقت؟ اسألني أي سؤال ⚡', 'خبطت عليك 😄 عندك سؤال عن مشروعك؟'],
    peek: ['بخ! 👀 دوس عليّا', 'أنا هنا… 🙈', 'شايفني؟ 😄'],
    found: ['لقيتني! 🎉 يلا نبدأ كلام؟', 'مسكتني 😅 تحب أساعدك في إيه؟', 'تاداا! 🦾 أنا جاهز، اسألني'],
    wake: ['أوه! كنت بشحن بطاريتي 🔋 أقدر أساعدك في إيه؟', 'صحيت! ⚡ كنت مستنيك'],
    exit: ['استنى ثانية! ✋ لو عندك أي سؤال قبل ما تمشي، أنا هنا', 'قبل ما تمشي 👋 ممكن أساعدك في حاجة سريعة؟'],
    fast: ['براحة! 😵‍💫 دوختني… بتدور على حاجة معينة؟', 'إيه السرعة دي 😅 قولي بتدور على إيه وأنا أوصلك'],
    bottom: ['وصلت لآخر الصفحة! 🏁 عجبك اللي شفته؟ يلا نتكلم', 'برافو وصلت للآخر 🎉 خطوتك الجاية: كلمنا عن فكرتك'],
    ret: ['رجعت! 👋 كنت مستنيك', 'أهلاً بيك تاني 😄 كمّل من مكان ما وقفت'],
    cta: ['👌 الزرار ده هيوصلك لينا على طول', 'دوس وماتترددش 😉'],
    r: {
      top: ['🚀 رجعنا لفوق! عايز تروح فين؟', 'طيران لفوق ✈️ لو بتدور على حاجة قولي'],
      copy: ['📋 نسخت حاجة؟ لو محتاج تفاصيل أكتر اسألني', 'نسخت؟ 👀 شكلها معلومة مهمة… عايز أشرحها أكتر؟'],
      dark: ['🌙 الوضع الليلي! عيونك هترتاح كده', 'الوضع الغامق شكله أشيك 😎'],
      light: ['☀️ نورت الدنيا!', 'وضع النهار ☀️ كله واضح كده'],
      formFocus: ['✍️ بتكتب لنا؟ خد راحتك، ولو محتار في حاجة اسألني', 'اكتب فكرتك ببساطة وإحنا هنفهمك 👌'],
      formLong: ['شكلها فكرة كبيرة 😄 كمّل، أنا متحمس!', 'كل ما تكتب تفاصيل أكتر، نقدر نساعدك أحسن 💡'],
      formSend: ['🎉 تمام! بنستلم رسالتك وهنرد عليك في أقرب وقت', 'وصلت 🚀 هنكلمك قريب جداً'],
      wa: ['💚 يلا على واتساب! مستنيينك', 'واتساب أسرع طريقة ⚡ مستنيينك هناك'],
      tel: ['📞 هتكلمنا؟ مستنيين مكالمتك', 'اتصل وإحنا معاك 📞'],
      mail: ['📧 ابعتلنا وهنرد عليك في أقرب وقت', 'إيميلك هيوصلنا على طول 📨'],
      social: ['📸 هتلاقي شغلنا وأخبارنا هناك… تابعنا!', 'تابعنا عشان تشوف الجديد أول بأول 🔔'],
      vcf: ['📇 احفظ رقمنا عشان توصلنا في أي وقت'],
      card: ['👀 {t}… عايز تعرف تفاصيلها؟', 'شكلك مهتم بـ{t} 😉 اسألني عنها'],
      faq: ['سؤال حلو 👌 لو عندك غيره اسألني', '💡 لو الإجابة مش كفاية، اسألني وأوضحلك أكتر'],
      offline: ['📡 النت فصل! متقلقش، هستناك لما يرجع'],
      online: ['📶 النت رجع! يلا نكمل 💪'],
      right: ['🤫 بتدور على حاجة؟ اسألني أسهل'],
      closed: ['لو احتجت حاجة تانية، أنا هنا 👋', 'كان كلام حلو 😄 أنا موجود في أي وقت'],
      lang: ['🌍 هتغير اللغة؟ أنا بتكلم الاتنين 😉'],
      select: ['🤔 بتنقي جزء معين؟ لو محتاج شرح أكتر اسألني'],
      work: ['😮 حلو ده؟ نقدر نعملك حاجة زيه', '👀 عجبك المشروع ده؟ اسألني عنه']
    }
  } : {
    hush: 'Shhhh…', name: 'Axentro Assistant', status: 'Online now', close: 'Close', sndOn: 'Mute sounds', sndOff: 'Turn sounds on',
    chat: 'Start a chat 💬', services: 'See services', home: 'Home 🏠',
    morning: ['Good morning ☀️ Welcome to Axentro!', 'Morning ☕ Great to have you here'],
    noon: ['Welcome to Axentro 👋', 'Hi there 👋 Glad you stopped by'],
    evening: ['Good evening 🌙 Welcome to Axentro', 'Evening ✨ Welcome in'],
    back: ['Welcome back! 😄 We missed you', 'Good to see you again 👋'],
    hi: {
      home: ['I\'m your guide here. Ask me about any service or project idea 👇', 'Tell me about your business and I\'ll suggest where to start 👇'],
      services: ['All our services in one place. Not sure which one? Ask me 👇', 'Tell me what you do and I\'ll suggest the best fit 👇'],
      service: ['Looks like you\'re interested in ' + S + ' 👀 Ask me anything', 'This page is all about ' + S + '. Any questions? 👇'],
      about: ['Want to know us better? Ask me anything about Axentro 👇', 'Here\'s who we are and how we work, and I can fill in the gaps 👇'],
      links: ['Every way to reach us, in one place 👇 Or just ask me', 'Pick whatever suits you, or talk to me right here 👇'],
      privacy: ['Your data is safe with us 🔒 Any privacy question?', 'If anything here isn\'t clear, just ask me 👇'],
      notfound: ['Oops! 🤔 This page wandered off… no worries, I\'ll get you back on track', 'This page doesn\'t exist 😅 Let me help you find what you need'],
      work: ['Some of our work 👀 Ask me about anything you like', 'Browse our projects… then tell me what you need 👇'],
      other: ['Need a hand? I\'m right here 👋']
    },
    qs: {
      home: ['What services do you offer?', 'I need a website for my company. Where do I start?', 'How long does a project take?', 'Do you build systems for shops and companies?'],
      services: ['Which service fits my business?', 'Can you build a custom system for me?', 'Do you offer support after launch?', 'Website vs. system: what\'s the difference?'],
      service: ['What are the features of ' + S + '?', 'How long does ' + S + ' take?', 'Can I see examples of ' + S + '?', 'How is the cost of ' + S + ' estimated?'],
      about: ['Who is behind Axentro?', 'How do you work from idea to launch?', 'What makes you different?', 'Do you work with clients worldwide?'],
      links: ['What\'s the fastest way to reach you?', 'Where can I see your work?', 'When do you usually reply?'],
      privacy: ['What do you do with my data?', 'Is my data shared with anyone?', 'How do I ask for my data to be deleted?'],
      notfound: ['Help me find what I\'m looking for', 'What services do you have?'],
      work: ['Can you build something like this for me?', 'How long did this project take?', 'Which service fits my business?'],
      other: ['What services do you offer?', 'I want to start a project']
    },
    page: {
      home: ['Got a project idea? Tell me and I\'ll suggest where to start ✨', 'Need a website or a business system? I\'ll guide you step by step', '💬 Ask me about any service, I\'ll explain it in seconds'],
      services: ['🎯 Tell me your business type and I\'ll suggest the best fit', 'Can\'t find what you need? We build custom solutions too 🛠️', 'Each service solves a real business problem. Tap any of them'],
      service: ['Wondering how ' + S + ' fits your business? Tell me about it', '💡 Any question about ' + S + '? Just ask', '⏱️ Curious about timelines for ' + S + '? Ask me'],
      about: ['🤝 We build things that actually serve your business', 'Curious about our process? Ask me 🧩'],
      links: ['📲 Tap any link and you\'ll reach us right away', 'In a hurry? WhatsApp is the fastest ⚡'],
      privacy: ['🔒 If any part is unclear, ask me and I\'ll explain it simply', 'Your privacy matters to us. Ask me anything'],
      notfound: ['Try going back home or browse our services 👇', 'Maybe the link has a small typo… tell me what you were looking for 🔍'],
      work: ['✨ Every project here was built for a real client. Tap any of them', 'Want something like this? Ask me 👇'],
      other: ['Need a hand? I\'m right here 👋']
    },
    sec: {
      services: ['💡 Not sure which service fits? Tell me about your business', 'Tap any service for details, or ask me if you\'re unsure 😉'],
      contact: ['🚀 One step to start your project! Fill the form or chat with me', 'We reply as fast as we can ⚡ Send us your idea'],
      faq: ['Didn\'t find your question? Ask me directly 😉'],
      process: ['🧩 That\'s our path from idea to launch. Want a timeline for yours?'],
      'what-we-do': ['Tell me exactly what you need and I\'ll point you to the right service 🎯'],
      values: ['🤝 Transparency and quality come first. Try asking me anything']
    },
    knock: ['Knock knock 👀 Still there? I\'m ready to help', 'Want to save time? Ask me anything ⚡', 'Just checking in 😄 Any question about your project?'],
    peek: ['Boo! 👀 Tap me', 'Over here… 🙈', 'See me? 😄'],
    found: ['You found me! 🎉 Shall we talk?', 'Caught me 😅 How can I help?', 'Ta-da! 🦾 Ready when you are'],
    wake: ['Oh! I was recharging 🔋 How can I help?', 'I\'m up! ⚡ Was waiting for you'],
    exit: ['Wait a sec! ✋ Any question before you go? I\'m here', 'Before you go 👋 can I help with something quick?'],
    fast: ['Whoa! 😵‍💫 You made me dizzy… looking for something?', 'That was fast 😅 Tell me what you\'re after and I\'ll take you there'],
    bottom: ['You made it to the end! 🏁 Liked what you saw? Let\'s talk', 'Bravo, you reached the bottom 🎉 Next step: tell us your idea'],
    ret: ['You\'re back! 👋 I was waiting', 'Welcome back 😄 pick up where you left off'],
    cta: ['👌 That button takes you straight to us', 'Go ahead, tap it 😉'],
    r: {
      top: ['🚀 Back to the top! Where to next?', 'Up we go ✈️ Looking for something?'],
      copy: ['📋 Copied something? Ask me if you need more details', 'Copied 👀 Must be important… want me to explain more?'],
      dark: ['🌙 Dark mode! Easier on the eyes', 'Dark mode looks sharp 😎'],
      light: ['☀️ Let there be light!', 'Light mode ☀️ crisp and clear'],
      formFocus: ['✍️ Writing to us? Take your time, and ask me if you\'re unsure', 'Just describe your idea simply, we\'ll get it 👌'],
      formLong: ['Sounds like a big idea 😄 Keep going, I\'m excited!', 'The more details you share, the better we can help 💡'],
      formSend: ['🎉 Great! We\'re getting your message and will reply soon', 'On its way 🚀 We\'ll be in touch very soon'],
      wa: ['💚 See you on WhatsApp!', 'WhatsApp is the fastest ⚡ See you there'],
      tel: ['📞 Calling us? We\'re ready', 'Give us a ring 📞'],
      mail: ['📧 Send it over, we\'ll reply as soon as we can', 'Your email will reach us right away 📨'],
      social: ['📸 You\'ll find our work and news there. Follow along!', 'Follow us to catch what\'s new 🔔'],
      vcf: ['📇 Save our contact so you can reach us anytime'],
      card: ['👀 {t}… want the details?', 'Interested in {t}? 😉 Ask me about it'],
      faq: ['Good question 👌 Got another one? Ask me', '💡 If the answer isn\'t enough, ask me for more'],
      offline: ['📡 You\'re offline! No worries, I\'ll wait'],
      online: ['📶 Back online! Let\'s continue 💪'],
      right: ['🤫 Looking for something? Just ask me'],
      closed: ['If you need anything else, I\'m here 👋', 'Nice chat 😄 I\'m around anytime'],
      lang: ['🌍 Switching languages? I speak both 😉'],
      select: ['🤔 Highlighting something? Ask me for more detail'],
      work: ['😮 Like this one? We can build one for you', '👀 Interested in this project? Ask me about it']
    }
  };
  /* legacy names used further down */
  T.ask = AR ? 'اسأل عن ' + S : 'Ask about ' + S;
  T.askText = AR ? 'عايز أعرف تفاصيل أكتر عن ' + S : 'I would like to know more about ' + S;
  var svcName = S;
  var used = {};
  function pick(list) {
    if (!list || !list.length) return '';
    var key = list[0], seen = used[key] || (used[key] = []);
    var free = list.filter(function (_, i) { return seen.indexOf(i) < 0; });
    if (!free.length) { seen.length = 0; free = list; }
    var s = free[Math.floor(Math.random() * free.length)];
    seen.push(list.indexOf(s));
    return s;
  }
  /* extra lines for the new reactions */
  T.r.scroll = AR ? ['⬇️ كمّل لتحت وهتلاقي أكتر…', 'في أكتر تحت 👇 اسكرول وشوف'] : ['⬇️ Keep scrolling, there is more below', 'Scroll down for more 👇'];

  /* ---------- sound (synthesised, no files) ---------- */
  var Snd = (function () {
    var ac = null, out = null, nb = null, on = true;
    try { on = localStorage.getItem('axm-sound') !== 'off'; } catch (e) {}
    /* the context is created only inside a real user gesture, so browsers never leave it suspended */
    function make() {
      if (ac) return ac;
      var A = window.AudioContext || window.webkitAudioContext;
      if (!A) return null;
      ac = new A(); out = ac.createDynamicsCompressor(); out.threshold.value = -18;
      var g = ac.createGain(); g.gain.value = .34; out.connect(g); g.connect(ac.destination);
      nb = ac.createBuffer(1, ac.sampleRate, ac.sampleRate);
      var d = nb.getChannelData(0); for (var i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
      return ac;
    }
    /* only a real user gesture creates or resumes the context; resume() from a timer just logs a warning */
    function unlock(e) {
      /* scripted clicks (element.click()) are not user gestures: ignore them */
      if (e && !e.isTrusted) return;
      if (navigator.userActivation && !navigator.userActivation.isActive) return;
      var c = make(); if (!c) return;
      if (c.state === 'suspended') { try { var p = c.resume(); if (p && p.catch) p.catch(function () {}); } catch (e) {} }
    }
    ['pointerdown', 'pointerup', 'touchend', 'click', 'keydown'].forEach(function (ev) { addEventListener(ev, unlock, { passive: true, capture: true }); });

    function env(g, t, a, peak, dur) {
      g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(peak, t + a);
      g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    }
    function tone(f0, f1, dur, type, vol, at, pan) {
      var t = ac.currentTime + (at || 0), o = ac.createOscillator(), g = ac.createGain();
      o.type = type || 'sine'; o.frequency.setValueAtTime(f0, t);
      if (f1 && f1 !== f0) o.frequency.exponentialRampToValueAtTime(f1, t + dur);
      env(g, t, .006, vol, dur); o.connect(g);
      if (pan && ac.createStereoPanner) { var p = ac.createStereoPanner(); p.pan.value = pan; g.connect(p); p.connect(out); } else g.connect(out);
      o.start(t); o.stop(t + dur + .05);
    }
    function hiss(dur, vol, type, f0, f1, q, at, attack) {
      var t = ac.currentTime + (at || 0), s = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain();
      s.buffer = nb; s.loop = true; f.type = type; f.Q.value = q || 1;
      f.frequency.setValueAtTime(f0, t); if (f1) f.frequency.exponentialRampToValueAtTime(f1, t + dur);
      env(g, t, attack || .005, vol, dur); s.connect(f); f.connect(g); g.connect(out);
      s.start(t, Math.random() * .5); s.stop(t + dur + .05);
    }
    var S = {
      glass: function () { /* knuckle on a glass pane */
        hiss(.05, .5, 'bandpass', 3400, 0, 1.4); tone(2380, 2340, .22, 'sine', .22); tone(3960, 3900, .14, 'sine', .1); tone(1180, 1150, .1, 'triangle', .14);
      },
      whoosh: function () { hiss(.42, .32, 'bandpass', 380, 2600, .9, 0, .12); },
      swish: function () { hiss(.25, .2, 'bandpass', 1800, 500, 1, 0, .06); },
      pop: function () { tone(320, 980, .09, 'sine', .28); },
      boing: function () { tone(210, 640, .2, 'triangle', .26); tone(640, 520, .12, 'sine', .1, .2); },
      thud: function () { tone(130, 42, .28, 'sine', .55); hiss(.14, .28, 'lowpass', 600, 120, .7); tone(900, 880, .05, 'square', .03); },
      step: function () { tone(190, 95, .07, 'triangle', .16); hiss(.03, .08, 'highpass', 4000, 0, .7); },
      jet: function (dur) { /* ignition + thruster roar */
        tone(70, 40, .3, 'sine', .4); hiss(.12, .35, 'bandpass', 1200, 300, 1.2);
        hiss(dur, .38, 'lowpass', 260, 1900, 2.5, .05, .25); hiss(dur, .12, 'bandpass', 3200, 5200, .8, .05, .3);
        tone(110, 230, dur, 'sawtooth', .035, .05);
      },
      chime: function () { tone(880, 880, .16, 'sine', .11); tone(1320, 1320, .22, 'sine', .09, .07); },
      chatter: function () { /* friendly robot voice */
        for (var i = 0, t = 0; i < 4 + (Math.random() * 3 | 0); i++) { var f = 520 + Math.random() * 760; tone(f, f * (Math.random() < .5 ? 1.25 : .8), .06, 'square', .035, t); t += .065 + Math.random() * .03; }
      },
      sparkle: function () { for (var i = 0; i < 5; i++) { var f = 2200 + Math.random() * 2200; tone(f, f, .12, 'sine', .05, i * .05, Math.random() - .5); } },
      down: function () { tone(660, 110, .55, 'triangle', .16); tone(330, 60, .6, 'sine', .1, .05); },
      up: function () { [330, 495, 660, 990].forEach(function (f, i) { tone(f, f, .12, 'triangle', .13, i * .07); }); },
      startle: function () { tone(480, 1500, .11, 'square', .06); tone(1500, 720, .12, 'square', .05, .11); },
      click: function () { tone(1250, 1250, .03, 'square', .05); },
      shh: function () { hiss(.7, .12, 'highpass', 2500, 0, .6, 0, .2); },
      hush: function () { /* a whispered "hoooosh" */
        hiss(.42, .22, 'bandpass', 520, 380, 5, 0, .08); hiss(.42, .12, 'bandpass', 1100, 900, 6, 0, .08);
        hiss(.75, .2, 'highpass', 2600, 3400, .7, .32, .12);
      },
      tiptoe: function () { tone(260, 170, .05, 'triangle', .07); },
      hmm: function () { tone(300, 250, .18, 'triangle', .12); tone(250, 340, .2, 'triangle', .1, .18); },
      ding: function () { tone(1760, 1760, .35, 'sine', .14); tone(2640, 2640, .3, 'sine', .07, .02); },
      love: function () { tone(660, 880, .12, 'sine', .1); tone(990, 1320, .16, 'sine', .09, .12); },
      melody: function () { [523, 659, 784, 659, 880, 784].forEach(function (f, i) { tone(f, f, .14, 'triangle', .1, i * .16); }); },
      dizzy: function () { for (var i = 0; i < 4; i++) tone(1400 - i * 200, 1600 - i * 200, .08, 'sine', .07, i * .09); },
      wow: function () { tone(500, 900, .14, 'sine', .12); tone(900, 1200, .1, 'sine', .08, .14); }
    };
    return {
      play: function (n, a) {
        if (!on || document.hidden || !S[n] || !ac || ac.state !== 'running') return;
        try { S[n](a); } catch (e) {}
      },
      on: function () { return on; },
      toggle: function () { on = !on; try { localStorage.setItem('axm-sound', on ? 'on' : 'off'); } catch (e) {} if (on) { unlock(); if (ac && ac.state === 'running') S.chime(); } return on; }
    };
  })();

  var CSS = [
    '.ax-ai-fab::before{display:none!important}',
    '.ax-ai-fab{background:transparent!important;border:0!important;box-shadow:none!important}',
    /* no CSS filter on the canvas: a drop-shadow turned the sprite's semi-transparent edges into a grey box */
    '.ax-m-rig{position:relative;width:100%;height:100%;transform-origin:50% 100%;will-change:transform;transition:transform .8s cubic-bezier(.3,.7,.2,1)}',
    '.ax-mascot-cv{display:block;position:absolute;bottom:0;max-width:none!important;pointer-events:none;transform-origin:50% 100%}',
    '@keyframes ax-m-breathe{0%,100%{transform:translateY(0) scaleY(1)}50%{transform:translateY(-2px) scaleY(1.012)}}',
    '.ax-m-fx{position:absolute;inset:0;pointer-events:none;overflow:visible}',
    /* glass ripple from the knock */
    /* sparkles */
    /* sleep */
    '.ax-m-z{position:absolute;font:800 13px/1 Outfit,Cairo,sans-serif;color:#b9ff4d;text-shadow:0 0 8px rgba(159,255,0,.7);animation:ax-m-z 2.6s ease-out forwards}',
    '@keyframes ax-m-z{0%{transform:translate(0,0) scale(.6);opacity:0}20%{opacity:1}100%{transform:translate(22px,-46px) scale(1.25);opacity:0}}',
    /* surprise mark */
    /* emotes */
    /* whisper bubble */
    /* boot thrusters */
    '.ax-m-snd{position:absolute;top:6px;inset-inline-end:30px;width:22px;height:22px;border:0;border-radius:50%;cursor:pointer;display:grid;place-items:center;color:rgba(244,244,245,.6);background:transparent;transition:background .2s,color .2s}',
    '.ax-m-snd:hover{background:rgba(255,255,255,.1);color:#fff}.ax-m-snd svg{width:14px;height:14px}',
    '.ax-m-snd:focus-visible{outline:2px solid #fff;outline-offset:2px}',
    '[data-theme="light"] .ax-m-snd{color:rgba(21,21,26,.5)}',
    '.ax-m-head{padding-inline-end:44px!important}',
    /* screen edge he hides behind */
    '.ax-m-edge{position:fixed;left:0;width:9px;height:250px;z-index:9999;pointer-events:none;border-radius:0 8px 8px 0;background:linear-gradient(180deg,transparent,rgba(16,22,10,.92) 14%,rgba(16,22,10,.92) 86%,transparent);box-shadow:inset -2px 0 0 rgba(159,255,0,.85),3px 0 14px rgba(159,255,0,.35);opacity:0;transform:translateX(-100%);transition:opacity .35s ease,transform .45s cubic-bezier(.2,.9,.3,1.1),bottom .5s ease}',
    '.ax-m-edge::after{content:"";position:absolute;right:-1px;top:18%;height:18%;width:2px;background:#eaffc7;filter:blur(1px);animation:ax-m-scan 2.8s ease-in-out infinite}',
    '.ax-m-edge.on{opacity:1;transform:none}',
    '[data-theme="light"] .ax-m-edge{background:linear-gradient(180deg,transparent,rgba(255,255,255,.95) 14%,rgba(255,255,255,.95) 86%,transparent);box-shadow:inset -2px 0 0 #6bb300,3px 0 12px rgba(77,124,15,.3)}',
    /* bubble */
    '.ax-m-bubble{position:fixed;z-index:9999;width:max-content;max-width:min(272px,calc(100vw - 24px));padding:11px 14px 12px;border-radius:18px 18px 18px 6px;text-align:start;font:500 13.5px/1.65 Cairo,Inter,system-ui,sans-serif;color:#f4f4f5;background:linear-gradient(160deg,rgba(26,30,20,.93),rgba(9,10,12,.95)) padding-box,conic-gradient(from var(--ax-a,0deg),rgba(159,255,0,.9),rgba(80,220,255,.55),rgba(159,255,0,.15),rgba(159,255,0,.9)) border-box;border:1.5px solid transparent;box-shadow:0 18px 40px -8px rgba(0,0,0,.55),0 0 26px rgba(159,255,0,.14);-webkit-backdrop-filter:blur(14px);backdrop-filter:blur(14px);opacity:0;visibility:hidden;transform:translateY(10px) scale(.92);transform-origin:12% 100%;transition:opacity .3s ease,transform .38s cubic-bezier(.2,.9,.3,1.25),visibility 0s .3s;animation:ax-m-spin 5s linear infinite}',
    '@property --ax-a{syntax:"<angle>";inherits:false;initial-value:0deg}',
    '@keyframes ax-m-spin{to{--ax-a:360deg}}',
    '.ax-m-bubble.show{opacity:1;visibility:visible;transform:none;transition:opacity .3s ease,transform .38s cubic-bezier(.2,.9,.3,1.25),visibility 0s}',
    '.ax-m-bubble::after{content:"";position:absolute;top:100%;left:20px;width:14px;height:9px;background:inherit;clip-path:polygon(0 0,100% 0,0 100%);margin-top:-1px;background:rgba(10,11,12,.95)}',
    '.ax-m-head{display:flex;align-items:center;gap:7px;margin-bottom:3px;padding-inline-end:18px}',
    '.ax-m-av{position:relative;width:8px;height:8px;border-radius:50%;background:#9fff00;box-shadow:0 0 8px #9fff00;flex:none}',
    '.ax-m-av::after{content:"";position:absolute;inset:-4px;border-radius:50%;border:1.5px solid #9fff00;animation:ax-m-ping 1.8s ease-out infinite}',
    '@keyframes ax-m-ping{from{transform:scale(.5);opacity:.9}to{transform:scale(1.6);opacity:0}}',
    '.ax-m-head b{font:700 11.5px/1.3 Outfit,Cairo,sans-serif;letter-spacing:.3px;color:#a8ff1a}',
    '.ax-m-head i{font:500 10.5px/1.3 Cairo,Inter,sans-serif;font-style:normal;color:rgba(244,244,245,.55)}',
    '.ax-m-txt{margin:0;min-height:1.65em;white-space:pre-wrap}',
    '.ax-m-caret{display:inline-block;width:2px;height:1em;margin-inline-start:2px;vertical-align:-2px;background:#9fff00;animation:ax-m-blink .8s steps(1) infinite}',
    '@keyframes ax-m-blink{50%{opacity:0}}',
    '.ax-m-dots{display:inline-flex;gap:4px;padding:6px 0 2px}.ax-m-dots i{width:6px;height:6px;border-radius:50%;background:#9fff00;opacity:.4;animation:ax-m-dot 1s ease-in-out infinite}.ax-m-dots i:nth-child(2){animation-delay:.15s}.ax-m-dots i:nth-child(3){animation-delay:.3s}',
    '@keyframes ax-m-dot{40%{opacity:1;transform:translateY(-3px)}}',
    '.ax-m-chips{display:flex;flex-wrap:wrap;gap:6px;margin-top:9px}.ax-m-chips:empty{display:none}',
    '.ax-m-chip{font:600 12px/1 Cairo,Inter,sans-serif;padding:8px 12px;border-radius:999px;cursor:pointer;color:#0b0f05;background:linear-gradient(135deg,#c8ff6a,#9fff00);border:0;box-shadow:0 4px 12px rgba(159,255,0,.25);transition:transform .15s,box-shadow .15s;text-decoration:none;display:inline-flex;align-items:center}',
    '.ax-m-chip.alt{color:#d9ff9e;background:rgba(159,255,0,.1);box-shadow:inset 0 0 0 1px rgba(159,255,0,.45)}',
    '.ax-m-chip:hover{transform:translateY(-1px);box-shadow:0 6px 16px rgba(159,255,0,.35)}',
    '.ax-m-chip:focus-visible,.ax-m-x:focus-visible{outline:2px solid #fff;outline-offset:2px}',
    '.ax-m-x{position:absolute;top:6px;inset-inline-end:6px;width:22px;height:22px;border:0;border-radius:50%;cursor:pointer;display:grid;place-items:center;font:400 15px/1 system-ui;color:rgba(244,244,245,.6);background:transparent;transition:background .2s,color .2s}',
    '.ax-m-x:hover{background:rgba(255,255,255,.1);color:#fff}',
    '.ax-m-bar{position:absolute;left:14px;right:14px;bottom:4px;height:2px;border-radius:2px;background:rgba(159,255,0,.65);transform-origin:left;transform:scaleX(0)}',
    'html[dir="rtl"] .ax-m-bar{transform-origin:right}',
    '[data-theme="light"] .ax-m-bubble{color:#15151a;background:linear-gradient(160deg,rgba(255,255,255,.97),rgba(245,248,239,.97)) padding-box,conic-gradient(from var(--ax-a,0deg),#6bb300,rgba(0,150,200,.5),rgba(107,179,0,.15),#6bb300) border-box;box-shadow:0 16px 34px -8px rgba(0,0,0,.2)}',
    '[data-theme="light"] .ax-m-bubble::after{background:#fafcf6}',
    '[data-theme="light"] .ax-m-head b{color:#3f6b00}[data-theme="light"] .ax-m-head i{color:rgba(21,21,26,.5)}',
    '[data-theme="light"] .ax-m-chip.alt{color:#2f5200;background:rgba(107,179,0,.1);box-shadow:inset 0 0 0 1px rgba(77,124,15,.4)}',
    '[data-theme="light"] .ax-m-x{color:rgba(21,21,26,.5)}[data-theme="light"] .ax-m-x:hover{background:rgba(0,0,0,.06);color:#000}',
    '@media (max-width:768px){.ax-m-bubble{font-size:13px;max-width:min(236px,calc(100vw - 24px));padding:10px 12px 11px}}',
    '@media (prefers-reduced-motion:reduce){.ax-m-bubble{animation:none}.ax-m-av::after,.ax-m-tab{animation:none}}',
    '.ax-m-tab{position:absolute;left:10px;bottom:10px;width:38px;height:38px;border-radius:50%;display:none;place-items:center;color:#0b0f05;background:linear-gradient(135deg,#c8ff6a,#9fff00);box-shadow:0 6px 16px rgba(0,0,0,.3),0 0 0 0 rgba(159,255,0,.5);animation:ax-m-tab 2s ease-out infinite;pointer-events:none}',
    '.ax-m-tab svg{width:19px;height:19px}.ax-m-tab.on{display:grid}',
    '@keyframes ax-m-tab{0%{box-shadow:0 6px 16px rgba(0,0,0,.3),0 0 0 0 rgba(159,255,0,.5)}100%{box-shadow:0 6px 16px rgba(0,0,0,.3),0 0 0 14px rgba(159,255,0,0)}}',
  ].join('');

  /* ---------- state ---------- */
  var fab, rig, cv, cx, fx, bub, txtEl, chipsEl, barEl, edgeEl;
  var img = {}, wait = {};
  var mode = 'boot';           // boot | idle | playing | sleep | hidden
  var away = false, raf = 0, ptok = 0, timers = {}, lastAct = Date.now(), lastMsg = 0, msgCount = 0, K = 1, DPR = 1, hiddenAt = 0, foundAt = 0;
  var MUTE_KEY = 'axm-mute', muted = false, GAP = 8000, queued = null, typing = 0;
  try { muted = Date.now() - (+sessionStorage.getItem(MUTE_KEY) || 0) < 180000; } catch (e) {}

  function later(k, fn, ms) { clearTimeout(timers[k]); timers[k] = setTimeout(fn, ms); }
  function load(n) {
    if (img[n]) return Promise.resolve(img[n]);
    if (wait[n]) return wait[n];
    return (wait[n] = new Promise(function (ok) {
      var im = new Image(); im.decoding = 'async';
      /* decode off the main thread before the first draw, so a big sheet never freezes the page */
      im.onload = function () { var d = im.decode ? im.decode() : Promise.resolve(); d.catch(function () {}).then(function () { img[n] = im; ok(im); }); };
      im.onerror = function () { delete wait[n]; ok(null); };
      im.src = BASE + n + '.webp?v=' + VER;
    }));
  }
  /* the canvas is larger than the button so raised arms, props and the walk in/out are never cropped */
  function size() {
    DPR = Math.min(window.devicePixelRatio || 1, 2);
    var fw = fab.offsetWidth, fh = fab.offsetHeight, cw = Math.round(fw * 2.3), ch = Math.round(fh * 1.75);
    cv.style.width = cw + 'px'; cv.style.height = ch + 'px'; cv.style.left = ((fw - cw) / 2) + 'px';
    cv.width = Math.round(cw * DPR); cv.height = Math.round(ch * DPR);
    K = fh / (IDLE[3] - IDLE[1]);
  }
  /* draw frame f of a sheet so every clip lines up with the standing pose */
  function blit(id, f) {
    var im = img[id], m = CL[id];
    if (!im || !m) return;
    var k = K * DPR, mid = (IDLE[0] + IDLE[2]) / 2, col = f % m.cols, row = (f / m.cols) | 0;
    cx.clearRect(0, 0, cv.width, cv.height);
    cx.drawImage(im, col * m.cw, row * m.ch, m.cw, m.ch,
      cv.width / 2 + (m.box[0] - mid) * k, cv.height - (IDLE[3] - m.box[1]) * k, (m.box[2] - m.box[0]) * k, (m.box[3] - m.box[1]) * k);
  }
  function drawIdle() { blit('idle', 0); }
  function clear() { cx.clearRect(0, 0, cv.width, cv.height); }
  /* point on the button (fractions of its box), for little effects */
  function at(u, v) { return [fab.offsetWidth * u, fab.offsetHeight * v]; }

  function stop() { if (raf) cancelAnimationFrame(raf); raf = 0; ptok++; }
  /* play a video clip. o: done(), keep (stay on the last frame), speed, force, at:[[fraction, fn]] */
  function clip(id, o) {
    o = o || {};
    return new Promise(function (ok) {
      var fin = function () { if (o.done) o.done(); ok(); };
      if (RM || !CL[id]) return fin();
      var tok = ++ptok, asked = Date.now();
      if (raf) { cancelAnimationFrame(raf); raf = 0; }
      load(id).then(function (im) {
        if (tok !== ptok) return ok();
        if (!im || (o.soft && Date.now() - asked > 1800)) { if (mode === 'playing') idle(); return ok(); }
        mode = 'playing'; fab.classList.remove('ax-m-idle');
        var m = CL[id], rv = !!o.rev, fr = function (i) { return rv ? m.n - 1 - i : i; }, step = 1000 / (FPS * (o.speed || 1)), f = 0, t0 = 0, hooks = (SFX[id] || []).concat(o.at || []), fired = [];
        blit(id, fr(0));
        function tick(t) {
          if (tok !== ptok) return;
          if (!t0) t0 = t;
          if (t - t0 >= step) {
            t0 += step * Math.max(1, Math.floor((t - t0) / step));
            if (f >= m.n - 1) { raf = 0; if (!o.keep) idle(); return fin(); }
            f++; blit(id, fr(f));
            for (var i = 0; i < hooks.length; i++) if (!fired[i] && f / m.n >= hooks[i][0]) { fired[i] = 1; var h = hooks[i][1]; if (typeof h === 'string') Snd.play(h); else h(); }
          }
          raf = requestAnimationFrame(tick);
        }
        raf = requestAnimationFrame(tick);
      });
    });
  }
  /* a reaction clip: only when he is standing idle, and only if nothing else is playing */
  function go(id, o) {
    if (mode !== 'idle' && !(o && o.force)) return false;
    o = o || {}; o.soft = true; clip(id, o); return true;
  }
  function idle() {
    mode = 'idle';
    fab.classList.add('ax-m-idle'); fab.classList.remove('ax-m-sleep');
    drawIdle(); schedule();
  }

  /* ---------- bubble ---------- */
  function placeBubble() {
    var r = fab.getBoundingClientRect(), H = window.innerHeight;
    var left = Math.max(10, r.left + 2), bottom = Math.min(H - 60, Math.max(8, H - r.top - 4));
    bub.style.left = left + 'px'; bub.style.right = 'auto';
    /* pin the bubble's top edge and lift it by its own height with `translate`: it can grow while the
       text types in without moving its layout box, so it never counts as a layout shift */
    if (UPLIFT) { bub.style.bottom = 'auto'; bub.style.top = (H - bottom) + 'px'; bub.style.translate = '0 -100%'; }
    else bub.style.bottom = bottom + 'px';
  }
  var UPLIFT = !!(window.CSS && window.CSS.supports && window.CSS.supports('translate', '0 -100%'));  /* window.CSS: a local CSS string shadows the global */
  function chip(label, fn, alt) {
    var b = document.createElement('button'); b.type = 'button';
    b.className = 'ax-m-chip' + (alt ? ' alt' : ''); b.textContent = label;
    b.addEventListener('click', function (e) { e.stopPropagation(); Snd.play('click'); hideBubble(); fn(label); });
    chipsEl.appendChild(b);
  }
  var langShown = false;
  function sendChat(q) {
    openChat();
    setTimeout(function () {
      var t = document.querySelector('.ax-ai-textarea'), b = document.querySelector('.ax-ai-send-btn');
      if (!t) return;
      t.value = q; t.dispatchEvent(new Event('input', { bubbles: true }));
      setTimeout(function () { if (b && !b.disabled) b.click(); else t.focus(); }, 80);
    }, 450);
  }
  function navTo(href) { setTimeout(function () { location.href = href; }, 120); }
  /* chips: true/'page' -> two page questions + chat; or an array of [label, fn, alt] */
  function buildChips(c) {
    if (Array.isArray(c)) c.forEach(function (x) { chip(x[0], x[1], x[2]); });
    else if (PAGE === 'notfound') {
      chip(T.home, function () { navTo(homeHref); });
      chip(T.services, function () { navTo(servicesHref); }, true);
      chip(pick(T.qs.notfound), function (q) { sendChat(q); }, true);
    } else {
      var qs = T.qs[PAGE] || T.qs.other, a = pick(qs), b = pick(qs);
      if (b === a) b = '';
      chip(a, function (q) { sendChat(q); });
      if (b) chip(b, function (q) { sendChat(q); });
      chip(T.chat, function () { openChat(); }, true);
    }
    if (LANG_SWITCH && !langShown) { langShown = true; chip(LANG_SWITCH.label, function () { navTo(LANG_SWITCH.href); }, true); }
  }
  function openChat(prefill) {
    if (!chatOpen()) fab.click();
    if (prefill) setTimeout(function () {
      var t = document.querySelector('.ax-ai-textarea');
      if (t && !t.value) { t.value = prefill; t.dispatchEvent(new Event('input', { bubbles: true })); t.focus(); }
    }, 420);
  }
  /* say(text, {chips:true|'svc', ms, force}) */
  function say(text, o) {
    o = o || {};
    if (!text || chatOpen() || document.hidden) return false;
    if (!o.force && (muted || msgCount >= 8 || Date.now() - lastMsg < 16000)) return false;
    /* keep a clear gap between two bubbles: a forced one waits its turn (only the newest waits) */
    var gap = GAP - (Date.now() - lastMsg);
    if (gap > 0 && lastMsg) {
      if (o.force) { queued = [text, o]; later('q', function () { var a = queued; queued = null; if (a) say(a[0], a[1]); }, gap + 150); }
      return false;
    }
    lastMsg = Date.now(); msgCount++;
    clearInterval(typing); clearTimeout(timers.bub);
    txtEl.textContent = ''; chipsEl.textContent = '';
    barEl.style.transition = 'none'; barEl.style.transform = 'scaleX(0)';
    var dots = document.createElement('span'); dots.className = 'ax-m-dots';
    dots.innerHTML = '<i></i><i></i><i></i>'; txtEl.appendChild(dots);
    placeBubble(); bub.classList.add('show'); Snd.play('chime');
    var chars = Array.from(text), i = 0;
    later('bub', function () {
      txtEl.textContent = '';
      var span = document.createElement('span'), caret = document.createElement('i');
      caret.className = 'ax-m-caret'; txtEl.appendChild(span); txtEl.appendChild(caret);
      if (RM) i = chars.length;
      typing = setInterval(function () {
        i = Math.min(chars.length, i + 1); span.textContent = chars.slice(0, i).join('');
        if (i >= chars.length) {
          clearInterval(typing); caret.remove();
          if (o.chips) { buildChips(o.chips); placeBubble(); }
          var ms = o.ms || (o.chips ? 9000 : 5200);
          if (ms > 0) {
            requestAnimationFrame(function () {
              barEl.style.transition = 'transform ' + ms + 'ms linear'; barEl.style.transform = 'scaleX(1)';
            });
            later('bub', hideBubble, ms);
          }
        }
      }, 26);
    }, RM ? 0 : 650);
    return true;
  }
  function hideBubble() { clearInterval(typing); clearTimeout(timers.bub); bub.classList.remove('show'); }
  function chatOpen() { var p = document.getElementById('ax-ai-panel'); return !!(p && p.classList.contains('is-open')); }
  /* ---------- behaviours (all motion comes from the video clips) ---------- */
  function zzz() {
    if (mode !== 'sleep') return;
    var p = at(.62, .1), e = document.createElement('span');
    e.className = 'ax-m-z'; e.style.left = p[0] + 'px'; e.style.top = p[1] + 'px'; e.style.fontSize = (11 + Math.random() * 6) + 'px'; e.textContent = 'z';
    fx.appendChild(e); setTimeout(function () { e.remove(); }, 2700);
    later('z', zzz, 900);
  }
  function sleep() {
    if (mode !== 'idle' || chatOpen()) return;
    clip('yawn', { keep: true, done: function () {
      if (mode !== 'playing') return;
      mode = 'sleep'; fab.classList.remove('ax-m-idle'); fab.classList.add('ax-m-sleep'); drawIdle(); zzz();
      later('hide', sneakAway, 8000);
    } });
  }
  function wake(silent) {
    clearTimeout(timers.hide); clearTimeout(timers.z);
    fab.classList.remove('ax-m-sleep');
    mode = 'idle';
    clip('wake', { force: true, done: function () { if (!silent) say(pick(T.wake), { chips: true, force: !muted }); } });
  }
  /* he walks to the left edge of the screen and slips behind it (clip 'edgeout'), then peeks out with
     his head now and then (clip 'edgepeek'); one tap brings him back. Both clips come from the same video,
     whose frame edge sits at x = EDGE in the 720x1280 source space. */
  var EDGE = CL.edgeout ? CL.edgeout.box[0] + 4 : 140;
  function sneakAway() {
    if ((mode !== 'sleep' && mode !== 'idle') || chatOpen()) return;
    clearTimeout(timers.z); clearTimeout(timers.idle); hideBubble();
    fab.classList.remove('ax-m-sleep'); mode = 'idle'; away = true;
    setTuck(true); showEdge(true);
    clip('edgeout', { keep: true, force: true, done: function () {
      if (!away) return;
      mode = 'hidden'; hiddenAt = Date.now(); clear();
      load('edgepeek');
      later('peek', peek, 3500 + Math.random() * 3000);
    } });
  }
  /* the glowing edge board he hides behind */
  function showEdge(on) {
    if (!edgeEl) return;
    if (on) { var r = fab.getBoundingClientRect(); edgeEl.style.bottom = Math.max(0, innerHeight - r.bottom - 20) + 'px'; }
    edgeEl.classList.toggle('on', !!on);
  }
  /* slide the rig so the clip's frame edge lands exactly on the screen's left edge */
  function setTuck(on) {
    if (!on) { rig.style.transform = ''; return; }
    var r = fab.getBoundingClientRect(), x = r.left + fab.offsetWidth / 2 + (EDGE - (IDLE[0] + IDLE[2]) / 2) * K;
    /* the hard cut of the video frame sits just under the glowing board, so the whole face shows when he peeks */
    var lip = edgeEl ? Math.max(0, edgeEl.offsetWidth - 2) : 0;
    rig.style.transform = 'translateX(' + (lip - x).toFixed(1) + 'px)';
  }
  function peek() {
    if (!away) return;
    if (mode === 'playing' || chatOpen() || document.hidden) return later('peek', peek, 6000);
    if (!muted && Math.random() < .45 && Date.now() - lastMsg > 20000) setTimeout(function () { if (away) say(pick(T.peek), { force: false, ms: 3800 }); }, 900);
    clip('edgepeek', { keep: true, force: true, done: function () {
      later('peek', function () {
        if (!away) return;
        mode = 'hidden'; clear();
        later('peek', peek, 12000 + Math.random() * 12000);
      }, 1600);
    } });
  }
  /* one tap brings him back: he walks in from the same edge */
  function found() {
    clearTimeout(timers.hide); clearTimeout(timers.z); clearTimeout(timers.idle); clearTimeout(timers.peek); hideBubble();
    fab.classList.remove('ax-m-sleep'); setTuck(false); showEdge(false);
    away = false; mode = 'idle'; foundAt = Date.now();
    clip('walkin', { force: true, at: [[.58, function () { say(pick(T.found), { chips: true, force: true }); }]] });
  }
  function knock(msg) {
    go('knock');
    if (msg) setTimeout(function () { say(pick(T.knock), { chips: true, force: msg === 'attn' && !muted }); }, 1400);
  }

  /* entrance: he walks in from the left edge and waves */
  function enter() {
    var first = true;
    try { first = !sessionStorage.getItem('axm-in'); sessionStorage.setItem('axm-in', '1'); } catch (e) {}
    var visits = 1;
    try { visits = (+localStorage.getItem('axm-v') || 0) + 1; if (first) localStorage.setItem('axm-v', visits); } catch (e) {}
    var h = new Date().getHours();
    var hello = visits > 1 ? pick(T.back) : pick(h >= 5 && h < 12 ? T.morning : h >= 12 && h < 17 ? T.noon : T.evening);
    var greet = (first && PAGE !== 'notfound' ? hello + '\n' : '') + pick(T.hi[PAGE] || T.hi.other);
    var opts = { chips: true, force: true, ms: 11000 };
    /* reduced motion or a lite device: he is simply there, no entrance clip to download */
    if (RM || LITE) { idle(); setTimeout(function () { say(greet, opts); }, 600); return; }
    mode = 'idle';
    clip(first ? 'walkin' : 'hello', {
      force: true,
      at: [[.6, function () { if (PAGE !== 'notfound') say(greet, opts); }]],
      done: function () { if (PAGE === 'notfound') { go('shrug'); setTimeout(function () { say(greet, opts); }, 900); } }
    });
  }

  /* idle scheduler: small life signs, now and then a hint */
  var knocks = 0, lastKnock = 0, impatient = false, tiptoed = false, scrollHinted = false, lastIdleClip = '';
  /* clips with no click or event behind them: they rotate while he stands, reads or the visitor scrolls */
  var PAGE_IDLE = { service: ['coin'], services: ['coin'], privacy: ['guard'], notfound: ['shrug'], work: ['amazed'], about: ['heart'], links: ['phone'] };
  var IDLE_POOL = ['look', 'present', 'wait', 'read', 'think', 'search', 'listen', 'tilt'].concat(PAGE_IDLE[PAGE] || []);
  var bag = [];
  /* shuffled rounds: every clip plays once per round, and never the same clip twice in a row */
  function nextIdle() {
    if (!bag.length) {
      bag = IDLE_POOL.filter(function (c) { return !LITE || img[c]; });
      if (!bag.length) bag = ['look'];
      for (var i = bag.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = bag[i]; bag[i] = bag[j]; bag[j] = t; }
    }
    var c = bag.pop();
    if (c === lastIdleClip && bag.length) { bag.unshift(c); c = bag.pop(); }
    return (lastIdleClip = c);
  }
  function schedule() { later('idle', tick, 4500 + Math.random() * 3500); }
  function tick() {
    if (mode !== 'idle' || chatOpen() || document.hidden) return schedule();
    var quiet = Date.now() - lastAct, doc = document.documentElement;
    if (quiet > 90000) return sleep();
    if (quiet > 45000 && !tiptoed) { tiptoed = true; return go('sneak'); }
    if (quiet > 17000 && !impatient) { impatient = true; return go('impatient'); }
    if (quiet > 8500 && knocks < 1 && Date.now() - lastKnock > 8000) { knocks++; lastKnock = Date.now(); return knock('attn'); }
    if (!scrollHinted && PAGE !== 'notfound' && scrollY < 40 && doc.scrollHeight > innerHeight * 1.8 && Date.now() - t0 > 12000 && quiet > 4000) {
      scrollHinted = true; return react('scroll', { clip: ['down', 'hint'], cool: 1e9 });
    }
    var r = Math.random();
    if (r < .55) go(nextIdle());
    else if (r < .75) { go('idea'); setTimeout(function () { say(pick(T.page[PAGE] || T.page.other), { chips: true }); }, 1500); }
    else if (r < .9) { go(nextIdle()); setTimeout(function () { say(pick(T.page[PAGE] || T.page.other), { chips: r < .85 }); }, 1500); }
    else schedule();
  }

  function activity() {
    lastAct = Date.now(); knocks = 0; impatient = false; tiptoed = false;
    /* a hidden mascot only comes back on a tap (see the click handler), not on every mouse move */
    if (mode === 'sleep') wake();
  }
  function onMove() { activity(); }

  /* a reaction to something the visitor did: a clip, then a short line (never two at once) */
  var cd = {}, lastReact = 0;
  function react(kind, o) {
    o = o || {};
    if (chatOpen() || document.hidden || mode === 'boot' || away) return;
    var now = Date.now();
    if (cd[kind] && now - cd[kind] < (o.cool || 20000)) return;
    if (!o.must && now - lastReact < 5000) return;
    cd[kind] = now; lastReact = now;
    var text = pick((T.r && T.r[kind]) || T[kind]);
    if (o.t) text = text.replace('{t}', o.t);
    function run() {
      var clipId = Array.isArray(o.clip) ? o.clip[Math.floor(Math.random() * o.clip.length)] : o.clip;
      if (clipId && mode === 'idle') go(clipId);
      if (muted && !o.must) return;
      say(text, { force: true, chips: o.chips });
    }
    if (mode === 'sleep') { wake(true); setTimeout(run, 1500); } else run();
  }

  var lastY = scrollY, lastT = performance.now(), maxY = 0;
  function onScroll() {
    activity();
    var now = performance.now(), v = Math.abs(scrollY - lastY) / Math.max(16, now - lastT), up = scrollY < lastY;
    lastY = scrollY; lastT = now; maxY = Math.max(maxY, scrollY);
    if (v > 4.5 && msgCount > 0) react('fast', { clip: 'startle', cool: 25000 });
    var doc = document.documentElement;
    if (scrollY + innerHeight >= doc.scrollHeight - 40 && doc.scrollHeight > innerHeight * 1.6)
      setTimeout(function () { react('bottom', { clip: ['bow', 'clap'], chips: true, cool: 90000 }); }, 400);
    if (up && scrollY < 60 && maxY > innerHeight * 1.5) { maxY = 0; react('top', { clip: 'flip', cool: 60000 }); }
  }
  var SECCLIP = { services: 'search', contact: 'beckon', faq: 'look', process: 'look', 'what-we-do': 'present', values: 'heart' };
  function watchSections() {
    if (!('IntersectionObserver' in window)) return;
    var seen = {};
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (en) {
        var id = en.target.id;
        if (!en.isIntersecting || seen[id]) return;
        seen[id] = true;
        setTimeout(function () {
          if (mode !== 'idle') return;
          var m = pick(T.sec[id]);
          go(SECCLIP[id] || 'look');
          setTimeout(function () { say(m, { chips: id === 'services' || id === 'faq' || id === 'contact', force: id === 'contact' && !muted }); }, 1300);
        }, 1100);
      });
    }, { threshold: .35 });
    Object.keys(T.sec).forEach(function (id) { var el = document.getElementById(id); if (el) io.observe(el); });
  }
  function cardTitle(card) {
    var h = card.querySelector('h3,h2,.card-title');
    if (!h) return '';
    var parts = h.textContent.split('|').map(function (x) { return x.trim(); }).filter(Boolean);
    var t = AR ? parts[0] : (parts[1] || parts[0]);
    return t && t.length > 46 ? t.slice(0, 44) + '…' : t;
  }
  function watchActions() {
    /* links and buttons */
    document.addEventListener('click', function (e) {
      if (!e.target.closest || fab.contains(e.target) || bub.contains(e.target)) return;
      var a = e.target.closest('a[href]');
      if (!a) return;
      var h = a.getAttribute('href') || '';
      if (/wa\.me|whatsapp/i.test(h)) react('wa', { clip: 'thumbs', cool: 15000, must: true });
      else if (/^tel:/i.test(h)) react('tel', { clip: 'phone', cool: 15000, must: true });
      else if (/^mailto:/i.test(h)) react('mail', { clip: 'mail', cool: 15000, must: true });
      else if (/instagram|tiktok|facebook|linkedin|youtube|x\.com|twitter/i.test(h)) react('social', { clip: 'highfive', cool: 15000 });
      else if (/\.vcf$/i.test(h)) react('vcf', { clip: 'thumbs', cool: 15000 });
    }, true);
    /* hovering a service or feature card */
    if (FINE) document.addEventListener('mouseover', function (e) {
      if (mode !== 'idle' || !e.target.closest) return;
      var card = e.target.closest('.card');
      if (card) { var t = cardTitle(card); if (t) { if (PAGE === 'work') react('work', { clip: 'amazed', cool: 18000 }); else react('card', { clip: 'present', t: t, cool: 18000 }); } return; }
      var cta = e.target.closest('a[href*="wa.me"],a[href*="#contact"],.btn-primary,.cta-button,.floating-wa');
      if (cta && !fab.contains(cta)) react('cta', { clip: 'point', cool: 60000 });
    }, { passive: true });
    /* forms (not the chat box) */
    var typed = 0;
    document.addEventListener('focusin', function (e) {
      var el = e.target;
      if (!el.matches || !el.matches('input,textarea,select') || el.closest('#ax-ai-panel')) return;
      if (el.type === 'hidden' || el.type === 'checkbox' || el.type === 'radio') return;
      react('formFocus', { clip: ['listen', 'nod'], cool: 180000 });
    });
    document.addEventListener('input', function (e) {
      var el = e.target;
      if (!el.matches || !el.matches('textarea,input[type="text"],input:not([type])') || el.closest('#ax-ai-panel')) return;
      if (el.value.length > 90 && !typed) { typed = 1; react('formLong', { clip: 'type', cool: 1e9 }); }
    });
    document.addEventListener('submit', function (e) {
      if (e.target.closest && e.target.closest('#ax-ai-panel')) return;
      react('formSend', { clip: 'celebrate', cool: 30000, must: true });
    }, true);
    /* FAQ items opened */
    document.addEventListener('toggle', function (e) {
      if (e.target.tagName === 'DETAILS' && e.target.open) react('faq', { clip: 'read', cool: 30000 });
    }, true);
    /* copying text */
    document.addEventListener('copy', function (e) {
      if (e.target.closest && e.target.closest('#ax-ai-panel')) return;
      react('copy', { clip: 'idea', cool: 30000 });
    });
    var selT = 0;
    document.addEventListener('selectionchange', function () {
      clearTimeout(selT);
      selT = setTimeout(function () {
        var sel = window.getSelection && getSelection(), n = sel && sel.anchorNode;
        if (!sel || String(sel).trim().length < 25 || (n && n.parentElement && n.parentElement.closest('#ax-ai-panel,.ax-m-bubble'))) return;
        react('select', { clip: 'tilt', cool: 120000 });
      }, 700);
    });
    /* touch screens have no hover: react when a card scrolls into the middle of the screen */
    if (!FINE && 'IntersectionObserver' in window) {
      var cio = new IntersectionObserver(function (es) {
        es.forEach(function (en) {
          if (!en.isIntersecting || mode !== 'idle') return;
          var t = cardTitle(en.target);
          if (PAGE === 'work') react('work', { clip: 'amazed', cool: 30000 });
          else if (t) react('card', { clip: 'present', t: t, cool: 30000 });
        });
      }, { threshold: .9, rootMargin: '-25% 0px -25% 0px' });
      document.querySelectorAll('.card').forEach(function (c) { cio.observe(c); });
    }
    document.addEventListener('contextmenu', function () { react('right', { clip: 'look', cool: 90000 }); });
    addEventListener('offline', function () { react('offline', { clip: 'sad', must: true, cool: 5000 }); });
    addEventListener('online', function () { react('online', { clip: 'dance', must: true, cool: 5000 }); });
    /* theme switch */
    var themeAt = Date.now() + 2500, lastTheme = document.documentElement.getAttribute('data-theme');
    new MutationObserver(function () {
      var th = document.documentElement.getAttribute('data-theme');
      if (th === lastTheme) return; lastTheme = th;
      if (Date.now() < themeAt) return;
      react(th === 'dark' ? 'dark' : 'light', { clip: 'spin', cool: 6000 });
    }).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
  }
  var exitDone = false, awayAt = 0, retDone = false, t0 = Date.now();
  function watchExit() {
    if (FINE) document.addEventListener('mouseout', function (e) {
      if (exitDone || e.relatedTarget || e.clientY > 2 || Date.now() - t0 < 8000 || chatOpen()) return;
      exitDone = true;
      if (mode === 'sleep') wake(true); else go('bye');
      setTimeout(function () { say(pick(T.exit), { chips: true, force: !muted }); }, 900);
    });
    document.addEventListener('visibilitychange', function () {
      if (document.hidden) { awayAt = Date.now(); return; }
      if (retDone || !awayAt || Date.now() - awayAt < 15000) return;
      retDone = true; lastAct = Date.now();
      setTimeout(function () {
        if (away) return found();
        if (mode === 'sleep') wake(true);
        else go('hide', { rev: true });
        setTimeout(function () { say(pick(T.ret), { force: !muted }); }, 1500);
      }, 400);
    });
  }

  /* textarea autosize in the chat panel (kept from the previous build) */
  function grow(e) {
    var t = e.target;
    if (!t || !t.classList || !t.classList.contains('ax-ai-textarea')) return;
    t.style.height = 'auto';
    var h = Math.min(t.scrollHeight, 140);
    t.style.height = h + 'px'; t.style.overflowY = t.scrollHeight > 140 ? 'auto' : 'hidden';
  }
  document.addEventListener('input', grow, true);
  function shrink() {
    setTimeout(function () {
      var t = document.querySelector('.ax-ai-textarea');
      if (t && !t.value) { t.style.height = ''; t.style.overflowY = 'hidden'; }
    }, 80);
  }
  document.addEventListener('click', function (e) { if (e.target.closest && e.target.closest('.ax-ai-send-btn,.ax-ai-quick-btn')) shrink(); }, true);
  document.addEventListener('keydown', function (e) { if (e.key === 'Enter' && !e.shiftKey) shrink(); }, true);
  /* ---------- boot ---------- */
  function mount() {
    fab = document.querySelector('.ax-ai-fab');
    if (!fab) return false;
    var st = document.createElement('style'); st.id = 'ax-mascot-style'; st.textContent = CSS; document.head.appendChild(st);
    var old = fab.querySelector('.ax-ai-mascot');
    rig = document.createElement('span'); rig.className = 'ax-m-rig'; rig.setAttribute('aria-hidden', 'true');
    cv = document.createElement('canvas'); cv.className = 'ax-mascot-cv'; cx = cv.getContext('2d');
    fx = document.createElement('span'); fx.className = 'ax-m-fx';
    rig.appendChild(cv); rig.appendChild(fx);
    bub = document.createElement('div'); bub.className = 'ax-m-bubble'; bub.dir = AR ? 'rtl' : 'ltr'; bub.setAttribute('role', 'status'); bub.setAttribute('aria-live', 'polite');
    bub.innerHTML = '<button type="button" class="ax-m-snd"></button><button type="button" class="ax-m-x"></button><div class="ax-m-head"><span class="ax-m-av"></span><b></b><i></i></div><p class="ax-m-txt"></p><div class="ax-m-chips"></div><span class="ax-m-bar"></span>';
    bub.querySelector('b').textContent = T.name; bub.querySelector('i').textContent = T.status;
    var x = bub.querySelector('.ax-m-x'); x.textContent = '×'; x.setAttribute('aria-label', T.close);
    x.addEventListener('click', function (e) {
      e.stopPropagation(); hideBubble(); muted = true; go('decline');
      try { sessionStorage.setItem(MUTE_KEY, Date.now()); } catch (er) {}
    });
    var sb = bub.querySelector('.ax-m-snd');
    var paintSnd = function () {
      var on = Snd.on();
      sb.setAttribute('aria-label', on ? T.sndOn : T.sndOff); sb.title = sb.getAttribute('aria-label');
      sb.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 5 6 9H3v6h3l5 4z"/>' + (on ? '<path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M18.5 5.5a9 9 0 0 1 0 13"/>' : '<path d="m16 9 5 6M21 9l-5 6"/>') + '</svg>';
    };
    paintSnd();
    sb.addEventListener('click', function (e) { e.stopPropagation(); Snd.toggle(); paintSnd(); });
    txtEl = bub.querySelector('.ax-m-txt'); chipsEl = bub.querySelector('.ax-m-chips'); barEl = bub.querySelector('.ax-m-bar');
    bub.addEventListener('click', function (e) { if (e.target === bub || txtEl.contains(e.target)) { hideBubble(); openChat(); } });
    document.body.appendChild(bub);
    edgeEl = document.createElement('span'); edgeEl.className = 'ax-m-edge'; edgeEl.setAttribute('aria-hidden', 'true'); document.body.appendChild(edgeEl);

    /* the standing pose and the entrance clip load first, everything else on demand */
    if (old) old.remove();
    fab.insertBefore(rig, fab.firstChild); size();
    var afterLoad = function (fn) {
      if (document.readyState === 'complete') setTimeout(fn, 300);
      else addEventListener('load', function () { setTimeout(fn, 300); }, { once: true });
    };
    Promise.all([load('idle'), LITE || RM ? null : load((function () { try { return sessionStorage.getItem('axm-in') ? 'hello' : 'walkin'; } catch (e) { return 'walkin'; } })())]).then(function (r) {
      if (!r[0]) { mode = 'idle'; return; }
      afterLoad(function () { var go2 = function () { setTimeout(enter, RM ? 200 : 400); }; if (window.requestIdleCallback) requestIdleCallback(go2, { timeout: 1500 }); else go2(); });
    });
    var warmed = false, warm = function () { if (warmed || LITE) return; warmed = true; ['knock', 'look', 'present', 'wait', 'think', 'tilt', 'thumbs', 'edgeout'].forEach(function (n, i) { setTimeout(function () { load(n); }, i * 500); }); };
    ['scroll', 'pointerdown', 'touchstart', 'mousemove', 'keydown'].forEach(function (ev) { addEventListener(ev, warm, { passive: true, once: true }); });
    afterLoad(function () { setTimeout(warm, 7000); });
    watchSections(); watchActions(); watchExit();

    var lastShy = 0;
    fab.addEventListener('click', function (e) {
      activity();
      if (away) { e.stopImmediatePropagation(); e.preventDefault(); found(); }
      else if (Date.now() - foundAt < 1600) { e.stopImmediatePropagation(); e.preventDefault(); }
      else hideBubble();
    }, true);
    fab.addEventListener('mouseenter', function () {
      activity();
      if (mode === 'idle' && FINE && !RM && Date.now() - lastShy > 30000) { lastShy = Date.now(); go(Math.random() < .5 ? 'shy' : 'tilt'); }
    });
    addEventListener('mousemove', onMove, { passive: true });
    addEventListener('scroll', onScroll, { passive: true });
    ['pointerdown', 'keydown', 'touchstart'].forEach(function (ev) { addEventListener(ev, activity, { passive: true }); });
    addEventListener('resize', function () {
      size();
      if (mode === 'idle' || mode === 'sleep') drawIdle();
      if (bub.classList.contains('show')) placeBubble();
    });
    /* quiet while the chat is open; a wave goodbye when it closes */
    var wasOpen = false;
    var mo = new MutationObserver(function () {
      var open = chatOpen();
      if (open) { hideBubble(); if (away) found(); }
      else if (wasOpen) { lastAct = Date.now(); setTimeout(function () { react('closed', { clip: 'bye', cool: 90000 }); }, 500); }
      wasOpen = open;
    });
    /* close the chat with a click anywhere outside it, or Escape */
    var closeChat = function () { var p = document.getElementById('ax-ai-panel'), c = p && p.querySelector('.ax-ai-close'); if (c) c.click(); };
    document.addEventListener('pointerdown', function (e) {
      if (!chatOpen()) return;
      var p = document.getElementById('ax-ai-panel');
      if (p.contains(e.target) || fab.contains(e.target) || bub.contains(e.target)) return;
      closeChat();
    }, true);
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && chatOpen()) closeChat(); });
    var watchPanel = function () { var p = document.getElementById('ax-ai-panel'); if (p) mo.observe(p, { attributes: true, attributeFilter: ['class'] }); else setTimeout(watchPanel, 500); };
    watchPanel();
    if (/axm-test/.test(location.search)) window.__axm = { clip: function (id) { mode = 'idle'; clip(id, { force: true }); }, go: go, found: found, sleep: sleep, wake: wake, sneak: sneakAway, say: say, react: react, mode: function () { return mode; }, clips: Object.keys(CL) };
    return true;
  }
  function boot() {
    if (mount()) return;
    var n = 0, iv = setInterval(function () { if (mount() || ++n > 40) clearInterval(iv); }, 150);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();

