/* Axentro assistant mascot: sprite engine, behaviours and smart bubbles */
(function () {
  'use strict';
  if (window.__axMascot) return;
  window.__axMascot = true;

  var BASE = '/assets/images/mascot/', FPS = 18;
  var CLIP = { tilt: 1, wave: 1, knock: 1, hide: 1 }, CW = 161, CH = 300, COLS = 8;
  var RM = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var FINE = window.matchMedia('(pointer: fine)').matches;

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
    : /^\/about/.test(path) ? 'about' : /^\/links/.test(path) ? 'links' : /^\/privacy/.test(path) ? 'privacy' : 'other';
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
      lang: ['🌍 هتغير اللغة؟ أنا بتكلم الاتنين 😉']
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
      lang: ['🌍 Switching languages? I speak both 😉']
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

  /* ---------- sound (synthesised, no files) ---------- */
  var Snd = (function () {
    var ac = null, out = null, nb = null, on = true, armed = false;
    try { on = localStorage.getItem('axm-sound') !== 'off'; } catch (e) {}
    function ctx() {
      if (ac) return ac;
      var A = window.AudioContext || window.webkitAudioContext;
      if (!A) return null;
      ac = new A(); out = ac.createDynamicsCompressor(); out.threshold.value = -18;
      var g = ac.createGain(); g.gain.value = .34; out.connect(g); g.connect(ac.destination);
      nb = ac.createBuffer(1, ac.sampleRate, ac.sampleRate);
      var d = nb.getChannelData(0); for (var i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
      return ac;
    }
    function arm() { armed = true; var c = ctx(); if (c && c.state !== 'running') c.resume(); }
    /* every gesture that browsers accept as user activation unlocks / re-wakes the audio */
    ['pointerdown', 'pointerup', 'mousedown', 'click', 'keydown', 'touchend'].forEach(function (ev) { addEventListener(ev, arm, { passive: true, capture: true }); });
    function activated() { return armed || !!(navigator.userActivation && navigator.userActivation.hasBeenActive); }
    /* try right away: browsers allow it on sites the visitor already engages with */
    try { var c0 = ctx(); if (c0) { c0.resume().then(function () { if (c0.state === 'running') armed = true; }).catch(function () {}); c0.onstatechange = function () { if (c0.state !== 'running' && activated() && !document.hidden) c0.resume().catch(function () {}); }; } } catch (e) {}
    document.addEventListener('visibilitychange', function () { if (!document.hidden && ac && activated()) ac.resume().catch(function () {}); });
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
        if (!on || document.hidden || !S[n]) return;
        var c = ctx(); if (!c) return;
        var run = function () { try { S[n](a); } catch (e) {} };
        if (c.state === 'running') return run();
        /* suspended (new page, tab switch...): wake it and still play this sound */
        if (activated()) c.resume().then(function () { if (c.state === 'running') run(); }).catch(function () {});
      },
      on: function () { return on; },
      toggle: function () { on = !on; try { localStorage.setItem('axm-sound', on ? 'on' : 'off'); } catch (e) {} if (on) { arm(); S.chime(); } return on; }
    };
  })();
  function T3(x, y, a) { return 'translate(' + (+x).toFixed(1) + 'px,' + (+y).toFixed(1) + 'px) rotate(' + (+a).toFixed(1) + 'deg)'; }
  var ID = T3(0, 0, 0);

  /* ---------- styles ---------- */
  var CSS = [
    '.ax-ai-fab::before{display:none!important}',
    '.ax-ai-fab{background:transparent!important;border:0!important;box-shadow:none!important}',
    '.ax-m-rig{position:relative;width:100%;height:100%;transform-origin:50% 100%;will-change:transform}',
    '.ax-mascot-cv{display:block;width:100%;height:100%;pointer-events:none;filter:drop-shadow(0 6px 12px rgba(0,0,0,.45));transition:rotate .6s ease,filter .6s ease;transform-origin:50% 100%}',
    '.ax-ai-fab.ax-m-idle .ax-mascot-cv{animation:ax-m-breathe 4.5s ease-in-out infinite}',
    '@keyframes ax-m-breathe{0%,100%{transform:translateY(0) scaleY(1)}50%{transform:translateY(-2px) scaleY(1.012)}}',
    '.ax-ai-fab:hover .ax-mascot-cv{filter:drop-shadow(0 8px 16px rgba(159,255,0,.3))}',
    '.ax-ai-fab.ax-m-sleep .ax-mascot-cv{filter:drop-shadow(0 6px 12px rgba(0,0,0,.45)) brightness(.78) saturate(.8)}',
    '.ax-m-fx{position:absolute;inset:0;pointer-events:none;overflow:visible}',
    /* glass ripple from the knock */
    '.ax-m-ring{position:absolute;width:12px;height:12px;margin:-6px;border-radius:50%;border:2px solid rgba(190,255,120,.9);box-shadow:0 0 12px rgba(159,255,0,.6),inset 0 0 8px rgba(159,255,0,.4);animation:ax-m-ring .75s cubic-bezier(.2,.7,.3,1) forwards}',
    '@keyframes ax-m-ring{to{transform:scale(7);opacity:0;border-width:1px}}',
    '.ax-m-flash{position:absolute;width:26px;height:26px;margin:-13px;border-radius:50%;background:radial-gradient(circle,rgba(255,255,255,.95),rgba(190,255,120,.5) 40%,transparent 70%);animation:ax-m-flash .35s ease-out forwards}',
    '@keyframes ax-m-flash{from{transform:scale(.3)}to{transform:scale(1.6);opacity:0}}',
    /* sparkles */
    '.ax-m-spark{position:absolute;width:7px;height:7px;margin:-3.5px;background:#c8ff6a;clip-path:polygon(50% 0,62% 38%,100% 50%,62% 62%,50% 100%,38% 62%,0 50%,38% 38%);filter:drop-shadow(0 0 4px #9fff00);animation:ax-m-spark .9s ease-out forwards}',
    '@keyframes ax-m-spark{0%{transform:translate(0,0) scale(.4) rotate(0)}60%{opacity:1}100%{transform:translate(var(--dx),var(--dy)) scale(1.1) rotate(160deg);opacity:0}}',
    /* sleep */
    '.ax-m-z{position:absolute;font:800 13px/1 Outfit,Cairo,sans-serif;color:#b9ff4d;text-shadow:0 0 8px rgba(159,255,0,.7);animation:ax-m-z 2.6s ease-out forwards}',
    '@keyframes ax-m-z{0%{transform:translate(0,0) scale(.6);opacity:0}20%{opacity:1}100%{transform:translate(22px,-46px) scale(1.25);opacity:0}}',
    /* surprise mark */
    '.ax-m-bang{position:absolute;left:62%;top:-4px;width:20px;height:20px;border-radius:50%;display:grid;place-items:center;font:900 14px/1 Outfit,sans-serif;color:#0b0f05;background:#9fff00;box-shadow:0 0 14px rgba(159,255,0,.7);animation:ax-m-bang 1.1s ease forwards}',
    '@keyframes ax-m-bang{0%{transform:scale(0) rotate(-30deg)}25%{transform:scale(1.25) rotate(8deg)}40%{transform:scale(1) rotate(0)}80%{opacity:1}100%{transform:translateY(-10px);opacity:0}}',
    /* emotes */
    '.ax-m-emo{position:absolute;pointer-events:none;font:800 19px/1 Outfit,system-ui,sans-serif;color:#b9ff4d;text-shadow:0 0 10px rgba(159,255,0,.7);animation:ax-m-emo 1.7s cubic-bezier(.2,.8,.3,1) forwards}',
    '.ax-m-emo svg{display:block;width:20px;height:20px}',
    '@keyframes ax-m-emo{0%{transform:translate(0,0) scale(.2);opacity:0}15%{transform:translate(calc(var(--dx,0px)*.2),-8px) scale(1.2);opacity:1}100%{transform:translate(var(--dx,0px),-56px) scale(.95) rotate(var(--r,0deg));opacity:0}}',
    '.ax-m-emo.bulb{animation:ax-m-bulb 1.8s ease forwards}',
    '@keyframes ax-m-bulb{0%{transform:scale(0) translateY(10px)}20%{transform:scale(1.3) translateY(-10px)}35%{transform:scale(1) translateY(-8px)}80%{opacity:1;transform:translateY(-10px)}100%{opacity:0;transform:translateY(-22px)}}',
    '.ax-m-orb{position:absolute;width:56px;height:20px;margin:-10px -28px;pointer-events:none;animation:ax-m-fade 1.9s ease forwards}',
    '.ax-m-orb i{position:absolute;left:50%;top:50%;font:800 12px/1 system-ui;font-style:normal;color:#ffe066;text-shadow:0 0 6px #ffb347;animation:ax-m-orbit 0.75s linear infinite}',
    '.ax-m-orb i:nth-child(2){animation-delay:-.25s}.ax-m-orb i:nth-child(3){animation-delay:-.5s}',
    '@keyframes ax-m-orbit{0%{transform:translate(-50%,-50%) rotate(0) translateX(24px) rotate(0) scaleY(2.6)}100%{transform:translate(-50%,-50%) rotate(360deg) translateX(24px) rotate(-360deg) scaleY(2.6)}}',
    '@keyframes ax-m-fade{0%,80%{opacity:1}100%{opacity:0}}',
    /* whisper bubble */
    '.ax-m-say{position:absolute;white-space:nowrap;padding:5px 10px 6px;border-radius:12px 12px 12px 3px;font:700 13px/1.2 Cairo,Outfit,sans-serif;color:#0b0f05;background:#e9ffc9;box-shadow:0 6px 16px rgba(0,0,0,.35),0 0 12px rgba(159,255,0,.35);animation:ax-m-say 1.9s ease forwards;transform-origin:0 100%}',
    '.ax-m-say::after{content:"";position:absolute;left:6px;top:100%;border:5px solid transparent;border-top-color:#e9ffc9;border-left-color:#e9ffc9}',
    '@keyframes ax-m-say{0%{transform:scale(.3);opacity:0}12%{transform:scale(1.08);opacity:1}22%{transform:scale(1)}80%{opacity:1}100%{opacity:0;transform:translateY(-8px)}}',
    /* boot thrusters */
    '.ax-m-jet{position:absolute;width:13px;height:40px;margin-left:-6.5px;border-radius:50% 50% 50% 50%/22% 22% 78% 78%;transform-origin:50% 0;background:radial-gradient(ellipse 40% 30% at 50% 18%,#fff,rgba(255,255,255,0) 70%),linear-gradient(180deg,#eaffd0 0%,#ffe066 22%,#ff9a1f 52%,rgba(255,80,20,.5) 78%,transparent);filter:drop-shadow(0 0 6px #ffb347) drop-shadow(0 0 12px rgba(255,140,40,.6));animation:ax-m-jet .07s linear infinite alternate;opacity:0;transition:opacity .15s}',
    '.ax-m-jet.on{opacity:1}',
    '@keyframes ax-m-jet{from{transform:scaleY(.82) scaleX(1.05)}to{transform:scaleY(1.18) scaleX(.92)}}',
    '.ax-m-puff{position:fixed;z-index:9997;width:16px;height:16px;margin:-8px;border-radius:50%;pointer-events:none;background:radial-gradient(circle,rgba(210,210,215,.55),rgba(160,160,170,0) 70%);animation:ax-m-puff .9s ease-out forwards}',
    '@keyframes ax-m-puff{to{transform:translate(var(--dx),var(--dy)) scale(3.2);opacity:0}}',
    '.ax-m-snd{position:absolute;top:6px;inset-inline-end:30px;width:22px;height:22px;border:0;border-radius:50%;cursor:pointer;display:grid;place-items:center;color:rgba(244,244,245,.6);background:transparent;transition:background .2s,color .2s}',
    '.ax-m-snd:hover{background:rgba(255,255,255,.1);color:#fff}.ax-m-snd svg{width:14px;height:14px}',
    '.ax-m-snd:focus-visible{outline:2px solid #fff;outline-offset:2px}',
    '[data-theme="light"] .ax-m-snd{color:rgba(21,21,26,.5)}',
    '.ax-m-head{padding-inline-end:44px!important}',
    /* screen edge he hides behind */
    '.ax-m-edge{position:fixed;left:0;width:9px;height:250px;z-index:9999;pointer-events:none;border-radius:0 8px 8px 0;background:linear-gradient(180deg,transparent,rgba(16,22,10,.92) 14%,rgba(16,22,10,.92) 86%,transparent);box-shadow:inset -2px 0 0 rgba(159,255,0,.85),3px 0 14px rgba(159,255,0,.35);opacity:0;transform:translateX(-100%);transition:opacity .35s ease,transform .45s cubic-bezier(.2,.9,.3,1.1),bottom .5s ease}',
    '.ax-m-edge::after{content:"";position:absolute;right:-1px;top:18%;height:18%;width:2px;background:#eaffc7;filter:blur(1px);animation:ax-m-scan 2.8s ease-in-out infinite}',
    '@keyframes ax-m-scan{0%,100%{top:14%}50%{top:68%}}',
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
    '@media (max-width:768px){.ax-m-bubble{font-size:13px;max-width:min(236px,calc(100vw - 24px));padding:10px 12px 11px}.ax-m-edge{width:7px;height:200px}}',
    '@media (prefers-reduced-motion:reduce){.ax-m-bubble{animation:none}.ax-m-av::after,.ax-m-edge::after{animation:none}}'
  ].join('');

  /* ---------- state ---------- */
  var fab, rig, cv, cx, fx, edge, bub, txtEl, chipsEl, barEl;
  var still = null, img = {}, wait = {};
  var mode = 'boot';           // boot | idle | playing | sleep | hidden
  var raf = 0, timers = {}, lastAct = Date.now(), lastMsg = 0, msgCount = 0, curT = ID;
  var peekTimer = 0, peekPose = 0, peekShown = false, typing = 0;
  var MUTE_KEY = 'axm-mute', muted = false;
  try { muted = Date.now() - (+sessionStorage.getItem(MUTE_KEY) || 0) < 180000; } catch (e) {}

  function later(k, fn, ms) { clearTimeout(timers[k]); timers[k] = setTimeout(fn, ms); }
  function load(n) {
    if (img[n]) return Promise.resolve(img[n]);
    if (wait[n]) return wait[n];
    return (wait[n] = new Promise(function (ok) {
      var im = new Image(); im.decoding = 'async';
      im.onload = function () { img[n] = im; ok(im); };
      im.onerror = function () { ok(null); };
      im.src = BASE + n + '.webp';
    }));
  }
  function size() {
    var r = rig.getBoundingClientRect(), d = Math.min(window.devicePixelRatio || 1, 2);
    cv.width = Math.max(1, Math.round(fab.offsetWidth * d));
    cv.height = Math.max(1, Math.round(fab.offsetHeight * d));
    return r;
  }
  function blit(im, sx, sy, sw, sh) {
    var W = cv.width, H = cv.height, k = Math.min(W / sw, H / sh), w = sw * k, h = sh * k;
    cx.clearRect(0, 0, W, H);
    cx.drawImage(im, sx, sy, sw, sh, (W - w) / 2, H - h, w, h);
  }
  function frame(n, f) {
    var im = img[n];
    if (!im) return drawStill();
    blit(im, f % COLS * CW, Math.floor(f / COLS) * CH, CW, CH);
  }
  function drawStill() { if (still) blit(still, 0, 0, still.naturalWidth, still.naturalHeight); }
  /* cell -> rig pixel coordinates (for effects anchored on the body) */
  function at(u, v) {
    var W = fab.offsetWidth, H = fab.offsetHeight, k = Math.min(W / CW, H / CH), w = CW * k;
    return [(W - w) / 2 + u * w, H - CH * k + v * CH * k];
  }

  function stop() { if (raf) cancelAnimationFrame(raf); raf = 0; }
  /* play frames a..b (b < a plays backwards); opts: fps, hook(f), done */
  function play(n, a, b, o) {
    o = o || {};
    stop();
    return load(n).then(function (im) {
      if (!im || RM) { if (o.done) o.done(); return; }
      mode = 'playing'; fab.classList.remove('ax-m-idle');
      var dir = b >= a ? 1 : -1, f = a, t0 = 0, step = 1000 / (o.fps || FPS);
      frame(n, f); if (o.hook) o.hook(f);
      function tick(t) {
        if (!t0) t0 = t;
        if (t - t0 >= step) {
          t0 += step * Math.max(1, Math.floor((t - t0) / step));
          if (f === b) { raf = 0; if (o.done) o.done(); return; }
          f += dir; frame(n, f); if (o.hook) o.hook(f);
        }
        raf = requestAnimationFrame(tick);
      }
      raf = requestAnimationFrame(tick);
    });
  }
  function idle() {
    mode = 'idle';
    fab.classList.add('ax-m-idle'); fab.classList.remove('ax-m-sleep');
    drawStill(); schedule();
  }

  /* rig movement with the Web Animations API */
  function move(to, ms, ease, frames) {
    return new Promise(function (ok) {
      if (RM || !rig.animate) { rig.style.transform = to; curT = to; return ok(); }
      var kf = frames || [{ transform: curT === 'none' ? ID : curT }, { transform: to }];
      var a = rig.animate(kf, { duration: ms, easing: ease || 'ease', fill: 'forwards' });
      a.onfinish = function () { rig.style.transform = to; curT = to; a.cancel(); ok(); };
    });
  }

  /* ---------- effects ---------- */
  function fxEl(cls, x, y, life, style) {
    var e = document.createElement('span'); e.className = cls;
    e.style.left = x + 'px'; e.style.top = y + 'px';
    if (style) for (var k in style) e.style.setProperty(k, style[k]);
    fx.appendChild(e); setTimeout(function () { e.remove(); }, life);
    return e;
  }
  function ripple(u, v) {
    var p = at(u, v);
    fxEl('ax-m-flash', p[0], p[1], 400);
    fxEl('ax-m-ring', p[0], p[1], 800);
    setTimeout(function () { fxEl('ax-m-ring', p[0], p[1], 800); }, 140);
  }
  function sparkles(n, u, v) {
    var p = at(u, v);
    for (var i = 0; i < n; i++) {
      var a = Math.random() * Math.PI * 2, r = 30 + Math.random() * 40;
      fxEl('ax-m-spark', p[0], p[1], 950, { '--dx': Math.cos(a) * r + 'px', '--dy': Math.sin(a) * r - 18 + 'px', 'animation-delay': (Math.random() * 120 | 0) + 'ms' });
    }
  }
  function zzz() {
    if (mode !== 'sleep') return;
    var p = at(.62, .1), e = fxEl('ax-m-z', p[0], p[1], 2700);
    e.textContent = 'z'; e.style.fontSize = (11 + Math.random() * 6) + 'px';
    later('z', zzz, 900);
  }

  /* ---------- bubble ---------- */
  function placeBubble() {
    var r = fab.getBoundingClientRect(), H = window.innerHeight;
    var left = Math.max(10, r.left + 2), bottom = H - r.top - 4;
    if (mode === 'hidden') {
      left = 26;
      bottom = peekPose === 1 ? H - r.top - r.height * .32 : H - r.top - r.height * .12;
    }
    bub.style.left = left + 'px'; bub.style.right = 'auto';
    bub.style.bottom = Math.min(H - 60, Math.max(8, bottom)) + 'px';
  }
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
  function go(href) { setTimeout(function () { location.href = href; }, 120); }
  /* chips: true/'page' -> two page questions + chat; or an array of [label, fn, alt] */
  function buildChips(c) {
    if (Array.isArray(c)) c.forEach(function (x) { chip(x[0], x[1], x[2]); });
    else if (PAGE === 'notfound') {
      chip(T.home, function () { go(homeHref); });
      chip(T.services, function () { go(servicesHref); }, true);
      chip(pick(T.qs.notfound), function (q) { sendChat(q); }, true);
    } else {
      var qs = T.qs[PAGE] || T.qs.other, a = pick(qs), b = pick(qs);
      if (b === a) b = '';
      chip(a, function (q) { sendChat(q); });
      if (b) chip(b, function (q) { sendChat(q); });
      chip(T.chat, function () { openChat(); }, true);
    }
    if (LANG_SWITCH && !langShown) { langShown = true; chip(LANG_SWITCH.label, function () { go(LANG_SWITCH.href); }, true); }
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
    if (!o.force && (muted || msgCount >= 7 || Date.now() - lastMsg < 16000)) return false;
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

  /* ---------- behaviours ---------- */
  function blink() { play('knock', 0, 7, { fps: 28, done: idle }); }
  function curious() { play('tilt', 6, 34, { done: idle }); }
  function knock(msg) {
    play('knock', 8, 47, {
      hook: function (f) { if (f === 20 || f === 26) { ripple(.27, .34); Snd.play('glass'); } },
      done: idle
    });
    if (msg) setTimeout(function () { say(pick(T.knock), { chips: true, force: msg === 'attn' && !muted }); }, 900);
  }
  function wave(msg, o) { play('wave', 0, 47, { done: idle }); setTimeout(function () { Snd.play('chatter'); }, 350); if (msg) setTimeout(function () { say(msg, o); }, 400); }
  function jump(msg, o) {
    if (RM) { if (msg) say(msg, o); return; }
    play('hide', 29, 47, { fps: 20, done: idle }); Snd.play('boing'); setTimeout(function () { Snd.play('thud'); }, 700);
    move('none', 900, 'ease-out', [
      { transform: 'translateY(0) scale(1,1)' }, { transform: 'translateY(0) scale(1.06,.92)', offset: .12 },
      { transform: 'translateY(-34px) scale(.96,1.05)', offset: .42 }, { transform: 'translateY(0) scale(1.07,.93)', offset: .78 },
      { transform: 'translateY(0) scale(1,1)' }]);
    setTimeout(function () { sparkles(10, .5, .25); Snd.play('sparkle'); }, 380);
    if (msg) setTimeout(function () { say(msg, o); }, 500);
  }
  function startle() {
    if (mode !== 'idle' || RM) return;
    fxEl('ax-m-bang', 0, 0, 1150).textContent = '!'; Snd.play('startle');
    move('none', 520, 'ease-out', [
      { transform: 'none' }, { transform: 'translateY(-10px) rotate(-4deg)', offset: .25 },
      { transform: 'translateY(0) rotate(3deg)', offset: .55 }, { transform: 'none' }]);
    play('tilt', 8, 20, { fps: 24, done: idle });
  }
  var HEART = '<svg viewBox="0 0 24 24"><path fill="#ff4f8b" d="M12 21s-7.5-4.6-9.6-9.2C.9 8.4 3 4.5 6.7 4.5c2.1 0 3.5 1.2 4.3 2.4.8-1.2 2.2-2.4 4.3-2.4 3.7 0 5.8 3.9 4.3 7.3C19.5 16.4 12 21 12 21z"/></svg>';
  var BULB = '<svg viewBox="0 0 24 24" style="width:26px;height:26px;filter:drop-shadow(0 0 8px #ffe066)"><path fill="#ffe066" d="M12 2a7 7 0 0 0-4 12.7V17h8v-2.3A7 7 0 0 0 12 2z"/><rect x="9" y="18" width="6" height="2.2" rx="1" fill="#cfd3d6"/><rect x="10" y="20.6" width="4" height="1.6" rx=".8" fill="#9aa0a6"/></svg>';
  function emote(kind) {
    if (RM) return;
    /* emotes rise beside the head, clear of the bubble above it */
    var p = at(.9, .14), i;
    if (kind === 'love') { Snd.play('love'); for (i = 0; i < 4; i++) (function (i) { setTimeout(function () { var e = fxEl('ax-m-emo', p[0] - 8 + (Math.random() - .5) * 20, p[1], 1800, { '--dx': ((Math.random() - .5) * 50) + 'px', '--r': ((Math.random() - .5) * 40) + 'deg' }); e.innerHTML = HEART; }, i * 170); })(i); }
    else if (kind === 'think') { Snd.play('hmm'); ['?', '?', '?'].forEach(function (c, i) { setTimeout(function () { var e = fxEl('ax-m-emo', p[0] + 6 + i * 8, p[1] + 4, 1800, { '--dx': (10 + i * 10) + 'px', '--r': (i * 12) + 'deg' }); e.textContent = c; e.style.fontSize = (15 + i * 4) + 'px'; }, i * 260); }); }
    else if (kind === 'idea') { Snd.play('ding'); var e = fxEl('ax-m-emo bulb', p[0] - 6, p[1] - 18, 1900); e.innerHTML = BULB; setTimeout(function () { sparkles(6, .95, .08); }, 260); }
    else if (kind === 'notes') { ['♪', '♫', '♪', '♬'].forEach(function (c, i) { setTimeout(function () { var e = fxEl('ax-m-emo', p[0] + (i % 2 ? 14 : -18), p[1] + 10, 1800, { '--dx': ((i % 2 ? 1 : -1) * (14 + i * 6)) + 'px', '--r': ((i % 2 ? 1 : -1) * 20) + 'deg' }); e.textContent = c; }, i * 300); }); }
    else if (kind === 'wow') { Snd.play('wow'); ['!', '!'].forEach(function (c, i) { setTimeout(function () { var e = fxEl('ax-m-emo', p[0] - 10 + i * 18, p[1], 1500, { '--dx': ((i ? 1 : -1) * 16) + 'px' }); e.textContent = c; e.style.fontSize = '22px'; }, i * 120); }); }
    else if (kind === 'shh') { Snd.play('shh'); var sh = fxEl('ax-m-emo', p[0] - 6, p[1], 1900, { '--dx': '6px' }); sh.textContent = '🤫'; sh.style.fontSize = '22px'; }
    else if (kind === 'dizzy') { Snd.play('dizzy'); var hp = at(.5, .1), o = fxEl('ax-m-orb', hp[0], hp[1], 1950); o.innerHTML = '<i>★</i><i>✦</i><i>★</i>'; }
  }
  /* showy moves */
  function turn() {
    if (RM) return;
    Snd.play('whoosh');
    move('none', 900, 'ease-in-out', [
      { transform: 'translateY(0) scale(1,1)' }, { transform: 'translateY(-6px) scale(.06,1)', offset: .25 },
      { transform: 'translateY(-8px) scale(-1,1)', offset: .5 }, { transform: 'translateY(-6px) scale(.06,1)', offset: .75 },
      { transform: 'translateY(0) scale(1,1)' }]).then(function () { if (mode === 'idle') schedule(); });
  }
  function wink() { play('tilt', 10, 16, { fps: 20, done: function () { play('tilt', 16, 10, { fps: 20, done: idle }); } }); }
  function dance() {
    if (RM) return;
    play('wave', 8, 34, { fps: 18, done: idle }); emote('notes'); Snd.play('melody');
    var k = [{ transform: 'none' }];
    for (var i = 1; i <= 6; i++) k.push({ transform: 'translateX(' + (i % 2 ? -7 : 7) + 'px) translateY(' + (i % 2 ? -5 : 0) + 'px) rotate(' + (i % 2 ? -7 : 7) + 'deg)', offset: i / 7 });
    k.push({ transform: 'none' });
    move('none', 1500, 'ease-in-out', k);
  }
  function hop() {
    if (RM || !img.hide) return;
    mode = 'playing'; fab.classList.remove('ax-m-idle');
    frame('hide', 31); jets(true); Snd.play('jet', .95);
    var t1 = Date.now(), sm = setInterval(function () { puff(1, 18); if (Date.now() - t1 > 800) clearInterval(sm); }, 80);
    move('none', 1250, 'ease-in-out', [
      { transform: 'none' }, { transform: 'translateY(-46px) rotate(-3deg)', offset: .35 },
      { transform: 'translateY(-40px) rotate(3deg)', offset: .65 }, { transform: 'none' }]).then(function () {
      jets(false); Snd.play('thud'); play('hide', 33, 47, { fps: 22, done: idle });
    });
  }
  function showoff() {
    if (RM || !img.hide) return jump();
    if (Math.random() < .5) { mode = 'playing'; stop(); fab.classList.remove('ax-m-idle'); flip(ID).then(function () { sparkles(10, .5, .25); idle(); }); }
    else hop();
  }
  function sleep() {
    if (mode !== 'idle' || chatOpen()) return;
    load('knock').then(function (im) {
      if (!im || mode !== 'idle') return;
      Snd.play('down');
      play('knock', 47, 38, { fps: 22, done: function () {
        mode = 'sleep'; fab.classList.remove('ax-m-idle'); fab.classList.add('ax-m-sleep'); zzz();
        later('hide', sneakHide, 7000);
      } });
    });
  }
  function wake(silent) {
    clearTimeout(timers.hide); clearTimeout(timers.z);
    fab.classList.remove('ax-m-sleep');
    Snd.play('up');
    play('knock', 38, 47, { fps: 20, done: function () { idle(); if (!silent) say(pick(T.wake), { chips: true, force: !muted }); } });
  }

  /* hide behind the left screen edge, then peek from it */
  function poseOff() { var r = fab.getBoundingClientRect(); return T3(-(r.width + r.left + 14), 0, 0); }
  function posePeek(p) {
    var r = fab.getBoundingClientRect(), W = r.width, H = r.height, o = r.left + W / 2;
    if (p === 1) { /* sideways from mid height: only helmet and shoulder come out */
      var a = 68 * Math.PI / 180, tip = Math.sin(a) * H * .96;
      return T3(-o - tip + H * .34, -H * .34, 68);
    }
    /* leaning out from behind the edge at the bottom */
    return T3(-o - H * .05, 0, 15);
  }
  function setEdge(on) {
    var r = fab.getBoundingClientRect();
    edge.style.bottom = Math.max(0, window.innerHeight - r.bottom - 20) + 'px';
    edge.classList.toggle('on', on);
  }
  function goHide() {
    if (mode === 'hidden' || mode === 'playing' || chatOpen()) return;
    clearTimeout(timers.z); clearTimeout(timers.idle); hideBubble();
    fab.classList.remove('ax-m-sleep', 'ax-m-idle');
    mode = 'playing'; hiding = true; sneakTok++; cv.style.rotate = '0deg';
    setEdge(true);
    drawStill();
    move(poseOff(), 900, 'cubic-bezier(.5,0,.75,0)', [
      { transform: curT === 'none' ? ID : curT },
      { transform: T3(-14, -6, 0), offset: .3 },
      { transform: poseOff() }
    ]).then(function () { mode = 'hidden'; peekShown = false; later('peek', peek, 1400); });
    setTimeout(function () { Snd.play('whoosh'); }, 250);
  }
  /* real walk cycle from the still pose: legs lift in turn, body bobs and sways */
  var LEG = { top: .62, l: .28, m: .5, r: .72 };
  function drawWalk(ph) {
    var im = still; if (!im) return;
    var sw = im.naturalWidth, sh = im.naturalHeight, W = cv.width, H = cv.height;
    var k = Math.min(W / sw, H / sh), w = sw * k, h = sh * k, x0 = (W - w) / 2, y0 = H - h;
    var s1 = Math.sin(ph), lift = h * .045, dl = Math.max(0, s1) * lift, dr = Math.max(0, -s1) * lift;
    var stride = w * .018 * Math.cos(ph), bob = (dl + dr) * .45, sway = s1 * .022;
    var ly = sh * LEG.top, lx = sw * LEG.l, mx = sw * LEG.m, rx = sw * LEG.r, lh = sh - ly;
    cx.clearRect(0, 0, W, H);
    cx.save();
    cx.translate(W / 2, H); cx.rotate(sway); cx.translate(-W / 2, -H);
    /* legs first (their tops tuck under the hips) */
    cx.drawImage(im, lx, ly, mx - lx, lh, x0 + lx * k + stride, y0 + ly * k - dl, (mx - lx) * k, lh * k);
    cx.drawImage(im, mx, ly, rx - mx, lh, x0 + mx * k - stride, y0 + ly * k - dr, (rx - mx) * k, lh * k);
    /* body: everything except the leg block */
    cx.beginPath(); cx.rect(0, 0, W, H); cx.rect(x0 + lx * k, y0 + ly * k, (rx - lx) * k, lh * k + 2);
    cx.clip('evenodd');
    cx.drawImage(im, 0, 0, sw, sh, x0, y0 - bob, w, h);
    cx.restore();
  }
  var walkRaf = 0, sneakTok = 0, hiding = false;
  function stopWalk() { if (walkRaf) cancelAnimationFrame(walkRaf); walkRaf = 0; }
  function curX() { var m = /translate\(([-\d.]+)px/.exec(curT); return m ? +m[1] : 0; }
  /* walk horizontally to x (px) in ms with sps steps per second, leaning by lean deg */
  function walkTo(x, ms, sps, lean, tok, stepSound) {
    return new Promise(function (ok) {
      stopWalk(); stop();
      var x0 = curX(), t0 = 0, lastStep = 0;
      function f(t) {
        if (tok !== sneakTok) return;
        if (!t0) t0 = t;
        var p = Math.min(1, (t - t0) / ms), ph = (t - t0) / 1000 * sps * Math.PI;
        var xx = x0 + (x - x0) * p;
        rig.style.transform = curT = T3(xx, -Math.abs(Math.sin(ph)) * 2, lean);
        drawWalk(ph);
        var st = Math.floor(ph / Math.PI);
        if (st !== lastStep) { lastStep = st; if (stepSound) Snd.play(stepSound); }
        if (p < 1) walkRaf = requestAnimationFrame(f); else { walkRaf = 0; drawStill(); ok(); }
      }
      walkRaf = requestAnimationFrame(f);
    });
  }
  function whisper(text) {
    var p = at(.78, .02), e = fxEl('ax-m-say', p[0], p[1] - 14, 1950);
    e.textContent = text; Snd.play('hush');
  }
  function playP(n, a, b, fps, tok) { return new Promise(function (ok) { if (tok !== sneakTok) return; play(n, a, b, { fps: fps, done: ok }); }); }
  function waitP(ms, tok) { return new Promise(function (ok) { setTimeout(function () { if (tok === sneakTok) ok(); }, ms); }); }
  /* after the nap: wakes up groggy, makes sure nobody is watching, whispers "hoooosh" and walks off behind the edge */
  function sneakHide() {
    if (mode !== 'sleep' || chatOpen()) return;
    clearTimeout(timers.z); clearTimeout(timers.idle);
    fab.classList.remove('ax-m-sleep', 'ax-m-idle'); cv.style.rotate = '0deg';
    if (RM || !img.tilt) { mode = 'idle'; return goHide(); }
    mode = 'playing'; hiding = true;
    var tok = ++sneakTok, W = fab.offsetWidth;
    Snd.play('up');
    playP('knock', 38, 47, 10, tok)
      .then(function () { return playP('tilt', 8, 22, 12, tok); })
      .then(function () { return playP('tilt', 22, 8, 12, tok); })
      .then(function () { whisper(T.hush); setEdge(true); return waitP(900, tok); })
      .then(function () { return walkTo(-W * .45, 2300, 2.4, -2, tok, 'tiptoe'); })
      .then(function () { return playP('tilt', 8, 20, 14, tok); })
      .then(function () { return playP('tilt', 20, 8, 14, tok); })
      .then(function () { return walkTo(curXOff(), 2000, 2.6, -3, tok, 'tiptoe'); })
      .then(function () { rig.style.transform = curT = poseOff(); mode = 'hidden'; peekShown = false; edgeZzz(); later('peek', peek, 6000); });
  }
  function curXOff() { var r = fab.getBoundingClientRect(); return -(r.width + r.left + 14); }
  function edgeZzz() {
    clearTimeout(timers.ez);
    if (mode !== 'hidden' || RM) return;
    if (curT === poseOff()) {
      var r = fab.getBoundingClientRect(), e = document.createElement('span');
      e.className = 'ax-m-z'; e.textContent = 'z'; e.style.position = 'fixed'; e.style.zIndex = '9999';
      e.style.left = '10px'; e.style.top = (r.top + r.height * .25) + 'px'; e.style.fontSize = (12 + Math.random() * 7) + 'px';
      document.body.appendChild(e); setTimeout(function () { e.remove(); }, 2700);
    }
    timers.ez = setTimeout(edgeZzz, 1100);
  }
  function peek() {
    if (mode !== 'hidden') return;
    peekPose = RM || !peekShown ? 0 : 1 - peekPose;
    var to = posePeek(peekPose);
    Snd.play('pop');
    move(to, 650, 'cubic-bezier(.2,.9,.3,1.25)').then(function () {
      if (mode !== 'hidden') return;
      play('tilt', 8, 30, { done: function () { if (mode === 'hidden') { mode = 'hidden'; } } }).then(function () { mode = 'hidden'; });
      if (!peekShown) { peekShown = true; setTimeout(function () { if (mode === 'hidden') say(pick(T.peek), { force: true, ms: 4200 }); }, 500); }
      later('peek', function () {
        if (mode !== 'hidden') return;
        hideBubble();
        Snd.play('swish');
        move(poseOff(), 420, 'cubic-bezier(.6,0,.8,.3)').then(function () { later('peek', peek, 4500 + Math.random() * 4500); });
      }, 3400);
    });
  }
  /* stunts when he is found: backflip or boot-thruster flight */
  function flip(start) {
    var W = fab.offsetWidth, H = fab.offsetHeight;
    Snd.play('whoosh');
    frame('hide', 9);
    setTimeout(function () { frame('hide', 11); }, 140);
    setTimeout(function () { frame('hide', 10); Snd.play('swish'); }, 420);
    setTimeout(function () { play('hide', 29, 47, { fps: 22 }); }, 800);
    setTimeout(function () { Snd.play('thud'); sparkles(10, .5, .9); }, 1080);
    return move(ID, 1150, 'cubic-bezier(.3,.55,.35,1)', [
      { transform: start },
      { transform: T3(W * .45, -H * .25, -40), offset: .18 },
      { transform: T3(W * .38, -H * .95, -200), offset: .48 },
      { transform: T3(W * .12, -H * .4, -320), offset: .76 },
      { transform: T3(0, 0, -360) }
    ]).then(function () {
      return move(ID, 260, 'ease-out', [{ transform: 'scale(1.08,.9)' }, { transform: 'scale(.97,1.03)', offset: .6 }, { transform: ID }]);
    });
  }
  function jets(on) {
    var js = fx.querySelectorAll('.ax-m-jet');
    if (!js.length) {
      [[.42, .955], [.58, .955]].forEach(function (uv) { var p = at(uv[0], uv[1]), j = document.createElement('span'); j.className = 'ax-m-jet'; j.style.left = p[0] + 'px'; j.style.top = p[1] + 'px'; fx.appendChild(j); });
      js = fx.querySelectorAll('.ax-m-jet');
    }
    for (var i = 0; i < js.length; i++) js[i].classList.toggle('on', on);
  }
  function puff(n, spread) {
    var js = fx.querySelectorAll('.ax-m-jet.on');
    for (var i = 0; i < js.length; i++) {
      var r = js[i].getBoundingClientRect();
      for (var k = 0; k < (n || 1); k++) {
        var e = document.createElement('span'); e.className = 'ax-m-puff';
        e.style.left = (r.left + r.width / 2) + 'px'; e.style.top = r.bottom + 'px';
        e.style.setProperty('--dx', ((Math.random() - .5) * (spread || 30)) + 'px');
        e.style.setProperty('--dy', (10 + Math.random() * 22) + 'px');
        document.body.appendChild(e); (function (el) { setTimeout(function () { el.remove(); }, 950); })(e);
      }
    }
  }
  function fly(start) {
    var W = fab.offsetWidth, H = fab.offsetHeight, dur = 1900, t0 = Date.now();
    frame('hide', 31); jets(true); Snd.play('jet', dur / 1000 - .2);
    var smoke = setInterval(function () { puff(1, 26); if (Date.now() - t0 > dur - 350) clearInterval(smoke); }, 70);
    setTimeout(function () { frame('hide', 32); }, 600);
    setTimeout(function () { jets(false); play('hide', 33, 47, { fps: 20 }); }, dur - 260);
    setTimeout(function () { Snd.play('thud'); var p = fab.getBoundingClientRect(); for (var i = 0; i < 6; i++) { var e = document.createElement('span'); e.className = 'ax-m-puff'; e.style.left = (p.left + p.width * (.3 + Math.random() * .4)) + 'px'; e.style.top = (p.bottom - 4) + 'px'; e.style.setProperty('--dx', ((Math.random() - .5) * 60) + 'px'); e.style.setProperty('--dy', (-4 - Math.random() * 8) + 'px'); document.body.appendChild(e); (function (el) { setTimeout(function () { el.remove(); }, 950); })(e); } }, dur - 40);
    return move(ID, dur, 'cubic-bezier(.45,.05,.4,1)', [
      { transform: start },
      { transform: T3(W * .1, -H * .12, 0), offset: .14 },
      { transform: T3(W * .7, -H * 1.15, -10), offset: .45 },
      { transform: T3(W * .35, -H * .85, 8), offset: .68 },
      { transform: T3(W * .05, -H * .22, -3), offset: .88 },
      { transform: ID }
    ]).then(function () {
      return move(ID, 280, 'ease-out', [{ transform: 'scale(1.1,.88)' }, { transform: 'scale(.97,1.03)', offset: .6 }, { transform: ID }]);
    });
  }
  var stuntN = Math.random() < .5 ? 0 : 1;
  function liveT() {
    var m = getComputedStyle(rig).transform, v = m && /matrix\(([^)]+)\)/.exec(m);
    if (!v) return curT === 'none' ? ID : curT;
    var a = v[1].split(',').map(parseFloat);
    return T3(a[4], a[5], Math.atan2(a[1], a[0]) * 180 / Math.PI);
  }
  var foundAt = 0;
  function found() {
    clearTimeout(timers.peek); clearTimeout(timers.ez); clearTimeout(timers.hide); clearTimeout(timers.z);
    sneakTok++; stopWalk(); stop(); hideBubble();
    var start = liveT();
    if (rig.getAnimations) rig.getAnimations().forEach(function (an) { an.cancel(); });
    rig.style.transform = curT = start;
    fab.classList.remove('ax-m-sleep');
    hiding = false; mode = 'playing'; foundAt = Date.now();
    var done = function () {
      setEdge(false); idle();
      Snd.play('chatter');
      setTimeout(function () { say(pick(T.found), { chips: true, force: true }); }, 250);
    };
    if (RM || !img.hide) { move(ID, 1, 'linear').then(done); return; }
    stuntN = 1 - stuntN;
    (stuntN ? fly(start) : flip(start)).then(done);
  }

  /* entrance */
  function enter() {
    var first = true;
    try { first = !sessionStorage.getItem('axm-in'); sessionStorage.setItem('axm-in', '1'); } catch (e) {}
    var visits = 1;
    try { visits = (+localStorage.getItem('axm-v') || 0) + 1; if (first) localStorage.setItem('axm-v', visits); } catch (e) {}
    var h = new Date().getHours();
    var hello = visits > 1 ? pick(T.back) : pick(h >= 5 && h < 12 ? T.morning : h >= 12 && h < 17 ? T.noon : T.evening);
    var greet = (first && PAGE !== 'notfound' ? hello + '\n' : '') + pick(T.hi[PAGE] || T.hi.other);
    var opts = { chips: true, force: true, ms: 11000 };
    var after = function () {
      if (PAGE === 'notfound') { idle(); emote('think'); play('tilt', 6, 34, { done: idle }); setTimeout(function () { say(greet, opts); }, 700); }
      else wave(greet, opts);
    };
    if (RM) { idle(); setTimeout(function () { say(greet, opts); }, 600); return; }
    var r = Math.random();
    if (first || PAGE === 'notfound' || r < .4) {
      /* walk out from behind the screen edge */
      setEdge(true); rig.style.transform = curT = poseOff(); drawStill();
      setTimeout(function () {
        var o = poseOff(), W = fab.offsetWidth;
        [430, 720, 1010, 1250].forEach(function (ms) { setTimeout(function () { Snd.play('step'); }, ms); });
        move(ID, 1300, 'cubic-bezier(.3,.7,.4,1)', [
          { transform: o }, { transform: T3(-W * .62, -6, 3), offset: .35 },
          { transform: T3(-W * .3, 0, -2), offset: .55 }, { transform: T3(-W * .08, -5, 2), offset: .78 },
          { transform: ID }]).then(function () { setEdge(false); after(); });
      }, 250);
    } else if (r < .7) {
      /* lands from above on boot thrusters */
      var H = fab.offsetHeight, top = -(fab.getBoundingClientRect().top + H + 20);
      mode = 'playing'; fab.classList.remove('ax-m-idle');
      frame('hide', 31); rig.style.transform = curT = T3(0, top, 0); jets(true); Snd.play('jet', 1.3);
      var t1 = Date.now(), sm = setInterval(function () { puff(1, 20); if (Date.now() - t1 > 1200) clearInterval(sm); }, 80);
      move(ID, 1450, 'cubic-bezier(.2,.7,.35,1)', [
        { transform: T3(0, top, 0) }, { transform: T3(8, -H * .5, 4), offset: .7 }, { transform: T3(0, -H * .08, -2), offset: .9 }, { transform: ID }
      ]).then(function () {
        jets(false); Snd.play('thud');
        play('hide', 33, 47, { fps: 22, done: function () { idle(); setTimeout(after, 200); } });
      });
    } else {
      /* pop up from below */
      play('hide', 22, 47, { fps: 20, done: function () { idle(); after(); } });
    }
  }

  /* idle scheduler: small life signs, now and then a show */
  function schedule() { later('idle', tick, 2600 + Math.random() * 2600); }
  function tick() {
    if (mode !== 'idle' || chatOpen() || document.hidden) return schedule();
    var quiet = Date.now() - lastAct;
    if (quiet > 24000) return sleep();
    /* nobody is doing anything: knock on the glass to get attention (twice), then nap */
    if (quiet > 7000 && knocks < 2 && Date.now() - lastKnock > 7500) { knocks++; lastKnock = Date.now(); return knock('attn'); }
    var r = Math.random();
    if (r < .3) blink();
    else if (r < .43) curious();
    else if (r < .47) knock(true);
    else if (r < .56) wave();
    else if (r < .61) { wink(); emote('love'); }
    else if (r < .65) turn();
    else if (r < .68) dance();
    else if (r < .71) hop();
    else if (r < .75) { emote('idea'); schedule(); setTimeout(function () { say(pick(T.page[PAGE] || T.page.other), { chips: true }); }, 600); }
    else if (r < .87) { curious(); setTimeout(function () { say(pick(T.page[PAGE] || T.page.other), { chips: r < .81 }); }, 500); }
    else schedule();
  }

  /* activity, cursor and page awareness */
  var knocks = 0, lastKnock = 0;
  function activity() {
    lastAct = Date.now(); knocks = 0;
    if (mode === 'sleep') wake();
  }
  var lastCurious = 0;
  function onMove(e) {
    activity();
    if (mode !== 'idle' || !FINE) return;
    var r = fab.getBoundingClientRect(), dx = e.clientX - (r.left + r.width / 2), dy = e.clientY - (r.top + r.height * .3);
    cv.style.rotate = Math.max(-5, Math.min(5, dx / 140)) + 'deg';
    if (dx * dx + dy * dy < 200 * 200 && Date.now() - lastCurious > 9000) { lastCurious = Date.now(); curious(); }
  }

  /* a reaction to something the visitor did: motion and/or emote, then a short line */
  var cd = {};
  function react(kind, o) {
    o = o || {};
    if (chatOpen() || document.hidden || mode === 'boot') return;
    var now = Date.now();
    if (cd[kind] && now - cd[kind] < (o.cool || 20000)) return;
    cd[kind] = now;
    var text = pick((T.r && T.r[kind]) || T[kind]);
    if (o.t) text = text.replace('{t}', o.t);
    function run() {
      if (o.act && mode === 'idle') o.act();
      if (o.emote) emote(o.emote);
      if (muted && !o.must) return;
      setTimeout(function () {
        if (o.must || Date.now() - lastMsg > 3500) say(text, { force: true, chips: o.chips });
      }, o.act ? 520 : 200);
    }
    if (mode === 'sleep') { wake(true); setTimeout(run, 950); } else run();
  }

  var lastY = scrollY, lastT = performance.now(), maxY = 0;
  function onScroll() {
    activity();
    var now = performance.now(), v = Math.abs(scrollY - lastY) / Math.max(16, now - lastT), up = scrollY < lastY;
    lastY = scrollY; lastT = now; maxY = Math.max(maxY, scrollY);
    if (v > 4.5 && msgCount > 0) react('fast', { act: startle, emote: 'dizzy', cool: 25000 });
    var doc = document.documentElement;
    if (scrollY + innerHeight >= doc.scrollHeight - 40 && doc.scrollHeight > innerHeight * 1.6)
      setTimeout(function () { react('bottom', { act: showoff, chips: true, cool: 90000 }); }, 400);
    if (up && scrollY < 60 && maxY > innerHeight * 1.5) { maxY = 0; react('top', { act: hop, cool: 60000 }); }
  }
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
          if (id === 'contact') jump(m, { chips: false, force: !muted });
          else { curious(); if (id === 'faq') emote('think'); setTimeout(function () { say(m, { chips: id === 'services' || id === 'faq' }); }, 400); }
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
      if (/wa\.me|whatsapp/i.test(h)) react('wa', { act: wave, emote: 'love', cool: 15000, must: true });
      else if (/^tel:/i.test(h)) react('tel', { act: wink, emote: 'love', cool: 15000, must: true });
      else if (/^mailto:/i.test(h)) react('mail', { act: wink, emote: 'love', cool: 15000, must: true });
      else if (/instagram|tiktok|facebook|linkedin|youtube|x\.com|twitter/i.test(h)) react('social', { act: wave, emote: 'love', cool: 15000 });
      else if (/\.vcf$/i.test(h)) react('vcf', { act: wink, emote: 'idea', cool: 15000 });
    }, true);
    /* hovering a service or feature card */
    if (FINE) document.addEventListener('mouseover', function (e) {
      if (mode !== 'idle' || !e.target.closest) return;
      var card = e.target.closest('.card');
      if (card) { var t = cardTitle(card); if (t) react('card', { act: curious, t: t, cool: 18000 }); return; }
      var cta = e.target.closest('a[href*="wa.me"],a[href*="#contact"],.btn-primary,.cta-button,.floating-wa');
      if (cta && !fab.contains(cta)) react('cta', { act: curious, cool: 60000 });
    }, { passive: true });
    /* forms (not the chat box) */
    var typed = 0;
    document.addEventListener('focusin', function (e) {
      var el = e.target;
      if (!el.matches || !el.matches('input,textarea,select') || el.closest('#ax-ai-panel')) return;
      if (el.type === 'hidden' || el.type === 'checkbox' || el.type === 'radio') return;
      react('formFocus', { act: wink, cool: 180000 });
    });
    document.addEventListener('input', function (e) {
      var el = e.target;
      if (!el.matches || !el.matches('textarea,input[type="text"],input:not([type])') || el.closest('#ax-ai-panel')) return;
      if (el.value.length > 90 && !typed) { typed = 1; react('formLong', { emote: 'wow', cool: 1e9 }); }
    });
    document.addEventListener('submit', function (e) {
      if (e.target.closest && e.target.closest('#ax-ai-panel')) return;
      react('formSend', { act: showoff, emote: 'love', cool: 30000, must: true });
    }, true);
    /* FAQ items opened */
    document.addEventListener('toggle', function (e) {
      if (e.target.tagName === 'DETAILS' && e.target.open) react('faq', { act: curious, emote: 'idea', cool: 30000 });
    }, true);
    /* copying text */
    document.addEventListener('copy', function (e) {
      if (e.target.closest && e.target.closest('#ax-ai-panel')) return;
      react('copy', { emote: 'idea', act: wink, cool: 30000 });
    });
    document.addEventListener('contextmenu', function () { react('right', { emote: 'think', act: curious, cool: 90000 }); });
    addEventListener('offline', function () { react('offline', { emote: 'think', must: true, cool: 5000 }); });
    addEventListener('online', function () { react('online', { act: hop, emote: 'love', must: true, cool: 5000 }); });
    /* theme switch */
    var themeAt = Date.now() + 2500, lastTheme = document.documentElement.getAttribute('data-theme');
    new MutationObserver(function () {
      var th = document.documentElement.getAttribute('data-theme');
      if (th === lastTheme) return; lastTheme = th;
      if (Date.now() < themeAt) return;
      react(th === 'dark' ? 'dark' : 'light', { act: turn, cool: 6000 });
    }).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
  }
  var exitDone = false, awayAt = 0, retDone = false, t0 = Date.now();
  function watchExit() {
    if (FINE) document.addEventListener('mouseout', function (e) {
      if (exitDone || e.relatedTarget || e.clientY > 2 || Date.now() - t0 < 8000) return;
      exitDone = true; if (mode === 'sleep') wake(true); else if (mode === 'idle') knock(false);
      setTimeout(function () { say(pick(T.exit), { chips: true, force: !muted }); }, 600);
    });
    document.addEventListener('visibilitychange', function () {
      if (document.hidden) { awayAt = Date.now(); return; }
      if (retDone || !awayAt || Date.now() - awayAt < 15000) return;
      retDone = true; lastAct = Date.now();
      setTimeout(function () { if (mode === 'sleep') wake(true); if (mode === 'idle' || mode === 'sleep') { setTimeout(function () { wave(pick(T.ret), { force: !muted }); }, 300); } }, 400);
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
    edge = document.createElement('div'); edge.className = 'ax-m-edge'; edge.setAttribute('aria-hidden', 'true');
    bub = document.createElement('div'); bub.className = 'ax-m-bubble'; bub.dir = AR ? 'rtl' : 'ltr'; bub.setAttribute('role', 'status'); bub.setAttribute('aria-live', 'polite');
    bub.innerHTML = '<button type="button" class="ax-m-snd"></button><button type="button" class="ax-m-x"></button><div class="ax-m-head"><span class="ax-m-av"></span><b></b><i></i></div><p class="ax-m-txt"></p><div class="ax-m-chips"></div><span class="ax-m-bar"></span>';
    bub.querySelector('b').textContent = T.name; bub.querySelector('i').textContent = T.status;
    var x = bub.querySelector('.ax-m-x'); x.textContent = '×'; x.setAttribute('aria-label', T.close);
    x.addEventListener('click', function (e) {
      e.stopPropagation(); hideBubble(); muted = true;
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
    document.body.appendChild(edge); document.body.appendChild(bub);

    still = new Image(); still.decoding = 'async';
    still.onload = function () {
      if (old) old.remove();
      fab.insertBefore(rig, fab.firstChild); size(); drawStill(); mode = 'idle'; fab.classList.add('ax-m-idle');
      var afterLoad = function (fn) {
        if (document.readyState === 'complete') setTimeout(fn, 300);
        else addEventListener('load', function () { setTimeout(fn, 300); }, { once: true });
      };
      afterLoad(function () { Promise.all([load('wave'), load('hide')]).then(function () { setTimeout(enter, RM ? 200 : 500); }); });
      var warmed = false, warm = function () { if (warmed) return; warmed = true; ['tilt', 'knock'].forEach(load); };
      ['scroll', 'pointerdown', 'touchstart', 'mousemove', 'keydown'].forEach(function (ev) { addEventListener(ev, warm, { passive: true, once: true }); });
      afterLoad(function () { setTimeout(warm, 6000); });
      watchSections(); watchActions(); watchExit();
    };
    still.src = BASE + 'still.webp';

    fab.addEventListener('click', function (e) {
      activity();
      if (hiding || mode === 'hidden') { e.stopImmediatePropagation(); e.preventDefault(); found(); }
      else if (Date.now() - foundAt < 1600) { e.stopImmediatePropagation(); e.preventDefault(); }
      else hideBubble();
    }, true);
    fab.addEventListener('mouseenter', function () {
      if ((hiding || mode === 'hidden') && FINE) { found(); return; }
      activity(); if (mode === 'idle' && !RM) curious();
    });
    addEventListener('mousemove', onMove, { passive: true });
    addEventListener('scroll', onScroll, { passive: true });
    ['pointerdown', 'keydown', 'touchstart'].forEach(function (ev) { addEventListener(ev, activity, { passive: true }); });
    addEventListener('resize', function () {
      size();
      if (mode === 'hidden') { rig.style.transform = curT = poseOff(); setEdge(true); }
      else if (mode !== 'playing') drawStill();
      if (bub.classList.contains('show')) placeBubble();
    });
    /* quiet while the chat is open */
    var wasOpen = false;
    var mo = new MutationObserver(function () {
      var open = chatOpen();
      if (open) { hideBubble(); if (hiding || mode === 'hidden') found(); }
      else if (wasOpen) { lastAct = Date.now(); setTimeout(function () { react('closed', { act: wave, cool: 90000 }); }, 500); }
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
    /* idle for a while -> hide behind the screen edge (also reached through sleep) */
    setInterval(function () {
      if (mode === 'idle' && Date.now() - lastAct > 40000 && !chatOpen()) goHide();
    }, 5000);
    if (/axm-test/.test(location.search)) window.__axm = { goHide: goHide, peek: peek, found: found, knock: knock, jump: jump, sleep: sleep, wake: wake, startle: startle, say: say, emote: emote, turn: turn, dance: dance, hop: hop, wink: wink, showoff: showoff, react: react, mode: function () { return mode; } };
    return true;
  }
  function boot() {
    if (mount()) return;
    var n = 0, iv = setInterval(function () { if (mount() || ++n > 40) clearInterval(iv); }, 150);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();
