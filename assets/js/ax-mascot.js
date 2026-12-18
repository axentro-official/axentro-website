/* Axentro assistant mascot: sprite engine, behaviours and smart bubbles */
(function () {
  'use strict';
  if (window.__axMascot) return;
  window.__axMascot = true;

  var BASE = '/assets/images/mascot/clips/', FPS = 12, VER = 19;
  var CL = {"amazed":{"n":52,"cols":11,"cw":145,"ch":226,"box":[140,454,542,1082]},"beckon":{"n":62,"cols":11,"cw":146,"ch":231,"box":[134,454,540,1096]},"bow":{"n":52,"cols":11,"cw":136,"ch":235,"box":[162,452,540,1104]},"bye":{"n":81,"cols":12,"cw":159,"ch":235,"box":[97,454,540,1106]},"celebrate":{"n":55,"cols":9,"cw":224,"ch":329,"box":[49,229,672,1142]},"clap":{"n":81,"cols":14,"cw":125,"ch":232,"box":[192,454,540,1098]},"coin":{"n":78,"cols":14,"cw":142,"ch":283,"box":[182,318,576,1104]},"dance":{"n":92,"cols":12,"cw":200,"ch":237,"box":[88,446,644,1104]},"decline":{"n":62,"cols":11,"cw":150,"ch":235,"box":[122,454,540,1106]},"down":{"n":82,"cols":12,"cw":184,"ch":236,"box":[98,448,610,1104]},"edgeout":{"n":14,"cols":4,"cw":165,"ch":212,"box":[136,470,595,1058]},"edgepeek":{"n":30,"cols":11,"cw":51,"ch":216,"box":[135,462,278,1062]},"flip":{"n":87,"cols":14,"cw":186,"ch":313,"box":[90,192,608,1062]},"fly":{"n":96,"cols":11,"cw":259,"ch":328,"box":[0,212,720,1122]},"guard":{"n":65,"cols":12,"cw":134,"ch":238,"box":[168,442,540,1104]},"heart":{"n":78,"cols":13,"cw":132,"ch":238,"box":[174,444,540,1106]},"hello":{"n":48,"cols":10,"cw":117,"ch":220,"box":[146,449,471,1060]},"hide":{"n":29,"cols":8,"cw":161,"ch":300,"box":[172,443,515,1082]},"highfive":{"n":66,"cols":12,"cw":152,"ch":254,"box":[118,398,540,1104]},"hint":{"n":96,"cols":14,"cw":113,"ch":216,"box":[196,458,509,1059]},"idea":{"n":71,"cols":15,"cw":141,"ch":373,"box":[150,72,542,1108]},"idle":{"n":1,"cols":1,"cw":93,"ch":217,"box":[214,458,472,1060]},"impatient":{"n":77,"cols":13,"cw":135,"ch":235,"box":[164,454,540,1106]},"knock":{"n":48,"cols":12,"cw":216,"ch":360,"box":[150,437,536,1080]},"listen":{"n":51,"cols":10,"cw":149,"ch":234,"box":[160,454,574,1104]},"look":{"n":75,"cols":13,"cw":137,"ch":235,"box":[160,452,540,1104]},"mail":{"n":86,"cols":11,"cw":230,"ch":226,"box":[62,454,700,1082]},"nod":{"n":96,"cols":14,"cw":105,"ch":218,"box":[188,454,481,1059]},"peek2":{"n":57,"cols":10,"cw":63,"ch":109,"box":[136,453,310,755]},"phone":{"n":80,"cols":12,"cw":175,"ch":234,"box":[110,454,596,1104]},"point":{"n":79,"cols":12,"cw":158,"ch":235,"box":[166,452,606,1106]},"present":{"n":45,"cols":10,"cw":158,"ch":234,"box":[190,454,630,1104]},"read":{"n":70,"cols":13,"cw":122,"ch":234,"box":[200,454,540,1104]},"sad":{"n":80,"cols":14,"cw":126,"ch":235,"box":[190,450,540,1104]},"search":{"n":76,"cols":12,"cw":161,"ch":220,"box":[118,452,566,1062]},"shrug":{"n":76,"cols":13,"cw":192,"ch":322,"box":[84,212,618,1106]},"shy":{"n":73,"cols":13,"cw":132,"ch":234,"box":[174,454,540,1104]},"sneak":{"n":87,"cols":11,"cw":223,"ch":235,"box":[0,432,620,1084]},"spin":{"n":86,"cols":13,"cw":158,"ch":238,"box":[168,446,608,1106]},"startle":{"n":85,"cols":15,"cw":161,"ch":357,"box":[126,112,572,1104]},"think":{"n":65,"cols":11,"cw":197,"ch":297,"box":[74,282,622,1106]},"thumbs":{"n":32,"cols":9,"cw":145,"ch":234,"box":[136,454,540,1104]},"tilt":{"n":48,"cols":11,"cw":93,"ch":216,"box":[216,459,473,1060]},"type":{"n":90,"cols":14,"cw":259,"ch":461,"box":[0,0,720,1280]},"wait":{"n":80,"cols":13,"cw":132,"ch":233,"box":[174,450,540,1096]},"wake":{"n":84,"cols":13,"cw":226,"ch":368,"box":[32,40,660,1062]},"walkin":{"n":92,"cols":13,"cw":204,"ch":271,"box":[0,334,566,1086]},"walkoff":{"n":37,"cols":7,"cw":180,"ch":266,"box":[0,422,500,1160]},"yawn":{"n":75,"cols":12,"cw":228,"ch":353,"box":[26,82,660,1062]}};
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
    edgeout: [[.1, 'tiptoe'], [.35, 'tiptoe'], [.6, 'hush']], edgepeek: [[.3, 'pop']], hide: [[.3, 'swish']], hint: [[.4, 'pop']], nod: [[.3, 'pop']],
    /* every clip makes a small sound, so the visitor hears that sound is on */
    look: [[.25, 'hmm']], present: [[.15, 'chime']], wait: [[.4, 'hmm']], read: [[.3, 'swish']], search: [[.25, 'whoosh']], listen: [[.3, 'pop']], point: [[.3, 'pop']],
    beckon: [[.3, 'chatter']], type: [[.15, 'tiptoe'], [.3, 'tiptoe'], [.45, 'tiptoe']], guard: [[.3, 'swish']], phone: [[.25, 'ding']], down: [[.35, 'pop']], shrug: [[.35, 'hmm']],
    decline: [[.3, 'down']], bye: [[.3, 'chatter']], walkoff: [[.3, 'tiptoe'], [.45, 'tiptoe'], [.6, 'tiptoe'], [.75, 'tiptoe'], [.9, 'hush']], peek2: [[.25, 'pop'], [.6, 'hmm']], fly: [[.12, 'whoosh'], [.3, 'whoosh'], [.5, 'sparkle'], [.85, 'thud']]
  };
  var RM = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var FINE = window.matchMedia('(pointer: fine)').matches;
  /* old phones, Save-Data or a 2G/3G link: no preloading, and only clips that are already downloaded play while idle */
  var NET = navigator.connection || {};
  var LITE = !!(NET.saveData || /(^|-)2g$/.test(NET.effectiveType || '') || (navigator.deviceMemory && navigator.deviceMemory <= 1));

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
    hush: 'هشش…', name: 'مساعد Axentro', status: 'متاح الآن', close: 'إغلاق', sndOn: 'كتم الصوت', sndOff: 'تشغيل الصوت',
    chat: 'ابدأ المحادثة', services: 'استعرض الخدمات', home: 'الصفحة الرئيسية',
    morning: ['صباح الخير، أهلاً بيك في Axentro', 'صباح الخير ☀️ نورت Axentro'],
    noon: ['أهلاً بيك في Axentro', 'أهلاً بيك 👋 مبسوطين بزيارتك'],
    evening: ['مساء الخير، أهلاً بيك في Axentro', 'مساء الخير 🌙 نورت Axentro'],
    back: ['أهلاً بيك تاني 👋 مبسوطين إنك رجعت', 'نورتنا تاني، نكمّل من مكان ما وقفنا؟'],
    hi: {
      home: ['أنا مساعدك هنا. قولي نشاطك وأنا أرشّحلك الحل المناسب', 'محتاج موقع أو نظام لشغلك؟ اسألني وهوضحلك كل حاجة'],
      services: ['هنا كل خدماتنا. لو محتار، قولي نشاطك وأرشّحلك الأنسب', 'كل خدمة هنا معمولة لمشكلة حقيقية في الشغل. اسألني عن أي واحدة'],
      service: ['دي صفحة ' + S + '. اسألني عن المميزات أو المدة أو التكلفة', 'مهتم بـ' + S + '؟ أقدر أوضحلك يناسب شغلك إزاي'],
      about: ['دي قصتنا وطريقة شغلنا. عندك سؤال عن Axentro؟', 'عايز تعرف بنشتغل إزاي من الفكرة للتسليم؟ اسألني'],
      links: ['كل طرق التواصل في مكان واحد. اختار اللي يريحك', 'تحب تكلمنا على طول؟ واتساب هو الأسرع'],
      privacy: ['لو أي جزء في سياسة الخصوصية مش واضح، اسألني وأوضحه', 'بياناتك بنتعامل معاها بمسؤولية. عندك سؤال؟'],
      notfound: ['الصفحة دي مش موجودة، بس أقدر أوصلك للي بتدور عليه', 'يبدو إن الرابط ده اتغيّر. خليني أساعدك تلاقي اللي محتاجه'],
      work: ['دي مشاريع نفذناها لعملاء حقيقيين. عجبك حاجة؟ اسألني عنها', 'شوف شغلنا، ولو حابب حاجة شبهه لنشاطك قولي'],
      other: ['محتاج مساعدة؟ أنا موجود']
    },
    qs: {
      home: ['إيه الخدمات اللي بتقدموها؟', 'محتاج موقع لشركتي، أبدأ منين؟', 'المشروع بياخد وقت قد إيه؟', 'بتعملوا أنظمة للمحلات والشركات؟'],
      services: ['أنهي خدمة تناسب نشاطي؟', 'ممكن نظام مخصص لشغلي؟', 'فيه دعم بعد التسليم؟', 'إيه الفرق بين الموقع والنظام؟'],
      service: ['إيه مميزات ' + S + '؟', S + ' بياخد وقت قد إيه؟', 'ينفع أشوف أمثلة على ' + S + '؟', 'التكلفة بتتحدد إزاي؟'],
      about: ['مين ورا Axentro؟', 'خطوات الشغل من الفكرة للتسليم؟', 'إيه اللي يميزكم؟', 'بتشتغلوا مع عملاء برا مصر؟'],
      links: ['أسرع طريقة أتواصل بيها؟', 'فين أشوف شغلكم؟', 'بتردوا في خلال قد إيه؟'],
      privacy: ['بتستخدموا بياناتي في إيه؟', 'بياناتي بتتشارك مع حد؟', 'إزاي أطلب مسح بياناتي؟'],
      notfound: ['ساعدني ألاقي اللي بدور عليه', 'إيه الخدمات اللي عندكم؟'],
      work: ['ممكن تعملولي حاجة زي دي؟', 'مشروع زي ده بياخد قد إيه؟', 'أنهي خدمة تناسب نشاطي؟'],
      other: ['إيه الخدمات اللي بتقدموها؟', 'عايز أبدأ مشروع']
    },
    page: {
      home: ['عندك فكرة مشروع؟ احكيلي عنها وأقولك نبدأ منين', 'بنبني مواقع وأنظمة بتوفر وقتك وبتزوّد مبيعاتك. تحب تعرف إزاي؟', 'سؤال واحد كفاية: نشاطك إيه؟ وأنا أرشّحلك الحل'],
      services: ['قولي نوع نشاطك وأرشّحلك أنسب خدمة', 'مش لاقي اللي محتاجه؟ بنعمل حلول مخصصة كمان', 'دوس على أي خدمة وشوف تفاصيلها، ولو محتار أنا موجود'],
      service: ['تحب تعرف ' + S + ' هيفرق في شغلك إزاي؟ احكيلي عن نشاطك', 'عندك سؤال عن ' + S + '؟ اسألني مباشرة', 'تحب تعرف المدة المتوقعة لـ' + S + '؟ اسألني'],
      about: ['هدفنا نبني حاجة بتخدم شغلك فعلاً، مش مجرد شكل حلو', 'تحب تعرف خطوات الشغل معانا؟ اسألني'],
      links: ['دوس على أي رابط وهتوصلنا على طول', 'لو مستعجل، واتساب هو الأسرع'],
      privacy: ['أي جزء مش واضح؟ اسألني وأشرحه ببساطة', 'خصوصيتك مهمة لنا. اسأل في أي وقت'],
      notfound: ['ارجع للرئيسية أو استعرض خدماتنا من هنا', 'قولي كنت بتدور على إيه وأنا أوصلك له'],
      work: ['كل مشروع هنا اتنفذ لعميل حقيقي. دوس على أي واحد', 'عايز حاجة شبه دي لشغلك؟ اسألني'],
      other: ['محتاج مساعدة؟ أنا موجود']
    },
    sec: {
      services: ['مش عارف تختار؟ قولي نشاطك وأرشّحلك الأنسب', 'دوس على أي خدمة لتفاصيلها، ولو محتار اسألني'],
      contact: ['خطوة واحدة وتبدأ مشروعك. املا النموذج أو كلمني هنا', 'ابعتلنا فكرتك وبنرد عليك في أسرع وقت'],
      faq: ['لو سؤالك مش موجود هنا، اسألني مباشرة'],
      process: ['دي خطواتنا من الفكرة للتسليم. تحب تعرف المدة المتوقعة لمشروعك؟'],
      'what-we-do': ['قولي محتاج إيه بالظبط وأوصلك للخدمة المناسبة'],
      values: ['الشفافية والجودة أساس شغلنا. اسألني عن أي حاجة']
    },
    knock: ['لسه معايا؟ لو عندك سؤال أنا جاهز', 'أقدر أوفر عليك وقت: اسألني أي سؤال عن مشروعك', 'عندك فكرة؟ احكيلي عنها في سطر'],
    watch: ['هبص كده… حد شايفني؟ 👀', 'محدش واخد باله… هستخبى شوية', 'هشش… هروح أريّح ورا الشاشة'],
    peek: ['أنا هنا… دوس عليّا', 'بتدور عليّا؟ 👀', 'لسه موجود، دوس وأرجع'],
    tapme: ['أنا هنا 👋 اضغط عليّا ونكمل', 'اضغط عليّا وأرجع أساعدك على طول', 'محتاجني؟ اضغط عليّا'],
    found: ['لقيتني! 😄 تحب أساعدك في إيه؟', 'مسكتني! يلا نكمل، اسألني اللي إنت عايزه', 'رجعت ومعاك. نبدأ؟'],
    wake: ['صحيت! أقدر أساعدك في إيه؟', 'أهلاً، كنت بريّح شوية. اسألني أي حاجة'],
    exit: ['قبل ما تمشي: لو عندك سؤال، أنا هنا', 'ممكن أساعدك في حاجة سريعة قبل ما تمشي؟'],
    fast: ['بتدور على حاجة معينة؟ قولي وأوصلك لها', 'شكلك مستعجل. اسألني وأوفر عليك الوقت'],
    bottom: ['وصلت لآخر الصفحة. الخطوة الجاية: احكيلنا عن فكرتك', 'عجبك اللي شفته؟ يلا نتكلم عن مشروعك'],
    ret: ['أهلاً بيك تاني، نكمّل؟', 'رجعت! أنا موجود لو عندك سؤال'],
    cta: ['الزرار ده هيوصلك لنا مباشرة', 'دوس ونبدأ على طول'],
    r: {
      top: ['رجعنا لأول الصفحة. تحب تروح فين؟', 'بتدور على حاجة معينة؟ قولي'],
      copy: ['نسخت معلومة؟ لو محتاج تفاصيل أكتر اسألني', 'لو محتاج توضيح للجزء ده، أنا موجود'],
      dark: ['الوضع الليلي مريح أكتر للعين 🌙', 'اختيار موفق، الوضع الليلي'],
      light: ['الوضع النهاري ☀️', 'كده كل حاجة أوضح'],
      formFocus: ['اكتب فكرتك ببساطة، وإحنا هنفهمها', 'خد وقتك، ولو محتار في حاجة اسألني'],
      formLong: ['كل ما التفاصيل تزيد، نقدر نساعدك أحسن', 'فكرة واضحة. كمّل'],
      formSend: ['رسالتك وصلت 🎉 هنرد عليك في أقرب وقت', 'تمام! استلمنا رسالتك وهنتواصل معاك قريب'],
      wa: ['نشوفك على واتساب', 'واتساب هو أسرع طريقة، مستنيينك'],
      tel: ['مستنيين مكالمتك', 'اتصل وإحنا معاك'],
      mail: ['ابعتلنا وهنرد عليك في أقرب وقت', 'إيميلك هيوصل لنا على طول'],
      social: ['هتلاقي أحدث شغلنا هناك', 'تابعنا عشان تشوف الجديد أول بأول'],
      vcf: ['احفظ بياناتنا عشان توصل لنا في أي وقت'],
      card: ['{t}: تحب تعرف تفاصيلها؟', 'مهتم بـ{t}؟ اسألني عنها'],
      faq: ['لو الإجابة محتاجة توضيح أكتر، اسألني', 'عندك سؤال تاني؟ أنا موجود'],
      offline: ['الإنترنت فصل. هستناك لما يرجع'],
      online: ['الإنترنت رجع، نكمّل'],
      right: ['بتدور على حاجة؟ اسألني أسهل'],
      closed: ['لو احتجت حاجة تانية، أنا هنا', 'سعيد إني ساعدتك. موجود في أي وقت'],
      lang: ['بتكلم العربي والإنجليزي، اختار اللي يريحك'],
      select: ['محتاج شرح أكتر للجزء ده؟ اسألني'],
      work: ['عجبك المشروع ده؟ نقدر نعملك حاجة زيه', 'مهتم بمشروع زي ده؟ اسألني عنه']
    }
  } : {
    hush: 'Shh…', name: 'Axentro Assistant', status: 'Available now', close: 'Close', sndOn: 'Mute sounds', sndOff: 'Turn sounds on',
    chat: 'Start a chat', services: 'Browse services', home: 'Home page',
    morning: ['Good morning, welcome to Axentro', 'Good morning ☀️ Welcome to Axentro'],
    noon: ['Welcome to Axentro', 'Hello 👋 Great to have you here'],
    evening: ['Good evening, welcome to Axentro', 'Good evening 🌙 Welcome to Axentro'],
    back: ['Welcome back 👋 Good to see you again', 'Welcome back. Shall we pick up where we left off?'],
    hi: {
      home: ['I\'m your guide here. Tell me about your business and I\'ll suggest the right solution', 'Need a website or a business system? Ask me anything'],
      services: ['All our services in one place. Not sure? Tell me what you do and I\'ll recommend one', 'Each service solves a real business problem. Ask me about any of them'],
      service: ['This is our ' + S + ' page. Ask me about features, timelines or cost', 'Interested in ' + S + '? I can explain how it fits your business'],
      about: ['Our story and how we work. Any questions about Axentro?', 'Want to know how we go from idea to launch? Ask me'],
      links: ['Every way to reach us, in one place. Pick what suits you', 'Want to talk now? WhatsApp is the fastest'],
      privacy: ['If any part of this policy is unclear, ask me and I\'ll explain', 'We handle your data responsibly. Any questions?'],
      notfound: ['This page doesn\'t exist, but I can take you where you need to go', 'Looks like this link has changed. Let me help you find what you need'],
      work: ['These are projects we built for real clients. Ask me about any of them', 'Browse our work, and tell me if you\'d like something similar'],
      other: ['Need a hand? I\'m here']
    },
    qs: {
      home: ['What services do you offer?', 'I need a website for my company. Where do I start?', 'How long does a project take?', 'Do you build systems for shops and companies?'],
      services: ['Which service fits my business?', 'Can you build a custom system?', 'Do you offer support after launch?', 'Website vs. system: what\'s the difference?'],
      service: ['What are the features of ' + S + '?', 'How long does ' + S + ' take?', 'Can I see examples of ' + S + '?', 'How is the cost estimated?'],
      about: ['Who is behind Axentro?', 'What are your steps from idea to launch?', 'What makes you different?', 'Do you work with clients worldwide?'],
      links: ['What\'s the fastest way to reach you?', 'Where can I see your work?', 'How quickly do you reply?'],
      privacy: ['How do you use my data?', 'Is my data shared with anyone?', 'How do I request deletion?'],
      notfound: ['Help me find what I\'m looking for', 'What services do you have?'],
      work: ['Can you build something like this for me?', 'How long does a project like this take?', 'Which service fits my business?'],
      other: ['What services do you offer?', 'I want to start a project']
    },
    page: {
      home: ['Have a project idea? Tell me and I\'ll suggest where to start', 'We build websites and systems that save time and grow sales. Curious how?', 'One question is enough: what does your business do?'],
      services: ['Tell me your business type and I\'ll recommend the best fit', 'Can\'t find what you need? We build custom solutions too', 'Open any service for details, and ask me if you\'re unsure'],
      service: ['Wondering how ' + S + ' could help your business? Tell me about it', 'Any question about ' + S + '? Ask me directly', 'Want an estimated timeline for ' + S + '? Ask me'],
      about: ['We build things that genuinely serve your business', 'Curious about our process? Ask me'],
      links: ['Tap any link to reach us directly', 'In a hurry? WhatsApp is the fastest'],
      privacy: ['Anything unclear? I\'ll explain it simply', 'Your privacy matters to us. Ask anytime'],
      notfound: ['Head back home or browse our services from here', 'Tell me what you were looking for and I\'ll take you there'],
      work: ['Every project here was built for a real client. Open any of them', 'Want something like this for your business? Ask me'],
      other: ['Need a hand? I\'m here']
    },
    sec: {
      services: ['Not sure which to choose? Tell me what you do', 'Open any service for details, or ask me'],
      contact: ['One step to start your project. Fill in the form or chat with me', 'Send us your idea and we\'ll reply as soon as possible'],
      faq: ['Didn\'t find your question? Ask me directly'],
      process: ['That\'s our path from idea to launch. Want an estimated timeline for yours?'],
      'what-we-do': ['Tell me exactly what you need and I\'ll point you to the right service'],
      values: ['Transparency and quality come first. Ask me anything']
    },
    knock: ['Still there? I\'m ready if you have a question', 'I can save you time: ask me anything about your project', 'Have an idea? Describe it in one line'],
    watch: ['Let me check… is anyone watching? 👀', 'Nobody\'s looking… time for a quick break', 'Shh… I\'ll rest behind the screen'],
    peek: ['Still here… tap me', 'Looking for me? 👀', 'Tap and I\'ll come right back'],
    tapme: ['I\'m right here 👋 Tap me to continue', 'Tap me and I\'ll be right with you', 'Need me? Just tap me'],
    found: ['You found me! 😄 How can I help?', 'Caught me! Ask me anything', 'I\'m back. Shall we start?'],
    wake: ['I\'m up! How can I help?', 'Hello again. Ask me anything'],
    exit: ['Before you go: any questions? I\'m here', 'Can I help with something quick before you leave?'],
    fast: ['Looking for something specific? Tell me and I\'ll take you there', 'In a hurry? Ask me and save time'],
    bottom: ['You\'ve reached the end. Next step: tell us about your idea', 'Liked what you saw? Let\'s talk about your project'],
    ret: ['Welcome back. Shall we continue?', 'You\'re back! I\'m here if you have questions'],
    cta: ['This button takes you straight to us', 'Tap it and we\'ll get started'],
    r: {
      top: ['Back at the top. Where to next?', 'Looking for something? Tell me'],
      copy: ['Copied something? Ask me if you need more detail', 'Need that part explained? I\'m here'],
      dark: ['Dark mode is easier on the eyes 🌙', 'Good choice: dark mode'],
      light: ['Light mode ☀️', 'Everything looks crisp now'],
      formFocus: ['Describe your idea simply, we\'ll understand it', 'Take your time, and ask me if you\'re unsure'],
      formLong: ['The more detail you share, the better we can help', 'Clear idea. Keep going'],
      formSend: ['Message received 🎉 We\'ll reply as soon as possible', 'Got it! We\'ll be in touch soon'],
      wa: ['See you on WhatsApp', 'WhatsApp is the fastest way, we\'re waiting'],
      tel: ['We\'re ready for your call', 'Call us and we\'ll help right away'],
      mail: ['Send it over and we\'ll reply as soon as possible', 'Your email will reach us right away'],
      social: ['You\'ll find our latest work there', 'Follow us to see what\'s new'],
      vcf: ['Save our contact details to reach us anytime'],
      card: ['{t}: want the details?', 'Interested in {t}? Ask me about it'],
      faq: ['If you need more detail, ask me', 'Another question? I\'m here'],
      offline: ['You\'re offline. I\'ll wait until you\'re back'],
      online: ['Back online. Let\'s continue'],
      right: ['Looking for something? Just ask me'],
      closed: ['If you need anything else, I\'m here', 'Glad I could help. I\'m around anytime'],
      lang: ['I speak Arabic and English, pick what suits you'],
      select: ['Need that part explained? Ask me'],
      work: ['Like this project? We can build something similar for you', 'Interested in a project like this? Ask me about it']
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
  T.r.flyup = AR ? ['طالع معاك لفوق 🚀', 'رحلة سريعة لفوق! تحب أوصلك لقسم معين؟'] : ['Flying up with you 🚀', 'Quick trip up! Want me to take you somewhere?'];
  T.r.scroll = AR ? ['كمّل لتحت، فيه تفاصيل أكتر 👇', 'التفاصيل المهمة تحت، كمّل'] : ['Keep scrolling, there\'s more below 👇', 'The key details are further down'];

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
      var hi = function () { if (!greeted && on && c.state === 'running') { greeted = true; try { S.chime(); } catch (er) {} } };
      if (c.state === 'suspended') { try { var p = c.resume(); if (p && p.then) p.then(hi, function () {}); } catch (e) {} }
      else hi();
    }
    var greeted = false;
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
      wow: function () { tone(500, 900, .14, 'sine', .12); tone(900, 1200, .1, 'sine', .08, .14); },
      tick: function () { tone(2200, 2400, .045, 'sine', .035); }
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
    '.ax-m-sleep .ax-mascot-cv{animation:ax-m-breathe 3.6s ease-in-out infinite}',
    '@media (prefers-reduced-motion:reduce){.ax-m-sleep .ax-mascot-cv{animation:none}}',
    '.ax-m-fx{position:absolute;inset:0;pointer-events:none;overflow:visible}',
    /* glass ripple from the knock */
    /* sparkles */
    /* sleep */
    '.ax-m-z{position:absolute;font:700 12px/1 Outfit,Cairo,sans-serif;color:#c6ff6b;text-shadow:0 0 6px rgba(159,255,0,.55);opacity:0;pointer-events:none;animation:ax-m-z 3.2s ease-in-out forwards}.ax-m-z.l{animation-name:ax-m-zl}',
    '@keyframes ax-m-z{0%{transform:translate(0,0);opacity:0}18%{opacity:.95}50%{transform:translate(9px,-22px)}100%{transform:translate(4px,-46px);opacity:0}}@keyframes ax-m-zl{0%{transform:translate(0,0);opacity:0}18%{opacity:.95}50%{transform:translate(-9px,-22px)}100%{transform:translate(-4px,-46px);opacity:0}}',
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
    '.ax-m-edge{position:fixed;left:0;width:3px;height:260px;z-index:9999;pointer-events:none;border-radius:0 3px 3px 0;background:linear-gradient(180deg,transparent,#b6ff3d 14%,#9fff00 50%,#b6ff3d 86%,transparent);box-shadow:0 0 10px 1px rgba(159,255,0,.75),0 0 26px 4px rgba(159,255,0,.3);opacity:0;transition:opacity 1.2s ease,bottom .5s ease}',
    '.ax-m-edge.on{opacity:.9;animation:ax-m-glow 3.4s ease-in-out infinite}',
    '@keyframes ax-m-glow{50%{box-shadow:0 0 14px 2px rgba(159,255,0,.9),0 0 34px 6px rgba(159,255,0,.4)}}',
    '[data-theme="light"] .ax-m-edge{background:linear-gradient(180deg,transparent,#6bb300 14%,#4d7c0f 50%,#6bb300 86%,transparent);box-shadow:0 0 10px 1px rgba(77,124,15,.55)}',
    '@media (prefers-reduced-motion:reduce){.ax-m-edge.on{animation:none}}',
    '.ax-mascot-cv.ax-m-mirror{transform:scaleX(-1)}',
    /* bubble */
    '.ax-m-bubble{position:fixed;z-index:9999;width:max-content;max-width:min(300px,calc(100vw - 24px));padding:12px 16px 14px;border-radius:16px 16px 16px 4px;text-align:start;font:500 13.5px/1.7 Cairo,Inter,system-ui,sans-serif;color:#e9ebe6;background:rgba(14,16,13,.9);border:1px solid rgba(255,255,255,.09);box-shadow:0 1px 0 rgba(255,255,255,.04) inset,0 24px 48px -16px rgba(0,0,0,.6),0 8px 18px -10px rgba(0,0,0,.5);-webkit-backdrop-filter:blur(16px) saturate(140%);backdrop-filter:blur(16px) saturate(140%);opacity:0;visibility:hidden;transform:translateY(8px) scale(.97);transform-origin:16px 100%;transition:opacity .25s ease,transform .32s cubic-bezier(.2,.8,.2,1),visibility 0s .25s}',
    '.ax-m-bubble::before{content:"";position:absolute;inset-inline-start:0;top:14px;bottom:14px;width:2px;border-radius:2px;background:linear-gradient(180deg,#b6ff3d,#7fd400)}',
    '.ax-m-bubble.show{opacity:1;visibility:visible;transform:none;transition:opacity .25s ease,transform .32s cubic-bezier(.2,.8,.2,1),visibility 0s}',
    '.ax-m-bubble::after{content:"";position:absolute;top:100%;left:16px;width:12px;height:8px;margin-top:-1px;background:rgba(14,16,13,.9);clip-path:polygon(0 0,100% 0,0 100%)}',
    '.ax-m-head{display:flex;align-items:center;gap:8px;margin-bottom:6px;padding-bottom:7px;border-bottom:1px solid rgba(255,255,255,.07);padding-inline-end:18px}',
    '.ax-m-av{position:relative;width:7px;height:7px;border-radius:50%;background:#9fff00;flex:none}',
    '.ax-m-av::after{content:"";position:absolute;inset:-3px;border-radius:50%;border:1px solid rgba(159,255,0,.7);animation:ax-m-ping 2.4s ease-out infinite}',
    '@keyframes ax-m-ping{from{transform:scale(.6);opacity:.8}to{transform:scale(1.7);opacity:0}}',
    '.ax-m-head b{font:700 12px/1.3 Outfit,Cairo,sans-serif;letter-spacing:.2px;color:#f4f6f1}',
    '.ax-m-head i{font:500 11px/1.3 Cairo,Inter,sans-serif;font-style:normal;color:#8fdc1f}',
    '.ax-m-txt{margin:0;min-height:1.7em;white-space:pre-wrap;color:#dfe2da}',
    '.ax-m-caret{display:inline-block;width:2px;height:1em;margin-inline-start:2px;vertical-align:-2px;background:#9fff00;animation:ax-m-blink .9s steps(1) infinite}',
    '@keyframes ax-m-blink{50%{opacity:0}}',
    '.ax-m-dots{display:inline-flex;gap:4px;padding:7px 0 3px}.ax-m-dots i{width:5px;height:5px;border-radius:50%;background:#cfd4c8;opacity:.35;animation:ax-m-dot 1.1s ease-in-out infinite}.ax-m-dots i:nth-child(2){animation-delay:.15s}.ax-m-dots i:nth-child(3){animation-delay:.3s}',
    '@keyframes ax-m-dot{40%{opacity:1;transform:translateY(-2px)}}',
    '.ax-m-chips{display:flex;flex-wrap:wrap;gap:6px;margin-top:11px}.ax-m-chips:empty{display:none}',
    '.ax-m-chip{font:600 12px/1.25 Cairo,Inter,sans-serif;padding:7px 12px;border-radius:10px;cursor:pointer;color:#e6e9e2;background:rgba(255,255,255,.05);border:1px solid rgba(255,255,255,.12);transition:background .18s,border-color .18s,color .18s;text-decoration:none;display:inline-flex;align-items:center;text-align:start}',
    '.ax-m-chip:hover{background:rgba(159,255,0,.1);border-color:rgba(159,255,0,.5);color:#fff}',
    '.ax-m-chip.alt{color:#0b0f05;background:#9fff00;border-color:#9fff00;font-weight:700}',
    '.ax-m-chip.alt:hover{background:#b6ff3d;border-color:#b6ff3d;color:#0b0f05}',
    '.ax-m-chip:focus-visible,.ax-m-x:focus-visible{outline:2px solid #9fff00;outline-offset:2px}',
    '.ax-m-x{position:absolute;top:8px;inset-inline-end:8px;width:22px;height:22px;border:0;border-radius:6px;cursor:pointer;display:grid;place-items:center;font:400 15px/1 system-ui;color:rgba(233,235,230,.5);background:transparent;transition:background .2s,color .2s}',
    '.ax-m-x:hover{background:rgba(255,255,255,.08);color:#fff}',
    '.ax-m-bar{position:absolute;inset-inline:16px;bottom:5px;height:2px;border-radius:2px;background:rgba(159,255,0,.45);transform-origin:left;transform:scaleX(0)}',
    'html[dir="rtl"] .ax-m-bar{transform-origin:right}',
    '[data-theme="light"] .ax-m-bubble{color:#1b1d19;background:rgba(255,255,255,.94);border-color:rgba(20,30,10,.1);box-shadow:0 24px 48px -18px rgba(20,30,10,.28),0 6px 14px -8px rgba(20,30,10,.18)}',
    '[data-theme="light"] .ax-m-bubble::before{background:linear-gradient(180deg,#6bb300,#3f6b00)}',
    '[data-theme="light"] .ax-m-bubble::after{background:rgba(255,255,255,.94)}',
    '[data-theme="light"] .ax-m-head{border-bottom-color:rgba(20,30,10,.08)}',
    '[data-theme="light"] .ax-m-head b{color:#15170f}[data-theme="light"] .ax-m-head i{color:#3f6b00}',
    '[data-theme="light"] .ax-m-txt{color:#2a2d26}',
    '[data-theme="light"] .ax-m-dots i{background:#4a4f44}',
    '[data-theme="light"] .ax-m-chip{color:#22261d;background:rgba(20,30,10,.03);border-color:rgba(20,30,10,.14)}',
    '[data-theme="light"] .ax-m-chip:hover{background:rgba(107,179,0,.1);border-color:#6bb300;color:#15170f}',
    '[data-theme="light"] .ax-m-chip.alt{color:#fff;background:#3f6b00;border-color:#3f6b00}',
    '[data-theme="light"] .ax-m-chip.alt:hover{background:#4d7c0f;border-color:#4d7c0f;color:#fff}',
    '[data-theme="light"] .ax-m-x{color:rgba(21,21,26,.45)}[data-theme="light"] .ax-m-x:hover{background:rgba(0,0,0,.05);color:#000}',
    '[data-theme="light"] .ax-m-bar{background:rgba(63,107,0,.45)}',
    '@media (max-width:768px){.ax-m-bubble{font-size:13px;max-width:min(260px,calc(100vw - 24px));padding:11px 14px 13px}}',
    '@media (prefers-reduced-motion:reduce){.ax-m-av::after{animation:none}}',
  ].join('');

  /* ---------- state ---------- */
  var fab, rig, cv, cx, fx, bub, txtEl, chipsEl, barEl, edgeEl;
  var img = {}, wait = {};
  var mode = 'boot';           // boot | idle | playing | sleep | hidden
  var away = false, asleep = false, raf = 0, ptok = 0, timers = {}, lastAct = Date.now(), lastMsg = 0, msgCount = 0, K = 1, DPR = 1, hiddenAt = 0, foundAt = 0;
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
    /* read 1px inside the cell so the neighbouring frame never bleeds in as a thin vertical line */
    var sx = (m.box[2] - m.box[0]) * k / m.cw, sy = (m.box[3] - m.box[1]) * k / m.ch;
    cx.drawImage(im, col * m.cw + 1, row * m.ch + 1, m.cw - 2, m.ch - 2,
      cv.width / 2 + (m.box[0] - mid) * k + sx, cv.height - (IDLE[3] - m.box[1]) * k + sy, (m.cw - 2) * sx, (m.ch - 2) * sy);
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
        var m = CL[id], a0 = o.from || 0, a1 = Math.min(m.n - 1, o.to == null ? m.n - 1 : o.to), len = a1 - a0 + 1, rv = !!o.rev, dir = 1,
          fr = function (i) { return a0 + (rv ? len - 1 - i : i); }, step = 1000 / (FPS * (o.speed || 1)), f = 0, t0 = 0, hooks = (SFX[id] || []).concat(o.at || []), fired = [];
        cv.classList.toggle('ax-m-mirror', !!o.mirror);
        blit(id, fr(0));
        function tick(t) {
          if (tok !== ptok) return;
          if (!t0) t0 = t;
          if (t - t0 >= step) {
            t0 += step * Math.max(1, Math.floor((t - t0) / step));
            /* a loop goes back and forth over its frames until another clip takes over */
            if (o.loop) { if (f + dir > len - 1 || f + dir < 0) dir = -dir; f += dir; blit(id, fr(f)); raf = requestAnimationFrame(tick); return; }
            if (f >= len - 1) { raf = 0; cv.classList.remove('ax-m-mirror'); if (!o.keep) idle(); return fin(); }
            f++; blit(id, fr(f));
            for (var i = 0; i < hooks.length; i++) if (!fired[i] && (a0 + f) / m.n >= hooks[i][0]) { fired[i] = 1; var h = hooks[i][1]; if (typeof h === 'string') Snd.play(h); else h(); }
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
    mode = 'idle'; cv.classList.remove('ax-m-mirror');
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
      chip(T.home, function () { navTo(homeHref); }, true);
      chip(T.services, function () { navTo(servicesHref); });
      chip(pick(T.qs.notfound), function (q) { sendChat(q); });
    } else {
      var qs = T.qs[PAGE] || T.qs.other, a = pick(qs), b = pick(qs);
      if (b === a) b = '';
      chip(a, function (q) { sendChat(q); });
      if (b) chip(b, function (q) { sendChat(q); });
      chip(T.chat, function () { openChat(); }, true);
    }
    if (LANG_SWITCH && !langShown) { langShown = true; chip(LANG_SWITCH.label, function () { navTo(LANG_SWITCH.href); }); }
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
    /* asleep or hiding: silent, except the "tap me" hint and the one line on his way out */
    if ((asleep || away) && !o.tapme && !o.story) return false;
    /* quick = hover narration: replaces the text at once, skips the queue, no chime (the visitor closed the bubble -> stays quiet) */
    if (o.quick) { if (muted) return false; hvAt = Date.now(); }
    /* while the visitor is hovering things, other lines wait so they don't cut the explanation off */
    else if (Date.now() - hvAt < 3500 && !o.must) { if (o.force) { queued = [text, o]; later('q', function () { var a = queued; queued = null; if (a) say(a[0], a[1]); }, 3600); } return false; }
    else if (o.show) { if (muted) return false; }
    else if (!o.force && (muted || msgCount >= 8 || Date.now() - lastMsg < 16000)) return false;
    /* keep a clear gap between two bubbles: a forced one waits its turn (only the newest waits) */
    var gap = o.quick ? 0 : GAP - (Date.now() - lastMsg);
    if (gap > 0 && lastMsg) {
      if (o.force) { queued = [text, o]; later('q', function () { var a = queued; queued = null; if (a) say(a[0], a[1]); }, gap + 150); }
      return false;
    }
    if (!o.quick) { lastMsg = Date.now(); if (!o.show) msgCount++; }
    clearInterval(typing); clearTimeout(timers.bub);
    txtEl.textContent = ''; chipsEl.textContent = '';
    barEl.style.transition = 'none'; barEl.style.transform = 'scaleX(0)';
    var dots = document.createElement('span'); dots.className = 'ax-m-dots';
    dots.innerHTML = '<i></i><i></i><i></i>'; txtEl.appendChild(dots);
    placeBubble(); bub.classList.add('show'); if (!o.quick && !o.show) Snd.play('chime'); else Snd.play('tick');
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
      }, o.quick ? 11 : 26);
    }, RM || o.quick ? 0 : 650);
    return true;
  }
  function hideBubble() { clearInterval(typing); clearTimeout(timers.bub); bub.classList.remove('show'); }
  function chatOpen() { var p = document.getElementById('ax-ai-panel'); return !!(p && p.classList.contains('is-open')); }
  /* ---------- behaviours (all motion comes from the video clips) ---------- */
  var zSide = 0;
  function zzz() {
    if (!asleep) return;
    var right = zSide++ % 2 === 0, p = at(right ? .6 : .36, .13), e = document.createElement('span');
    e.className = 'ax-m-z' + (right ? '' : ' l'); e.style.left = p[0] + 'px'; e.style.top = p[1] + 'px'; e.textContent = 'z';
    fx.appendChild(e); setTimeout(function () { e.remove(); }, 3300);
    later('z', zzz, 1100);
  }
  /* the nap and hide story, all from the video clips:
     quiet for a minute -> yawns and dozes (zzz) -> wakes and stretches -> looks left and right
     ("is anyone watching?") -> tiptoes (shh) -> slips behind the screen edge -> every so often
     his head peeks out, looks around and ducks back -> one tap: "you found me!" */
  function sleep() {
    if (mode !== 'idle' || chatOpen()) return;
    hideBubble();
    clip('yawn', { keep: true, to: 60, done: function () {
      if (mode !== 'playing') return;
      asleep = true; fab.classList.remove('ax-m-idle'); fab.classList.add('ax-m-sleep'); zzz();
      /* asleep: the yawn stops on frame 60 (eyes closed, before any z appears); the wake clip starts
         from its frame 10, the same closed-eye pose, so nothing jumps and no z letters show */
      later('hide', sneakAway, 14000);
    } });
  }
  function wake(silent) {
    asleep = false; clearTimeout(timers.hide); clearTimeout(timers.z);
    fab.classList.remove('ax-m-sleep');
    mode = 'idle';
    clip('wake', { force: true, from: 10, done: function () { if (!silent) say(pick(T.wake), { chips: true, force: !muted }); } });
  }
  var EDGE = CL.edgeout ? CL.edgeout.box[0] + 4 : 140;
  function sneakAway() {
    if ((!asleep && mode !== 'idle') || chatOpen()) return;
    asleep = false;
    clearTimeout(timers.z); clearTimeout(timers.idle); clearTimeout(timers.hide); hideBubble();
    fab.classList.remove('ax-m-sleep'); mode = 'idle'; away = true;
    ['look', 'sneak', 'walkoff', 'edgepeek', 'walkin', 'flip', 'fly'].forEach(load);
    var step = function (id, o) { return function () { if (away) clip(id, o); }; };
    clip('wake', { force: true, from: 10, speed: 1.3, done: step('look', { force: true, at: [[.25, function () { if (away) say(pick(T.watch), { force: true, story: true, ms: 3200 }); }]], done: function () {
      if (!away) return;
      /* he turns and walks to the LEFT, off the screen, behind the thin green line (video "Robot walks and peeks") */
      clip('sneak', { force: true, keep: true, to: 33, at: [[.2, function () { Snd.play('hush'); }]], done: function () {
      if (!away) return;
      showEdge(true);
      clip('walkoff', { force: true, keep: true, done: function () {
        if (!away) return;
        mode = 'hidden'; hiddenAt = Date.now(); clear();
        rig.style.transition = 'none'; setTuck(true);
        requestAnimationFrame(function () { rig.style.transition = ''; });
        later('peek', peek, 4000 + Math.random() * 2500);
      } });
      } });
    } }) });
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
    var lip = edgeEl ? Math.max(0, edgeEl.offsetWidth - 1) : 0;
    rig.style.transform = 'translateX(' + (lip - x).toFixed(1) + 'px)';
  }
  var peekN = 0;
  function peek() {
    if (!away) return;
    if (mode === 'playing' || chatOpen() || document.hidden) return later('peek', peek, 5000);
    if (!muted && Math.random() < .4 && Date.now() - lastMsg > 25000) setTimeout(function () { if (away) say(pick(T.tapme), { force: true, tapme: true, ms: 3400 }); }, 1400);
    var back = function () { if (!away) return; mode = 'hidden'; clear(); later('peek', peek, 9000 + Math.random() * 8000); };
    clip('edgepeek', { keep: true, force: true, done: function () {
      if (!away) return;
      later('peek', function () { if (away) clip('edgepeek', { rev: true, keep: true, force: true, done: back }); }, 1400);
    } });
  }
  /* one tap brings him back: he walks in from the same edge */
  function found() {
    clearTimeout(timers.hide); clearTimeout(timers.z); clearTimeout(timers.idle); clearTimeout(timers.peek); hideBubble();
    fab.classList.remove('ax-m-sleep'); showEdge(false);
    away = false; mode = 'idle'; foundAt = Date.now();
    var how = ['walkin', 'flip', 'fly'][foundN++ % 3], line = function () { say(pick(T.found), { chips: true, force: true }); };
    rig.style.transition = 'none'; rig.style.transform = '';
    if (how === 'walkin') return clip('walkin', { force: true, at: [[.58, line]] });
    /* flip or fly: he starts just off the left edge and travels to his spot while the clip plays */
    var r = fab.getBoundingClientRect();
    rig.style.transform = 'translateX(' + (-(r.right + 30)).toFixed(0) + 'px)';
    var travel = function (ms) { return function () { rig.style.transition = 'transform ' + ms + 'ms cubic-bezier(.25,.8,.3,1)'; rig.style.transform = ''; }; };
    if (how === 'flip') clip('flip', { force: true, at: [[.12, travel(900)], [.8, line]], done: function () { rig.style.transition = ''; } });
    else clip('fly', { force: true, at: [[.14, travel(1700)], [.85, line]], done: function () { rig.style.transition = ''; } });
  }
  var foundN = Math.floor(Math.random() * 3);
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
    clip('walkin', {
      force: true,
      at: [[.6, function () { if (PAGE !== 'notfound') say(greet, opts); }]],
      done: function () { if (PAGE === 'notfound') { go('shrug'); setTimeout(function () { say(greet, opts); }, 900); } }
    });
  }

  /* idle scheduler: small life signs, now and then a hint */
  var knocks = 0, lastKnock = 0, impatient = false, tiptoed = false, scrollHinted = false, lastIdleClip = '';
  /* clips with no click or event behind them: they rotate while he stands, reads or the visitor scrolls */
  var PAGE_IDLE = { service: ['coin'], services: ['coin'], privacy: ['guard'], notfound: ['shrug'], work: ['amazed'], about: ['heart'], links: ['phone'] };
  /* the show: all the clips that are not tied to an event, in an order that flows */
  var PLAYLIST = ['look', 'present', 'idea', 'read', 'search', 'point', 'beckon', 'hello', 'thumbs', 'nod', 'listen', 'coin', 'type',
    'clap', 'highfive', 'heart', 'amazed', 'dance', 'flip', 'celebrate', 'fly', 'bow', 'guard', 'phone', 'mail', 'hint', 'down', 'shrug', 'startle', 'wait', 'knock', 'sad', 'decline'];
  /* what he says while doing each move (one line per move, rotating) */
  var CS = AR ? {
    look: ['بتفرّج على الصفحة معاك… خد راحتك 👀', 'كل حاجة هنا معمولة بعناية، اتفرّج براحتك'],
    present: ['أهلاً بيك في Axentro، اتفضّل 🙌', 'دي مساحتك… اسأل عن أي حاجة'],
    idea: ['عندك فكرة؟ إحنا نحوّلها لنظام شغّال 💡', 'كل مشروع كبير بيبدأ بفكرة صغيرة'],
    read: ['بقرأ التفاصيل عشان أجاوبك صح', 'المعلومة الصح بتوفّر وقت كتير'],
    search: ['بدوّر لك على الأنسب لشغلك 🔍', 'محتاج حاجة معيّنة؟ قولّي وأنا أوصّلك لها'],
    point: ['بص هنا… الخدمات كلها قدامك 👉', 'اختار اللي يناسبك وأنا معاك'],
    beckon: ['تعالى نتكلم عن مشروعك', 'قرّب… عندي لك حاجة تفيدك'],
    hello: ['أهلاً بيك 👋 أنا هنا لو محتاج أي حاجة', 'منوّر! أقدر أساعدك في إيه؟'],
    thumbs: ['اختيار موفّق 👍', 'إنت في المكان الصح'],
    nod: ['تمام، فاهمك كويس', 'أيوه… ده اللي بنعمله بالظبط'],
    listen: ['سامعك… احكيلي محتاج إيه', 'قولّي فكرتك وأنا أرتّبها معاك'],
    coin: ['أسعار واضحة ومن غير مفاجآت 💰', 'استثمار صغير يوفّر عليك كتير'],
    type: ['بنكتب كود نضيف وسريع ⌨️', 'كل سطر بيتعمل بدقة'],
    clap: ['برافو عليك إنك بتفكّر تطوّر شغلك 👏', 'خطوة ممتازة!'],
    highfive: ['يلا نبدأ سوا ✋', 'إحنا فريق واحد من أول يوم'],
    heart: ['بنحب اللي بنعمله ❤️', 'عملاءنا شركاء، مش أرقام'],
    amazed: ['شغل يستاهل تبص عليه ✨', 'النتيجة دايمًا بتفرق'],
    dance: ['لما المشروع يخلص في ميعاده 🕺', 'شغلك ماشي… والمزاج عالي'],
    flip: ['خفّة وسرعة في التنفيذ 🤸', 'مرونة في كل خطوة'],
    celebrate: ['كل إطلاق ناجح بنحتفل بيه 🎉', 'نجاحك هو نجاحنا'],
    fly: ['بنطلع بمشروعك لفوق 🚀', 'سرعة من غير ما نتنازل عن الجودة'],
    bow: ['تحت أمرك 🙏', 'شكرًا إنك اخترت تزورنا'],
    guard: ['بياناتك في أمان معانا 🛡️', 'الحماية جزء أساسي من كل نظام'],
    phone: ['تحب نتكلم؟ واتساب متاح 📞', 'مكالمة قصيرة توضّح كل حاجة'],
    mail: ['ابعتلنا تفاصيلك ونرد عليك بسرعة ✉️', 'رسالة واحدة وتبدأ الحكاية'],
    hint: ['فيه حاجات مفيدة تحت 👇', 'كمّل لتحت… لسه فيه كتير'],
    down: ['انزل شوية وشوف الباقي 👇', 'التفاصيل المهمة تحت'],
    shrug: ['مش متأكد تبدأ منين؟ أنا أساعدك', 'سؤال؟ مفيش سؤال صغير'],
    startle: ['أوه! لسه واخد بالي إنك هنا 😄', 'فاجأتني… أهلاً بيك'],
    wait: ['خد وقتك… أنا مستني', 'براحتك، أنا موجود'],
    knock: ['تك تك… فيه حد؟ 👋', 'لو محتاجني، أنا هنا'],
    sad: ['لو حاجة مش واضحة، قولّي وأوضّحها', 'ما تمشيش من غير ما تسأل 🙂'],
    decline: ['مش لازم تقرر دلوقتي… خد وقتك', 'من غير أي التزام، اسأل براحتك']
  } : {
    look: ['Looking around with you… take your time 👀', 'Everything here is built with care'],
    present: ['Welcome to Axentro 🙌', 'This is your space… ask me anything'],
    idea: ['Got an idea? We turn it into a working system 💡', 'Every big project starts with a small idea'],
    read: ['Reading the details so I answer you right', 'The right info saves a lot of time'],
    search: ["Finding what fits your business best 🔍", "Looking for something? Tell me and I'll point you there"],
    point: ['Look here… all our services are right in front of you 👉', "Pick what suits you, I'm with you"],
    beckon: ["Come, let's talk about your project", 'Come closer… I have something useful for you'],
    hello: ["Hi there 👋 I'm here if you need anything", 'Great to see you! How can I help?'],
    thumbs: ['Good choice 👍', "You're in the right place"],
    nod: ['Got it, I understand you', "Yes… that's exactly what we do"],
    listen: ["I'm listening… tell me what you need", "Share your idea and I'll help shape it"],
    coin: ['Clear pricing, no surprises 💰', 'A small investment that saves you a lot'],
    type: ['We write clean, fast code ⌨️', 'Every line is done with care'],
    clap: ["Well done for thinking about growing your business 👏", 'Great move!'],
    highfive: ["Let's start together ✋", "We're one team from day one"],
    heart: ['We love what we do ❤️', 'Our clients are partners, not numbers'],
    amazed: ['Work worth a closer look ✨', 'Results make the difference'],
    dance: ['When a project ships on time 🕺', 'Your project is on track… spirits high'],
    flip: ['Fast and agile delivery 🤸', 'Flexible at every step'],
    celebrate: ['We celebrate every successful launch 🎉', 'Your success is our success'],
    fly: ['Taking your project higher 🚀', 'Speed without cutting corners'],
    bow: ['At your service 🙏', 'Thanks for stopping by'],
    guard: ['Your data is safe with us 🛡️', 'Security is built into every system'],
    phone: ['Want to talk? WhatsApp is open 📞', 'A short call clears everything up'],
    mail: ["Send us your details and we'll reply fast ✉️", 'One message is all it takes to start'],
    hint: ["There's more useful stuff below 👇", "Keep scrolling… there's plenty more"],
    down: ['Scroll down to see the rest 👇', 'The important details are below'],
    shrug: ["Not sure where to start? I'll help", 'No question is too small'],
    startle: ['Oh! I just noticed you 😄', 'You surprised me… welcome'],
    wait: ["Take your time… I'll wait", "No rush, I'm right here"],
    knock: ["Knock knock… anyone there? 👋", "If you need me, I'm here"],
    sad: ["If something isn't clear, tell me and I'll explain", "Don't leave without asking 🙂"],
    decline: ["No need to decide now… take your time", 'No commitment, ask freely']
  };
  var csN = {};
  function showLine(id) {
    var a = CS[id]; if (!a) return;
    var i = (csN[id] = (csN[id] || 0) + 1) - 1;
    say(a[i % a.length], { show: true, force: true, ms: 3800 });
  }
  var IDLE_POOL = PLAYLIST;
  var bag = [];
  /* shuffled rounds: every clip plays once per round, and never the same clip twice in a row */
  var plI = 0;
  try { plI = +sessionStorage.getItem('axm-pl') || 0; } catch (e) {}
  function nextIdle() {
    /* the page's own clip first, then the show continues where the last page left it */
    var own = PAGE_IDLE[PAGE] && PAGE_IDLE[PAGE][0];
    if (own && !lastIdleClip) return (lastIdleClip = own);
    for (var k = 0; k < PLAYLIST.length; k++) {
      var c = PLAYLIST[plI % PLAYLIST.length]; plI++;
      if (c !== lastIdleClip && (!LITE || img[c])) { try { sessionStorage.setItem('axm-pl', plI % PLAYLIST.length); } catch (e) {} load(PLAYLIST[plI % PLAYLIST.length]); return (lastIdleClip = c); }
    }
    return (lastIdleClip = 'look');
  }
  function schedule() { later('idle', tick, 2600 + Math.random() * 2200); }
  function tick() {
    if (mode !== 'idle' || chatOpen() || document.hidden) return schedule();
    var quiet = Date.now() - lastAct, doc = document.documentElement;
    if (quiet > 60000) return sleep();
    if (quiet > 17000 && !impatient) { impatient = true; return go('impatient'); }
    if (quiet > 8500 && knocks < 1 && Date.now() - lastKnock > 8000) { knocks++; lastKnock = Date.now(); return knock('attn'); }
    if (!scrollHinted && PAGE !== 'notfound' && scrollY < 40 && doc.scrollHeight > innerHeight * 1.8 && Date.now() - t0 > 12000 && quiet > 4000) {
      scrollHinted = true; return react('scroll', { clip: ['down', 'hint'], cool: 1e9 });
    }
    if (Math.random() < .1 && Date.now() - lastMsg > 30000) { go('idea'); setTimeout(function () { say(pick(T.page[PAGE] || T.page.other), { chips: true }); }, 1500); return; }
    var id = nextIdle();
    if (go(id)) setTimeout(function () { if (mode === 'playing' || mode === 'idle') showLine(id); }, 700);
    else schedule();
  }

  function activity() {
    lastAct = Date.now(); knocks = 0; impatient = false; tiptoed = false;
    /* a hidden mascot only comes back on a tap (see the click handler), not on every mouse move */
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
    if (asleep) return;
    run();
  }

  var lastY = scrollY, lastT = performance.now(), maxY = 0, bottomY = -1;
  function onScroll() {
    activity();
    var now = performance.now(), v = Math.abs(scrollY - lastY) / Math.max(16, now - lastT), up = scrollY < lastY;
    lastY = scrollY; lastT = now; maxY = Math.max(maxY, scrollY);
    if (v > 4.5 && msgCount > 0) react('fast', { clip: 'startle', cool: 25000 });
    var doc = document.documentElement;
    if (scrollY + innerHeight >= doc.scrollHeight - 40 && doc.scrollHeight > innerHeight * 1.6)
      setTimeout(function () { react('bottom', { clip: ['bow', 'clap'], chips: true, cool: 90000 }); }, 400);
    if (scrollY + innerHeight >= doc.scrollHeight - 300) bottomY = scrollY;
    if (up && bottomY > 0 && bottomY - scrollY > innerHeight * .6) { bottomY = -1; react('flyup', { clip: 'fly', cool: 40000, must: true }); }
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
  /* ---------- hover narration: whatever the mouse rests on, he explains it ---------- */
  var HV = AR ? {
    svc: {
      'web-development': 'تصميم المواقع: موقع سريع واحترافي يعرض شغلك ويجيبلك عملاء جداد',
      'portfolio-websites': 'موقع شخصي يقدّمك باحترافية لأصحاب الشغل والعملاء',
      'booking-systems': 'نظام حجز أونلاين: عملاؤك يحجزوا بنفسهم في أي وقت، وإنت تتابع المواعيد من مكان واحد',
      'clinic-management-software': 'نظام العيادات: المواعيد وملفات المرضى والفواتير في شاشة واحدة',
      'ecommerce-development': 'متجر إلكتروني: اعرض منتجاتك واستقبل الطلبات أونلاين على مدار اليوم',
      'inventory-sales-system': 'نظام المخزون والمبيعات: تعرف رصيدك ومكسبك لحظة بلحظة',
      'crm-software': 'نظام CRM: كل عملائك ومتابعاتهم في مكان واحد، ومفيش فرصة بيع تضيع',
      'qr-menu': 'منيو QR: العميل يمسح الكود ويطلب من موبايله في ثواني',
      'real-estate-platforms': 'منصة عقارات: اعرض الوحدات بالصور والفلاتر واستقبل استفسارات جادة',
      'ai-automation': 'أتمتة الأعمال: المهام المتكررة تخلص لوحدها، وإنت تركز على اللي يكبّر شغلك',
      'systems-integration': 'ربط الأنظمة: برامجك تكلم بعضها والبيانات تتنقل تلقائياً من غير نسخ ولصق',
      'dashboards-reports': 'لوحات البيانات: أرقام شغلك كلها قدامك في شاشة واحدة واضحة',
      'custom-software-development': 'برمجيات مخصصة: نظام متفصّل على طريقة شغلك بالظبط'
    },
    nav: { home: 'الرئيسية: نظرة سريعة على كل اللي بنقدمه', services: 'الخدمات: كل حلولنا بالتفصيل', work: 'أعمالنا: مشاريع حقيقية نفذناها لعملائنا', about: 'من نحن: تعرف علينا وعلى طريقة شغلنا', contact: 'تواصل معانا: ابعتلنا فكرتك ونرجعلك بسرعة', brand: 'Axentro: ارجع للصفحة الرئيسية' },
    cta: 'احجز استشارتك: احكيلنا عن مشروعك ونرجعلك بخطة واضحة',
    quote: 'اطلب عرض سعر: ابعت تفاصيل مشروعك على واتساب ونرجعلك بالتكلفة والمدة',
    wa: 'واتساب: أسرع طريقة توصل لنا بيها، وبنرد في أسرع وقت',
    tel: 'اتصال مباشر: كلّم فريق Axentro دلوقتي',
    mail: 'البريد الإلكتروني: ابعتلنا تفاصيل فكرتك وهنرد عليك',
    instagram: 'انستجرام: أحدث شغلنا وكواليس المشاريع', tiktok: 'تيك توك: فيديوهات قصيرة عن شغلنا ونصايح للبيزنس', facebook: 'فيسبوك: أخبارنا وعروضنا أول بأول',
    vcf: 'احفظ بياناتنا في جهات الاتصال بضغطة واحدة',
    site: 'الموقع الرئيسي: استكشف كل خدماتنا وشغلنا',
    privacy: 'سياسة الخصوصية: اعرف إزاي بنتعامل مع بياناتك',
    optout: 'الإضافة دي بتوقف قياس الزيارات من متصفحك تماماً',
    allsvc: 'كل الخدمات: شوف حلولنا كلها في صفحة واحدة',
    theme: 'بدّل بين الوضع الليلي والنهاري', lang: 'Switch to English: اقرأ الموقع بالإنجليزي',
    copy: 'انسخ رابط الصفحة وشاركه مع أي حد',
    faq: 'دوس على السؤال عشان تظهر الإجابة',
    work: '{t}: مشروع حقيقي نفذناه، تحب نعملك حاجة زيه؟',
    card: '{t}'
  } : {
    svc: {
      'web-development': 'Web development: a fast, professional site that showcases your work and brings in clients',
      'portfolio-websites': 'Portfolio website: present yourself professionally to employers and clients',
      'booking-systems': 'Online booking: clients book themselves anytime, you manage every appointment in one place',
      'clinic-management-software': 'Clinic system: appointments, patient files and invoices on one screen',
      'ecommerce-development': 'Online store: show your products and take orders around the clock',
      'inventory-sales-system': 'Inventory & sales: know your stock and profit in real time',
      'crm-software': 'CRM: every client and follow-up in one place, no lost deals',
      'qr-menu': 'QR menu: guests scan and order from their phone in seconds',
      'real-estate-platforms': 'Real-estate platform: list units with photos and filters, get serious enquiries',
      'ai-automation': 'Business automation: repetitive tasks run themselves so you can focus on growth',
      'systems-integration': 'Systems integration: your tools talk to each other, data moves automatically',
      'dashboards-reports': 'Dashboards: all your business numbers on one clear screen',
      'custom-software-development': 'Custom software: a system built around exactly how you work'
    },
    nav: { home: 'Home: a quick look at everything we offer', services: 'Services: all our solutions in detail', work: 'Our work: real projects built for real clients', about: 'About us: who we are and how we work', contact: 'Contact: send us your idea and we\'ll get back fast', brand: 'Axentro: back to the home page' },
    cta: 'Book a consultation: tell us about your project and get a clear plan',
    quote: 'Request a quote: send your project details on WhatsApp for cost and timeline',
    wa: 'WhatsApp: the fastest way to reach us',
    tel: 'Direct call: talk to the Axentro team now',
    mail: 'Email: send us the details of your idea',
    instagram: 'Instagram: our latest work and behind the scenes', tiktok: 'TikTok: short videos about our work and business tips', facebook: 'Facebook: our news and offers',
    vcf: 'Save our contact details in one tap',
    site: 'Main website: explore all our services and work',
    privacy: 'Privacy policy: how we handle your data',
    optout: 'This add-on stops visit measurement in your browser',
    allsvc: 'All services: every solution on one page',
    theme: 'Switch between dark and light mode', lang: 'اقرأ الموقع بالعربي: switch to Arabic',
    copy: 'Copy this page\'s link and share it',
    faq: 'Click the question to reveal the answer',
    work: '{t}: a real project we built. Want something similar?',
    card: '{t}'
  };
  /* what is this element? -> [text, clip] */
  function describe(el) {
    if (el.closest('#ax-ai-panel,.ax-m-bubble,.ax-ai-fab')) return null;
    if (el.closest('#theme-toggle,.theme-toggle')) return [HV.theme, 'amazed'];
    if (el.closest('#lang-switcher,.lang-switcher')) return [HV.lang, 'hello'];
    if (el.closest('.copy-link')) return [HV.copy, 'idea'];
    var sum = el.closest('summary'); if (sum) return [HV.faq, 'read'];
    var a = el.closest('a[href],button'); var card = el.closest('.card');
    var h = a && a.getAttribute('href') || '', txt = a ? a.textContent.replace(/\s+/g, ' ').trim() : '', cls = a ? a.className || '' : '';
    var svc = (h.match(/\/services\/([a-z-]+)\/?/) || [])[1] || (card && card.querySelector('a[href*="/services/"]') && (card.querySelector('a[href*="/services/"]').getAttribute('href').match(/\/services\/([a-z-]+)/) || [])[1]);
    if (svc && HV.svc[svc]) return [HV.svc[svc], 'present'];
    if (a) {
      if (/btn-wa|floating-wa|wa\.me|whatsapp|واتساب/i.test(cls + h + txt)) return [/عرض سعر|quote/i.test(txt) ? HV.quote : HV.wa, 'thumbs'];
      if (/^tel:/i.test(h)) return [HV.tel, 'phone'];
      if (/^mailto:/i.test(h)) return [HV.mail, 'mail'];
      if (/instagram/i.test(h)) return [HV.instagram, 'highfive'];
      if (/tiktok/i.test(h)) return [HV.tiktok, 'highfive'];
      if (/facebook/i.test(h)) return [HV.facebook, 'highfive'];
      if (/\.vcf$/i.test(h)) return [HV.vcf, 'nod'];
      if (/gaoptout/i.test(h)) return [HV.optout, 'guard'];
      if (/privacy/i.test(h)) return [HV.privacy, 'guard'];
      if (/#contact/i.test(h)) return [/cta-button|btn-primary/.test(cls) ? HV.cta : HV.nav.contact, 'beckon'];
      if (/nav-brand/.test(cls)) return [HV.nav.brand, 'point'];
      if (/btn-ghost/.test(cls) && /\/services\/?$|services\.html/.test(h)) return [HV.allsvc, 'search'];
      if (/link-btn/.test(cls) && /index\.html|^\/(en\/)?$/.test(h)) return [HV.site, 'point'];
      if (/\/work\/?/.test(h)) return [HV.nav.work, 'amazed'];
      if (/about/.test(h)) return [HV.nav.about, 'point'];
      if (/\/services\/?$|services\.html/.test(h)) return [HV.nav.services, 'search'];
      if (/^(\/|\/en\/|index\.html|\/index\.html)(#home)?$/.test(h)) return [HV.nav.home, 'point'];
    }
    if (card) {
      var t = cardTitle(card);
      if (t) return PAGE === 'work' ? [HV.work.replace('{t}', t), 'amazed'] : [HV.card.replace('{t}', t), 'present'];
    }
    return null;
  }
  var hvEl = null, hvT = 0, hvAt = 0, hvLast = '', hvClipAt = 0;
  var tapAt = 0;
  function narrate(e) {
    if (!e.target.closest || chatOpen() || mode === 'boot') return;
    if (away || asleep) {
      if (Date.now() - tapAt > 7000 && describe(e.target)) { tapAt = Date.now(); say(pick(T.tapme), { quick: true, tapme: true, ms: 3600 }); }
      return;
    }
    var d = describe(e.target);
    var key = d && d[0];
    if (!d || key === hvLast) return;
    clearTimeout(hvT);
    hvT = setTimeout(function () {
      hvLast = key; activity();
      say(d[0], { quick: true, ms: 4200 });
      /* a matching gesture now and then, never one on top of another */
      if (mode === 'idle' && Date.now() - hvClipAt > 5000) { hvClipAt = Date.now(); go(d[1]); }
    }, 260);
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
    /* hovering anything meaningful: he tells you what it is */
    if (FINE) {
      document.addEventListener('mouseover', narrate, { passive: true });
      document.addEventListener('focusin', function (e) { if (e.target.matches && e.target.matches('a,button,summary')) narrate(e); });
    }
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
        react('select', { clip: 'read', cool: 120000 });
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
      react(th === 'dark' ? 'dark' : 'light', { clip: 'amazed', cool: 6000 });
    }).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
  }
  var exitDone = false, awayAt = 0, retDone = false, t0 = Date.now();
  function watchExit() {
    if (FINE) document.addEventListener('mouseout', function (e) {
      if (exitDone || e.relatedTarget || e.clientY > 2 || Date.now() - t0 < 8000 || chatOpen()) return;
      exitDone = true;
      if (asleep) return; go('bye');
      setTimeout(function () { say(pick(T.exit), { chips: true, force: !muted }); }, 900);
    });
    document.addEventListener('visibilitychange', function () {
      if (document.hidden) { awayAt = Date.now(); return; }
      if (retDone || !awayAt || Date.now() - awayAt < 15000) return;
      retDone = true; lastAct = Date.now();
      setTimeout(function () {
        if (away) return;
        if (asleep) return;
        else if (Math.random() < .5) go('hello'); else go('beckon');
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
    Promise.all([load('idle'), LITE || RM ? null : load('walkin')]).then(function (r) {
      if (!r[0]) { mode = 'idle'; return; }
      afterLoad(function () { var go2 = function () { setTimeout(enter, RM ? 200 : 400); }; if (window.requestIdleCallback) requestIdleCallback(go2, { timeout: 1500 }); else go2(); });
    });
    var warmed = false, warm = function () { if (warmed || LITE) return; warmed = true; ['knock', 'look', 'present', 'wait', 'idea', 'listen', 'thumbs'].forEach(function (n, i) { setTimeout(function () { load(n); }, i * 500); }); };
    ['scroll', 'pointerdown', 'touchstart', 'mousemove', 'keydown'].forEach(function (ev) { addEventListener(ev, warm, { passive: true, once: true }); });
    afterLoad(function () { setTimeout(warm, 7000); });
    watchSections(); watchActions(); watchExit();

    var lastShy = 0;
    fab.addEventListener('click', function (e) {
      activity();
      if (away) { e.stopImmediatePropagation(); e.preventDefault(); found(); }
      else if (asleep) { e.stopImmediatePropagation(); e.preventDefault(); wake(); }
      else if (Date.now() - foundAt < 1600) { e.stopImmediatePropagation(); e.preventDefault(); }
      else hideBubble();
    }, true);
    fab.addEventListener('mouseenter', function () {
      activity();
      if ((asleep || away) && Date.now() - tapAt > 7000) { tapAt = Date.now(); say(pick(T.tapme), { quick: true, tapme: true, ms: 3600 }); return; }
      if (mode === 'idle' && FINE && !RM && Date.now() - lastShy > 30000) { lastShy = Date.now(); go(Math.random() < .5 ? 'hello' : 'listen'); }
    });
    addEventListener('mousemove', onMove, { passive: true });
    addEventListener('scroll', onScroll, { passive: true });
    ['pointerdown', 'keydown', 'touchstart'].forEach(function (ev) { addEventListener(ev, activity, { passive: true }); });
    addEventListener('resize', function () {
      size();
      if (mode === 'idle') drawIdle();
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

