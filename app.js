  (function () {
    'use strict';

    const IS_PWA = window.BENTO_PWA === true;
    const PREFIX = 'bentoShortcuts.v1.';
    const K_INDEX = PREFIX + 'index';
    const K_ORDER = PREFIX + 'order';
    const K_ITEM = function (id) { return PREFIX + 'item.' + id; };
    const K_ENABLED = function (id) { return PREFIX + 'enabled.' + id; };
    const K_DELETED = function (id) { return PREFIX + 'deleted.' + id; };
    const K_TIMER = 'bentoShortcuts.session.timer';
    const K_STATS = 'bentoShortcuts.v2.stats';
    const K_PREFS = 'bentoShortcuts.v2.prefs';
    const BASE_TITLE = 'تَپ‌کارت';
    const FULL_TITLE = 'تَپ‌کارت — میان‌برهای هوشمند';

    const SIZES = ['1x1', '2x1', '2x2'];
    const SIZE_OPTIONS = [
      { id: '1x1', label: 'کوچک', hint: '۱×۱' },
      { id: '2x1', label: 'عریض', hint: '۲×۱' },
      { id: '2x2', label: 'بزرگ', hint: '۲×۲' }
    ];
    const THEMES = ['ink', 'indigo', 'coral', 'mint', 'sun', 'sky', 'lilac', 'lime', 'cream'];
    const THEME_LABELS = {
      ink: 'ذغالی', indigo: 'نیلی', coral: 'مرجانی', mint: 'نعنایی', sun: 'آفتابی',
      sky: 'آسمانی', lilac: 'یاسی', lime: 'لیمویی', cream: 'سفید'
    };
    const THEME_SAMPLE = {
      ink: '#17181D', indigo: '#4F46E5', coral: '#FF6B5E', mint: '#A7EFC8',
      sun: '#FFD96A', sky: '#9BD8FF', lilac: '#D8C7FF', lime: '#D9FF69', cream: '#FFFFFF'
    };
    const CATEGORIES = [
      { id: 'daily', label: 'روزمره', color: '#FFB84D' },
      { id: 'comms', label: 'ارتباط', color: '#5AC8FA' },
      { id: 'focus', label: 'تمرکز', color: '#B69CFF' },
      { id: 'smart', label: 'هوشمند', color: '#6EE7B7' }
    ];
    const CATEGORY_ICON = { all: 'grid', daily: 'sun', comms: 'chat', focus: 'bolt', smart: 'sparkles' };
    const CATEGORY_MAP = {};
    CATEGORIES.forEach(function (c) { CATEGORY_MAP[c.id] = c; });
    const FILTERS = [{ id: 'all', label: 'همه' }].concat(CATEGORIES);
    const DEFAULT_PREFS = { theme: 'obsidian', installBannerDismissed: false };
    const ACTION_TYPES = [
      { type: 'copy', label: 'کپی متن' },
      { type: 'open', label: 'باز کردن لینک / اپ' },
      { type: 'call', label: 'تماس تلفنی' },
      { type: 'sms', label: 'پیامک' },
      { type: 'whatsapp', label: 'واتساپ' },
      { type: 'telegram', label: 'تلگرام' },
      { type: 'timer', label: 'شروع تایمر' },
      { type: 'webhook', label: 'وب‌هوک / API' },
      { type: 'share', label: 'اشتراک‌گذاری' },
      { type: 'speak', label: 'خواندن با صدا' },
      { type: 'location', label: 'گرفتن موقعیت' }
    ];
    const ACTION_LABEL = {};
    ACTION_TYPES.forEach(function (item) { ACTION_LABEL[item.type] = item.label; });
    const STEP_LABELS = {
      copy: 'کپی متن در کلیپ‌بورد', open: 'باز کردن لینک یا اپلیکیشن', call: 'باز کردن شماره‌گیر',
      sms: 'باز کردن پیامک آماده', whatsapp: 'باز کردن واتساپ', telegram: 'باز کردن تلگرام', timer: 'شروع تایمر',
      webhook: 'ارسال درخواست وب‌هوک', share: 'اشتراک‌گذاری', speak: 'خواندن متن با صدا', location: 'گرفتن موقعیت مکانی'
    };
    const ACTION_ICON = {
      copy: 'copy', open: 'external', call: 'phone', sms: 'chat', whatsapp: 'chat', telegram: 'telegram', timer: 'timer',
      webhook: 'webhook', share: 'share', speak: 'speaker', location: 'pin'
    };

    const ICONS = {
      bolt: '<path d="M13 2 4.5 13.5H11L10 22l8.5-11.5H12L13 2Z"/>',
      timer: '<circle cx="12" cy="13" r="8"/><path d="M12 9v4l2.5 2M9 2h6M12 2v3"/>',
      webhook: '<circle cx="6" cy="6" r="2.2"/><circle cx="18" cy="8" r="2.2"/><circle cx="12" cy="18" r="2.2"/><path d="M8 6.8c3-.6 6-.2 8.5 1.2M7 8c1 3.5 2.5 6.5 5 8M16.5 10c-.8 2.7-2 5-4 6.5"/>',
      shield: '<path d="M12 3 5 6v5c0 4.5 3 8 7 10 4-2 7-5.5 7-10V6l-7-3Z"/><path d="m9 12 2 2 4-4"/>',
      book: '<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v16H6.5A2.5 2.5 0 0 0 4 21V5.5Z"/><path d="M4 19a2.5 2.5 0 0 1 2.5-2.5H20"/>',
      card: '<rect x="3" y="5" width="18" height="14" rx="3"/><path d="M3 10h18M7 15h4"/>',
      chat: '<path d="M4 7a3 3 0 0 1 3-3h10a3 3 0 0 1 3 3v6a3 3 0 0 1-3 3h-6l-5 4v-4a2 2 0 0 1-2-2V7Z"/>',
      telegram: '<path d="m21 3-6.8 18-3.6-7.6L3 9.8 21 3Z"/><path d="M21 3 10.6 13.4"/>',
      share: '<circle cx="6" cy="12" r="2.2"/><circle cx="18" cy="6" r="2.2"/><circle cx="18" cy="18" r="2.2"/><path d="m8 11 8-4M8 13l8 4"/>',
      speaker: '<path d="M4 9v6h4l5 4V5L8 9H4Z"/><path d="M16 9a4 4 0 0 1 0 6M18.5 6.5a8 8 0 0 1 0 11"/>',
      globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.5 2.5 15 0 18M12 3c-2.5 2.5-2.5 15 0 18"/>',
      phone: '<path d="M5 4h4l2 5-2.5 1.5a13 13 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z"/>',
      link: '<path d="M10 13a5 5 0 0 0 7 0l2-2a5 5 0 0 0-7-7l-1 1M14 11a5 5 0 0 0-7 0l-2 2a5 5 0 0 0 7 7l1-1"/>',
      star: '<path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1.1 6.2L12 17.3 6.4 20.2l1.1-6.2L3 9.6l6.2-.9L12 3Z"/>',
      sliders: '<path d="M4 7h8M16 7h4M4 17h2M10 17h10"/><circle cx="14" cy="7" r="2"/><circle cx="8" cy="17" r="2"/>',
      plus: '<path d="M12 5v14M5 12h14"/>',
      close: '<path d="m6 6 12 12M18 6 6 18"/>',
      check: '<path d="m5 12 4.5 4.5L19 7"/>',
      play: '<path d="M8 5.5v13l11-6.5-11-6.5Z" fill="currentColor" stroke="none"/>',
      pause: '<path d="M8 5v14M16 5v14"/>',
      reset: '<path d="M3 12a9 9 0 1 0 3-6.7L3 8M3 3v5h5"/>',
      trash: '<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v6M14 11v6"/>',
      edit: '<path d="M4 20h4l11-11-4-4L4 16v4Z"/><path d="m13.5 6.5 4 4"/>',
      chevronLeft: '<path d="m15 6-6 6 6 6"/>',
      chevronRight: '<path d="m9 6 6 6-6 6"/>',
      chevronUp: '<path d="m6 15 6-6 6 6"/>',
      chevronDown: '<path d="m6 9 6 6 6-6"/>',
      arrowLeft: '<path d="M19 12H5M11 6l-6 6 6 6"/>',
      external: '<path d="M14 4h6v6M20 4l-9 9M10 5H6a2 2 0 0 0-2 2v11a2 2 0 0 0 2 2h11a2 2 0 0 0 2-2v-4"/>',
      grid: '<rect x="3" y="3" width="7" height="7" rx="2"/><rect x="14" y="3" width="7" height="7" rx="2"/><rect x="3" y="14" width="7" height="7" rx="2"/><rect x="14" y="14" width="7" height="7" rx="2"/>',
      search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.2-3.2"/>',
      sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
      moon: '<path d="M20 14.5A8.5 8.5 0 0 1 9.5 4 7 7 0 1 0 20 14.5Z"/>',
      sparkles: '<path d="m12 3 1.9 4.6L18.5 9.5l-4.6 1.9L12 16l-1.9-4.6L5.5 9.5l4.6-1.9L12 3Z"/><path d="m19 15 .8 2 2 .8-2 .8-.8 2-.8-2-2-.8 2-.8.8-2Z"/>',
      qr: '<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><path d="M14 14h2v2h-2zM18 14h3M14 19h2M19 19h2v2M19 16v1"/>',
      download: '<path d="M12 3v12M7 10l5 5 5-5M4 21h16"/>',
      duplicate: '<rect x="8" y="8" width="12" height="12" rx="2.5"/><path d="M16 8V6.5A2.5 2.5 0 0 0 13.5 4h-7A2.5 2.5 0 0 0 4 6.5v7A2.5 2.5 0 0 0 6.5 16H8"/>',
      copy: '<rect x="8" y="8" width="12" height="12" rx="2.5"/><path d="M16 8V6.5A2.5 2.5 0 0 0 13.5 4h-7A2.5 2.5 0 0 0 4 6.5v7A2.5 2.5 0 0 0 6.5 16H8"/>',
      pin: '<path d="M12 21s7-5.5 7-11a7 7 0 1 0-14 0c0 5.5 7 11 7 11Z"/><circle cx="12" cy="10" r="2.5"/>',
      clipboard: '<rect x="5" y="4" width="14" height="17" rx="3"/><path d="M9 4.5V3h6v1.5M9 11h6M9 15h4"/>',
      clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
      calendar: '<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M3 10h18M8 3v4M16 3v4"/>',
      repeat: '<path d="M4 12a8 8 0 0 1 13.7-5.7L20 8M20 4v4h-4M20 12a8 8 0 0 1-13.7 5.7L4 16M4 20v-4h4"/>',
      smartphone: '<rect x="6" y="2.5" width="12" height="19" rx="3"/><path d="M11 18.5h2"/>'
    };
    const ICON_PICKER = ['bolt', 'timer', 'webhook', 'shield', 'book', 'card', 'chat', 'telegram', 'share', 'speaker', 'globe', 'phone', 'star', 'search', 'clipboard', 'pin', 'sparkles', 'clock', 'calendar', 'qr'];
    const ICON_LABELS = {
      bolt: 'برق', timer: 'تایمر', webhook: 'وب‌هوک', shield: 'سپر', book: 'کتاب', card: 'کارت',
      chat: 'گفتگو', telegram: 'تلگرام', share: 'اشتراک', speaker: 'بلندگو', globe: 'وب', phone: 'تلفن', star: 'ستاره',
      search: 'جستجو', clipboard: 'کلیپ‌بورد', pin: 'مکان', sparkles: 'جرقه', clock: 'ساعت', calendar: 'تقویم', qr: 'QR'
    };
    const EMOJI_PICKER = ['⚡', '⏱️', '📚', '💳', '💬', '🚀', '📍', '🎯', '✨', '🔔', '📝', '🧘'];

    const BUILTINS = [
      {
        id: 'focus', title: 'حالت تمرکز', subtitle: '۲۵ دقیقه بی‌مزاحمت', icon: 'bolt', size: '2x2', theme: 'ink', category: 'focus',
        actions: [{ type: 'timer', minutes: 25, label: 'حالت تمرکز' }]
      },
      {
        id: 'webhook', title: 'وب‌هوک هوشمند', subtitle: 'تست اتصال API', icon: 'webhook', size: '2x1', theme: 'coral', category: 'smart',
        actions: [{ type: 'webhook', url: 'https://httpbin.org/post', method: 'POST', body: '{"source":"TapCard","message":"سلام از تَپ‌کارت"}', headers: '', noCors: false }]
      },
      {
        id: 'sos', title: 'کمک سریع', subtitle: 'موقعیت + پیامک', icon: 'shield', size: '2x1', theme: 'mint', category: 'comms',
        actions: [
          { type: 'location' },
          { type: 'sms', phone: '', text: 'سلام، به کمک نیاز دارم. موقعیتم: {{location}}' }
        ]
      },
      {
        id: 'study', title: 'مطالعه شبانه', subtitle: '۲۰ دقیقه تمرکز', icon: 'book', size: '1x1', theme: 'sky', category: 'focus',
        actions: [
          { type: 'timer', minutes: 20, label: 'مطالعه شبانه' },
          { type: 'speak', text: 'وقت مطالعه است. گوشی را کنار بگذار و شروع کن.' }
        ]
      },
      {
        id: 'card', title: 'کپی شماره کارت', subtitle: 'برای کپی، ویرایش کن', icon: 'card', size: '1x1', theme: 'sun', category: 'daily',
        actions: [{ type: 'copy', text: '', requiredEdit: true }]
      },
      {
        id: 'whatsapp', title: 'واتساپ سریع', subtitle: 'پیام بدون مخاطب', icon: 'chat', size: '1x1', theme: 'lime', category: 'comms',
        actions: [{ type: 'whatsapp', phone: '', text: 'سلام 👋' }]
      },
      {
        id: 'telegram', title: 'تلگرام سریع', subtitle: 'پیام بدون مخاطب', icon: 'telegram', size: '1x1', theme: 'sky', category: 'comms',
        actions: [{ type: 'telegram', username: '', text: 'سلام 👋' }]
      },
      {
        id: 'share', title: 'اشتراک‌گذاری سریع', subtitle: 'متن آماده', icon: 'share', size: '1x1', theme: 'lilac', category: 'comms',
        actions: [{ type: 'share', text: 'سلام! این یک پیام آزمایشی از تَپ‌کارت است.' }]
      },
      {
        id: 'rest', title: 'یک نفس عمیق', subtitle: 'پیام صوتی کوتاه', icon: 'speaker', size: '2x1', theme: 'cream', category: 'focus',
        actions: [{ type: 'speak', text: 'یک نفس عمیق بکش. چند ثانیه به خودت وقت بده.' }]
      }
    ];
    const BUILTIN_MAP = new Map(BUILTINS.map(function (item) { return [item.id, item]; }));

    const GALLERY = [
      { gid: 'g_card', category: 'daily', title: 'کپی شماره کارت', subtitle: 'آماده برای کارت‌به‌کارت', icon: 'card', size: '2x1', theme: 'sun',
        actions: [{ type: 'copy', text: '6037-9975-1234-5678' }] },
      { gid: 'g_address', category: 'daily', title: 'کپی آدرس', subtitle: 'آدرس را یک‌لمسی کپی کن', icon: 'pin', size: '1x1', theme: 'sky',
        actions: [{ type: 'copy', text: 'تهران، خیابان نمونه، پلاک ۱۲، واحد ۳' }] },
      { gid: 'g_arrived', category: 'daily', title: 'پیام «رسیدم»', subtitle: 'واتساپ آماده برای خانواده', icon: 'chat', size: '2x1', theme: 'lime',
        actions: [{ type: 'whatsapp', phone: '', text: 'رسیدم، همه‌چیز خوبه ✅' }] },
      { gid: 'g_note', category: 'daily', title: 'یادداشت سریع', subtitle: 'با تاریخ و ورودی هنگام اجرا', icon: 'edit', size: '2x1', theme: 'indigo',
        runtimeInput: { enabled: true, label: 'متن یادداشت را بنویس', placeholder: 'خرید نان' },
        actions: [{ type: 'copy', text: 'یادداشت {date}: {{input}}' }] },
      { gid: 'g_mom', category: 'comms', title: 'پیام به مامان', subtitle: 'واتساپ با متن آماده', icon: 'chat', size: '2x1', theme: 'coral',
        actions: [{ type: 'whatsapp', phone: '+989120000000', text: 'سلام مامان جان، خوبی؟ ❤️' }] },
      { gid: 'g_tg', category: 'comms', title: 'پیام تلگرام', subtitle: 'تلگرام با متن آماده', icon: 'telegram', size: '2x1', theme: 'sky',
        actions: [{ type: 'telegram', username: '', text: 'سلام! 👋' }] },
      { gid: 'g_later', category: 'comms', title: 'بعداً زنگ می‌زنم', subtitle: 'پیامک آماده', icon: 'phone', size: '2x1', theme: 'sky',
        actions: [{ type: 'sms', phone: '', text: 'الان جلسه‌ام، بعداً زنگ می‌زنم 🙏' }] },
      { gid: 'g_support', category: 'comms', title: 'تماس پشتیبانی', subtitle: 'شماره‌گیر سریع', icon: 'phone', size: '1x1', theme: 'coral',
        actions: [{ type: 'call', phone: '+982166500000' }] },
      { gid: 'g_here', category: 'comms', title: 'اشتراک موقعیت', subtitle: 'موقعیت + پیام آماده', icon: 'pin', size: '2x1', theme: 'mint',
        actions: [{ type: 'location' }, { type: 'share', text: 'من اینجا هستم: {{location}}' }] },
      { gid: 'g_break', category: 'focus', title: 'استراحت ۵ دقیقه‌ای', subtitle: 'تایمر کوتاه', icon: 'timer', size: '1x1', theme: 'sky',
        actions: [{ type: 'timer', minutes: 5, label: 'استراحت کوتاه' }] },
      { gid: 'g_deep', category: 'focus', title: 'تمرکز عمیق ۴۵', subtitle: 'تایمر + اعلان صوتی', icon: 'bolt', size: '2x1', theme: 'ink',
        actions: [{ type: 'timer', minutes: 45, label: 'تمرکز عمیق' }, { type: 'speak', text: 'وقت استراحته، چند لحظه به چشم‌هات استراحت بده.' }] },
      { gid: 'g_pomo', category: 'focus', title: 'پومودورو ۲۵', subtitle: 'یک بازهٔ کامل تمرکز', icon: 'timer', size: '2x1', theme: 'lilac',
        actions: [{ type: 'timer', minutes: 25, label: 'پومودورو' }, { type: 'speak', text: 'شروع تمرکز! گوشی را کنار بگذار.' }] },
      { gid: 'g_breathe', category: 'focus', title: 'یک دقیقه تنفس', subtitle: 'تایمر + صدای آرام', icon: 'speaker', size: '2x1', theme: 'mint',
        actions: [{ type: 'timer', minutes: 1, label: 'تنفس' }, { type: 'speak', text: 'چشم‌ها را ببند، نفس عمیق بکش و رها کن.' }] },
      { gid: 'g_time', category: 'smart', title: 'الان ساعت چنده؟', subtitle: 'کپی ساعت با متغیر هوشمند', icon: 'clock', size: '1x1', theme: 'indigo',
        actions: [{ type: 'copy', text: 'الان ساعت {time} است ⏰' }] },
      { gid: 'g_hook', category: 'smart', title: 'وب‌هوک با ورودی', subtitle: 'POST همراه متغیرها', icon: 'webhook', size: '2x1', theme: 'coral',
        runtimeInput: { enabled: true, label: 'پیام برای وب‌هوک', placeholder: 'سلام از تَپ‌کارت' },
        actions: [{ type: 'webhook', url: 'https://httpbin.org/post', method: 'POST', body: '{"at":"{date} {time}","text":"{{input}}","title":"{{title}}"}', headers: '', noCors: false }] },
      { gid: 'g_read', category: 'smart', title: 'بلند بخوان', subtitle: 'ورودی را با صدا بخوان', icon: 'speaker', size: '2x1', theme: 'cream',
        runtimeInput: { enabled: true, label: 'متن برای خواندن', placeholder: 'امروز یک روز خوب است' },
        actions: [{ type: 'speak', text: '{{input}}' }] },
      { gid: 'g_qrme', category: 'smart', title: 'کپی متن من', subtitle: 'با ورودی سریع', icon: 'clipboard', size: '1x1', theme: 'lime',
        runtimeInput: { enabled: true, label: 'چه چیزی کپی شود؟', placeholder: 'ایمیل من: me@example.com' },
        actions: [{ type: 'copy', text: '{{input}}' }] }
    ];
    const GALLERY_MAP = new Map(GALLERY.map(function (g) { return [g.gid, g]; }));

    const FA_DIGITS = '۰۱۲۳۴۵۶۷۸۹';
    const AR_DIGITS = '٠١٢٣٤٥٦٧٨٩';
    function toFa(value) {
      return String(value).replace(/[0-9]/g, function (d) { return FA_DIGITS[Number(d)]; });
    }
    function normalizeDigits(value) {
      return String(value === null || value === undefined ? '' : value)
        .replace(/[۰-۹]/g, function (d) { return String(FA_DIGITS.indexOf(d)); })
        .replace(/[٠-٩]/g, function (d) { return String(AR_DIGITS.indexOf(d)); });
    }
    const ESC_MAP = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
    function esc(value) {
      return String(value === null || value === undefined ? '' : value).replace(/[&<>"']/g, function (ch) { return ESC_MAP[ch]; });
    }
    function clampNumber(value, min, max, fallback) {
      const n = Number(normalizeDigits(value));
      if (!Number.isFinite(n)) return fallback;
      return Math.min(max, Math.max(min, n));
    }
    function formatTime(totalSeconds) {
      const s = Math.max(0, Math.ceil(Number(totalSeconds) || 0));
      const m = Math.floor(s / 60);
      const sec = s % 60;
      return toFa(String(m).padStart(2, '0') + ':' + String(sec).padStart(2, '0'));
    }
    function icon(name, cls, opts) {
      const key = ICONS[name] ? name : 'bolt';
      const body = ICONS[key];
      const duo = !!(opts && opts.duo);
      const clsName = ['ico', 'ico-' + key, cls || ''].filter(Boolean).join(' ');
      const duoTone = duo ? '<g class="ico-duo" fill="currentColor" stroke="none">' + body + '</g>' : '';
      return '<svg class="' + clsName + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
        duoTone + '<g class="ico-line">' + body + '</g></svg>';
    }
    function iconMarkup(value) {
      const key = String(value || 'bolt');
      if (ICONS[key]) return icon(key, '', { duo: true });
      return '<span class="tile-emoji" aria-hidden="true">' + esc(key || '⚡') + '</span>';
    }
    function deepClone(value) { return JSON.parse(JSON.stringify(value)); }
    function uid(prefix) {
      return String(prefix || 'c_') + Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
    }
    function dateKey(d) {
      const x = d || new Date();
      return x.getFullYear() + '-' + String(x.getMonth() + 1).padStart(2, '0') + '-' + String(x.getDate()).padStart(2, '0');
    }
    function currentTimeText() {
      const d = new Date();
      return toFa(String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0'));
    }
    function currentDateText() {
      try {
        return new Intl.DateTimeFormat('fa-IR-u-ca-persian', { year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date());
      } catch (e) { return dateKey(new Date()); }
    }
    function faFullDate() {
      try {
        return new Intl.DateTimeFormat('fa-IR', { weekday: 'long', day: 'numeric', month: 'long' }).format(new Date());
      } catch (e) { return ''; }
    }
    function timeAgo(ts) {
      const diff = Math.max(0, Date.now() - Number(ts || 0));
      const min = Math.floor(diff / 60000);
      if (min < 1) return 'همین حالا';
      if (min < 60) return toFa(min) + ' دقیقه پیش';
      const hr = Math.floor(min / 60);
      if (hr < 24) return toFa(hr) + ' ساعت پیش';
      return toFa(Math.floor(hr / 24)) + ' روز پیش';
    }

    /* ----------------------------- Storage ----------------------------- */
    const mem = new Map();
    let storageWarned = false;
    function storageWarn() {
      if (storageWarned) return;
      storageWarned = true;
      setTimeout(function () {
        showToast('ذخیره‌سازی دائمی در این حالت در دسترس نیست؛ تغییرات تا بستن صفحه می‌ماند.', 'error');
      }, 30);
    }
    function readRaw(key) {
      try {
        const v = localStorage.getItem(key);
        if (v !== null) return v;
        return mem.has(key) ? mem.get(key) : null;
      } catch (e) {
        storageWarn();
        return mem.has(key) ? mem.get(key) : null;
      }
    }
    function writeRaw(key, value) {
      const text = String(value);
      mem.set(key, text);
      try { localStorage.setItem(key, text); } catch (e) { storageWarn(); }
    }
    function removeRaw(key) {
      mem.delete(key);
      try { localStorage.removeItem(key); } catch (e) { storageWarn(); }
    }
    function readJSON(key, fallback) {
      const raw = readRaw(key);
      if (raw === null || raw === undefined) return fallback;
      try { return JSON.parse(raw); } catch (e) { return fallback; }
    }
    function writeJSON(key, value) { writeRaw(key, JSON.stringify(value)); }
    function readSession(key) {
      try { return sessionStorage.getItem(key); } catch (e) { return null; }
    }
    function writeSession(key, value) {
      try { sessionStorage.setItem(key, value); } catch (e) { /* memory state still works */ }
    }
    function removeSession(key) {
      try { sessionStorage.removeItem(key); } catch (e) { /* ignore */ }
    }

    /* ---------------------------- Prefs & stats -------------------------- */
    function loadPrefs() {
      const raw = readJSON(K_PREFS, null);
      const out = Object.assign({}, DEFAULT_PREFS);
      if (raw && typeof raw === 'object') {
        if (raw.theme === 'pastel' || raw.theme === 'obsidian') out.theme = raw.theme;
        out.installBannerDismissed = !!raw.installBannerDismissed;
      }
      return out;
    }
    function savePrefs() {
      writeJSON(K_PREFS, prefs);
    }
    function loadStats() {
      const raw = readJSON(K_STATS, null);
      const out = { total: 0, days: {}, perId: {}, recent: [] };
      if (raw && typeof raw === 'object') {
        out.total = Math.max(0, Number(raw.total) || 0);
        if (raw.days && typeof raw.days === 'object') {
          Object.keys(raw.days).forEach(function (k) {
            const n = Number(raw.days[k]);
            if (Number.isFinite(n) && n > 0) out.days[k] = n;
          });
        }
        if (raw.perId && typeof raw.perId === 'object') {
          Object.keys(raw.perId).forEach(function (k) {
            const p = raw.perId[k];
            if (p && typeof p === 'object') out.perId[k] = { count: Math.max(0, Number(p.count) || 0), last: Number(p.last) || 0, title: String(p.title || '') };
          });
        }
        if (Array.isArray(raw.recent)) {
          out.recent = raw.recent.filter(function (r) { return r && typeof r === 'object' && r.id; }).slice(0, 6);
        }
      }
      return out;
    }
    function recordRun(item, ok) {
      if (!item || !item.id) return;
      const today = dateKey(new Date());
      stats.total = (Number(stats.total) || 0) + 1;
      stats.days = stats.days || {};
      stats.days[today] = (Number(stats.days[today]) || 0) + 1;
      const cutoff = new Date(Date.now() - 30 * 86400000);
      Object.keys(stats.days).forEach(function (k) {
        if (k < dateKey(cutoff)) delete stats.days[k];
      });
      stats.perId = stats.perId || {};
      const prev = stats.perId[item.id] || { count: 0, last: 0, title: item.title };
      stats.perId[item.id] = { count: (Number(prev.count) || 0) + 1, last: Date.now(), title: item.title };
      stats.recent = (stats.recent || []).filter(function (r) { return r.id !== item.id; });
      stats.recent.unshift({ id: item.id, title: item.title, icon: item.icon, theme: item.theme, ts: Date.now(), ok: !!ok });
      stats.recent = stats.recent.slice(0, 5);
      writeJSON(K_STATS, stats);
    }

    /* --------------------------- Shortcut data -------------------------- */
    function defaultAction(type) {
      switch (type) {
        case 'copy': return { type: 'copy', text: '' };
        case 'open': return { type: 'open', url: '' };
        case 'call': return { type: 'call', phone: '' };
        case 'sms': return { type: 'sms', phone: '', text: '' };
        case 'whatsapp': return { type: 'whatsapp', phone: '', text: '' };
        case 'telegram': return { type: 'telegram', username: '', text: '' };
        case 'timer': return { type: 'timer', minutes: 25, label: '' };
        case 'webhook': return { type: 'webhook', url: '', method: 'POST', body: '{"message":"سلام از تَپ‌کارت"}', headers: '', noCors: false };
        case 'share': return { type: 'share', text: '' };
        case 'speak': return { type: 'speak', text: '' };
        case 'location': return { type: 'location' };
        default: return { type: 'copy', text: '' };
      }
    }
    function cleanAction(raw) {
      if (!raw || typeof raw !== 'object' || !ACTION_LABEL[raw.type]) return null;
      const a = defaultAction(raw.type);
      if (raw.type === 'copy' || raw.type === 'share' || raw.type === 'speak') {
        a.text = String(raw.text === null || raw.text === undefined ? '' : raw.text);
        if (raw.type === 'copy' && raw.requiredEdit) a.requiredEdit = true;
      }
      if (raw.type === 'open') a.url = String(raw.url || '');
      if (raw.type === 'call') a.phone = String(raw.phone || '');
      if (raw.type === 'sms' || raw.type === 'whatsapp') {
        a.phone = String(raw.phone || '');
        a.text = String(raw.text === null || raw.text === undefined ? '' : raw.text);
      }
      if (raw.type === 'telegram') {
        a.username = String(raw.username || '');
        a.text = String(raw.text === null || raw.text === undefined ? '' : raw.text);
      }
      if (raw.type === 'timer') {
        a.minutes = Math.round(clampNumber(raw.minutes === undefined ? 25 : raw.minutes, 1, 180, 25));
        a.label = String(raw.label || '');
      }
      if (raw.type === 'webhook') {
        a.url = String(raw.url || '');
        a.method = ['GET', 'POST', 'PUT', 'PATCH'].indexOf(raw.method) >= 0 ? raw.method : 'POST';
        a.body = typeof raw.body === 'string' ? raw.body : (raw.body ? JSON.stringify(raw.body) : '');
        a.headers = typeof raw.headers === 'string' ? raw.headers : (raw.headers ? JSON.stringify(raw.headers) : '');
        a.noCors = !!raw.noCors;
      }
      return a;
    }
    function cleanItem(raw, id) {
      if (!raw || typeof raw !== 'object') return null;
      const title = String(raw.title || '').trim().slice(0, 32);
      if (!title) return null;
      const actions = Array.isArray(raw.actions) ? raw.actions.slice(0, 12).map(cleanAction).filter(Boolean) : [];
      if (!actions.length) return null;
      const rt = raw.runtimeInput && typeof raw.runtimeInput === 'object' ? raw.runtimeInput : null;
      return {
        id: id,
        title: title,
        subtitle: String(raw.subtitle || '').trim().slice(0, 44),
        icon: String(raw.icon || 'bolt').slice(0, 12),
        size: SIZES.indexOf(raw.size) >= 0 ? raw.size : '1x1',
        theme: THEMES.indexOf(raw.theme) >= 0 ? raw.theme : 'indigo',
        category: raw.category && CATEGORY_MAP[raw.category] ? raw.category : '',
        runtimeInput: rt ? {
          enabled: !!rt.enabled,
          label: String(rt.label || '').trim().slice(0, 40),
          placeholder: String(rt.placeholder || '').trim().slice(0, 60)
        } : null,
        galleryId: String(raw.galleryId || '').slice(0, 40),
        actions: actions
      };
    }
    function loadItems() {
      const rawOrder = readJSON(K_ORDER, null);
      const order = Array.isArray(rawOrder) ? rawOrder : [];
      const rawIndex = readJSON(K_INDEX, null);
      const index = Array.isArray(rawIndex) ? rawIndex.filter(function (id) { return typeof id === 'string' && !BUILTIN_MAP.has(id); }) : [];
      const ids = [];
      const seen = new Set();
      function push(id) {
        if (typeof id !== 'string' || seen.has(id)) return;
        if (!BUILTIN_MAP.has(id) && index.indexOf(id) < 0) return;
        seen.add(id);
        ids.push(id);
      }
      order.forEach(push);
      BUILTINS.forEach(function (b) { push(b.id); });
      index.forEach(push);
      const out = [];
      ids.forEach(function (id) {
        if (readRaw(K_DELETED(id)) === '1') return;
        let item = null;
        const raw = readRaw(K_ITEM(id));
        if (raw) {
          try { item = cleanItem(JSON.parse(raw), id); } catch (e) { item = null; }
        }
        if (!item && BUILTIN_MAP.has(id)) item = deepClone(BUILTIN_MAP.get(id));
        if (!item) return;
        item.id = id;
        item.enabled = readRaw(K_ENABLED(id)) !== '0';
        item.isBuiltin = BUILTIN_MAP.has(id);
        out.push(item);
      });
      return out;
    }

    // DOM references (the script sits at the end of the body).
    function $(id) { return document.getElementById(id); }
    const grid = $('bentoGrid');
    const statusLine = $('statusLine');
    const arrangeBtn = $('arrangeBtn');
    const arrangeBar = $('arrangeBar');
    const resetAllBtn = $('resetAllBtn');
    const installBtn = $('installBtn');
    const importBtn = $('importBtn');
    const themeBtn = $('themeBtn');
    const metaTheme = $('metaTheme');
    const searchInput = $('searchInput');
    const searchClear = $('searchClear');
    const filterRow = $('filterRow');
    const openGalleryBtn = $('openGalleryBtn');
    const heroCreateBtn = $('heroCreateBtn');
    const installBanner = $('installBanner');
    const installBannerBtn = $('installBannerBtn');
    const installBannerClose = $('installBannerClose');
    const dashboard = $('dashboard');
    const dashDate = $('dashDate');
    const dashRing = $('dashRing');
    const statToday = $('statToday');
    const statTotal = $('statTotal');
    const statTop = $('statTop');
    const recentList = $('recentList');
    const gridTitle = $('gridTitle');
    const gridSub = $('gridSub');
    const clearFilterBtn = $('clearFilterBtn');
    const runPanel = $('runPanel');
    const runClose = $('runClose');
    const runEyebrow = $('runEyebrow');
    const runTitle = $('runTitle');
    const runSteps = $('runSteps');
    const runExtra = $('runExtra');
    const hudRing = $('hudRing');
    const hudOrb = $('hudOrb');
    const hudOrbText = $('hudOrbText');
    const hudProgressBar = $('hudProgressBar');
    const hudOutput = $('hudOutput');
    const runOutputText = $('runOutputText');
    const runCopyBtn = $('runCopyBtn');
    const hudActions = $('hudActions');
    const runAgainAction = $('runAgainAction');
    const runShareAction = $('runShareAction');
    const runCopyAction = $('runCopyAction');
    const timerDock = $('timerDock');
    const dockLabel = $('dockLabel');
    const dockTime = $('dockTime');
    const dockToggle = $('dockToggle');
    const dockStop = $('dockStop');
    const toastRegion = $('toastRegion');
    const sheetBackdrop = $('sheetBackdrop');
    const builderSheet = $('builderSheet');
    const manageSheet = $('manageSheet');
    const importSheet = $('importSheet');
    const importBody = $('importBody');
    const shareSheet = $('shareSheet');
    const shareBody = $('shareBody');
    const gallerySheet = $('gallerySheet');
    const galleryTabs = $('galleryTabs');
    const galleryList = $('galleryList');
    const installSheet = $('installSheet');
    const installBody = $('installBody');
    const inputSheet = $('inputSheet');
    const runtimeForm = $('runtimeForm');
    const inputHeading = $('inputHeading');
    const inputPrompt = $('inputPrompt');
    const runtimeInput = $('runtimeInput');
    const copySheet = $('copySheet');
    const builderForm = $('builderForm');
    const builderHeading = $('builderHeading');
    const fTitle = $('fTitle');
    const fSubtitle = $('fSubtitle');
    const fEmoji = $('fEmoji');
    const iconPicker = $('iconPicker');
    const categoryPicker = $('categoryPicker');
    const sizePicker = $('sizePicker');
    const themePicker = $('themePicker');
    const rtBox = $('runtimeBox');
    const rtSwitch = $('rtSwitch');
    const rtLabel = $('rtLabel');
    const rtPlaceholder = $('rtPlaceholder');
    const tokenBar = $('tokenBar');
    const actionList = $('actionList');
    const addActionBtn = $('addActionBtn');
    const deleteShortcutBtn = $('deleteShortcutBtn');
    const builderError = $('builderError');
    const saveBuilderBtn = $('saveBuilderBtn');
    const manageBody = $('manageBody');
    const copyFallbackText = $('copyFallbackText');
    const copySelectBtn = $('copySelectBtn');
    const nativeLink = $('nativeLink');

    let items = [];
    let arrangeMode = false;
    let manageId = null;
    let manageDeleteArmed = false;
    let activeSheet = null;
    let lastFocused = null;
    let activeTimer = null;
    let tickerId = null;
    let doneAutoTimer = null;
    let isRunning = false;
    let runStepEls = [];
    let runHideTimer = null;
    let draft = null;
    let builderDeleteArmed = false;
    let resetAllArmed = false;
    let deferredInstallPrompt = null;
    let pendingImport = null;
    let prefs = loadPrefs();
    let stats = loadStats();
    let searchQuery = '';
    let activeCategory = 'all';
    let galleryCategory = 'all';
    let currentShareItem = null;
    let pendingRuntimeResolve = null;
    let lastRunResult = '';
    let lastRunResultLtr = false;
    let lastRunItemId = null;
    let lastRunSingle = false;
    let lastFieldEl = null;

    /* ------------------------------ Toasts ------------------------------ */
    function showToast(message, tone) {
      const el = document.createElement('div');
      el.className = 'toast' + (tone ? ' ' + tone : '');
      el.textContent = message;
      toastRegion.appendChild(el);
      while (toastRegion.children.length > 3) toastRegion.firstElementChild.remove();
      const life = tone === 'error' ? 4600 : 2900;
      setTimeout(function () {
        el.style.opacity = '0';
        el.style.transform = 'translateY(-6px)';
        setTimeout(function () { el.remove(); }, 220);
      }, life);
    }

    /* ------------------------------ Tiles ------------------------------- */
    function summaryText(item) {
      if (item.subtitle) return item.subtitle;
      if (item.actions.length > 1) return toFa(item.actions.length) + ' اکشن پشت‌سرهم';
      return ACTION_LABEL[item.actions[0].type] || 'اکشن';
    }
    function inferCategory(item) {
      if (item && item.category && CATEGORY_MAP[item.category]) return item.category;
      const acts = item && Array.isArray(item.actions) ? item.actions : [];
      if (acts.some(function (a) { return a.type === 'webhook'; })) return 'smart';
      if (acts.some(function (a) { return a.type === 'call' || a.type === 'sms' || a.type === 'whatsapp' || a.type === 'telegram' || a.type === 'share'; })) return 'comms';
      if (acts.some(function (a) { return a.type === 'timer' || a.type === 'speak'; })) return 'focus';
      return 'daily';
    }
    function categoryOf(item) {
      return CATEGORY_MAP[inferCategory(item)] || CATEGORIES[0];
    }
    function catBadge(catId) {
      const id = CATEGORY_ICON[catId] ? catId : 'daily';
      return '<i class="cat-badge cat-' + id + '" aria-hidden="true">' + icon(CATEGORY_ICON[id]) + '</i>';
    }
    function catChip(item) {
      const c = categoryOf(item);
      return '<span class="tile-cat">' + catBadge(c.id) + '<em>' + esc(c.label) + '</em></span>';
    }
    function getTimerMeta(item) {
      const action = item && item.actions ? item.actions.find(function (a) { return a.type === 'timer'; }) : null;
      const minutes = Math.round(clampNumber(action ? action.minutes : 25, 1, 180, 25));
      const label = String((action && action.label) || (item && item.title) || 'تایمر').trim() || 'تایمر';
      return { minutes: minutes, label: label };
    }
    function buildTimerDial() {
      let ticks = '';
      for (let i = 0; i < 60; i++) {
        const a = (i * 6) * Math.PI / 180;
        const major = i % 5 === 0;
        const r1 = major ? 76 : 81;
        const r2 = 89;
        const x1 = 100 + r1 * Math.sin(a), y1 = 100 - r1 * Math.cos(a);
        const x2 = 100 + r2 * Math.sin(a), y2 = 100 - r2 * Math.cos(a);
        ticks += '<line class="dial-tick' + (major ? ' major' : '') + '" x1="' + x1.toFixed(2) + '" y1="' + y1.toFixed(2) + '" x2="' + x2.toFixed(2) + '" y2="' + y2.toFixed(2) + '"/>';
      }
      return '<svg class="timer-dial" viewBox="0 0 200 200" aria-hidden="true">' +
        '<circle class="dial-halo" cx="100" cy="100" r="98"/>' +
        '<circle class="dial-bezel" cx="100" cy="100" r="93"/>' +
        '<g class="dial-ticks">' + ticks + '</g>' +
        '<circle class="dial-face" cx="100" cy="100" r="64"/>' +
        '<circle class="dial-core" cx="100" cy="100" r="42"/>' +
        '<circle class="dial-spec" cx="100" cy="100" r="60"/>' +
        '<circle class="ring-track" cx="100" cy="100" r="71" transform="rotate(-90 100 100)"/>' +
        '<circle class="ring-progress" cx="100" cy="100" r="71" transform="rotate(-90 100 100)"/>' +
        '<g class="ring-cap" data-timer-cap transform="translate(100 29)"><circle class="ring-cap-glow" r="10"/><circle class="ring-cap-core" r="3.4"/></g>' +
      '</svg>';
    }
    function renderTile(item) {
      const size = SIZES.indexOf(item.size) >= 0 ? item.size : '1x1';
      const theme = THEMES.indexOf(item.theme) >= 0 ? item.theme : 'indigo';
      const timerOnly = item.actions.length === 1 && item.actions[0].type === 'timer';
      const disabled = !item.enabled;
      const classes = ['tile', 'tile-' + size, 'theme-' + theme, timerOnly ? 'timer-tile' : '', arrangeMode && disabled ? 'is-disabled' : ''].filter(Boolean).join(' ');
      const label = esc(item.title + (item.subtitle ? ' — ' + item.subtitle : ''));
      const deco = size === '2x2' ? '<span class="tile-deco" aria-hidden="true"></span>' : '';
      const disabledBadge = arrangeMode && disabled ? '<span class="tile-state">غیرفعال</span>' : '';
      if (timerOnly) {
        const meta = getTimerMeta(item);
        const tab = arrangeMode ? ' tabindex="-1"' : '';
        const presets = [5, 15, 25, 45].map(function (m) {
          return '<button type="button" data-timer-preset="' + m + '" aria-label="' + esc(toFa(m) + ' دقیقه') + '"' + tab + '>' + toFa(m) + '</button>';
        }).join('');
        const roleAttrs = arrangeMode ? 'role="button" tabindex="0"' : 'role="group"';
        return '<article class="' + classes + '" data-id="' + esc(item.id) + '" data-timer-id="' + esc(item.id) + '" ' + roleAttrs + ' aria-label="' + label + ' — تایمر">' +
          deco +
          '<div class="timer-tile-head">' +
            '<span class="tile-icon">' + iconMarkup(item.icon) + '</span>' +
            '<div class="timer-title"><h3>' + esc(item.title) + '</h3><p>' + esc(item.subtitle || 'تایمر تمرکز') + '</p></div>' +
          '</div>' +
          '<button type="button" class="timer-ring" data-timer-toggle aria-label="شروع یا مکث تایمر"' + tab + '>' +
            buildTimerDial() +
            '<span class="timer-readout" data-timer-readout>' + formatTime(meta.minutes * 60) + '</span>' +
            '<span class="timer-state" data-timer-state>آماده</span>' +
          '</button>' +
          '<div class="timer-controls">' +
            '<button type="button" class="timer-btn solid" data-timer-toggle' + tab + '>' +
              '<span class="tb-ico" aria-hidden="true">' + icon('play', 'ico-play') + icon('pause', 'ico-pause') + '</span>' +
              '<span data-timer-label>شروع</span>' +
            '</button>' +
            '<button type="button" class="timer-btn quiet" data-timer-reset aria-label="بازنشانی تایمر" disabled' + tab + '>' + icon('reset') + '</button>' +
          '</div>' +
          '<div class="timer-presets" data-timer-presets>' + presets + '</div>' +
          disabledBadge +
        '</article>';
      }
      const corner = size === '1x1' ? '' : '<span class="tile-corner" aria-hidden="true">' + icon('arrowLeft') + '</span>';
      return '<article class="' + classes + '" data-id="' + esc(item.id) + '" role="button" tabindex="0" aria-label="' + label + '">' +
        deco +
        '<div class="tile-top"><span class="tile-icon">' + iconMarkup(item.icon) + '</span>' + catChip(item) + '</div>' +
        '<div class="tile-copy"><h3>' + esc(item.title) + '</h3><p>' + esc(summaryText(item)) + '</p></div>' +
        corner + disabledBadge +
      '</article>';
    }
    function renderEmpty(hasShortcuts) {
      if (hasShortcuts) {
        return '<div class="empty-state"><span class="empty-icon">' + icon('sliders') + '</span><strong>شورتکات فعالی نداری</strong><p>از حالت چیدمان فعالش کن یا یک شورتکات تازه بساز.</p><button type="button" class="mini-btn accent" data-empty-arrange>باز کردن چیدمان</button></div>';
      }
      return '<div class="empty-state"><span class="empty-icon">' + icon('plus') + '</span><strong>هنوز شورتکاتی نداری</strong><p>اولین شورتکات یک‌لمسی‌ات را بساز.</p><button type="button" class="mini-btn accent" data-empty-add>ساخت شورتکات</button></div>';
    }
    function renderNoResults() {
      return '<div class="empty-state"><span class="empty-icon">' + icon('search') + '</span><strong>چیزی پیدا نشد</strong><p>عبارت دیگری را امتحان کن یا فیلتر را پاک کن.</p><button type="button" class="mini-btn accent" data-clear-filter>پاک کردن فیلتر</button></div>';
    }
    function matchesQuery(item, q) {
      if (!q) return true;
      const hay = [item.title, item.subtitle, categoryOf(item).label]
        .concat(item.actions.map(function (a) { return ACTION_LABEL[a.type] || ''; }))
        .join(' ').toLowerCase();
      return hay.indexOf(q) >= 0;
    }
    function renderFilters() {
      const enabled = items.filter(function (x) { return x.enabled; });
      const counts = { all: enabled.length };
      CATEGORIES.forEach(function (c) { counts[c.id] = 0; });
      enabled.forEach(function (it) { const id = inferCategory(it); if (counts[id] !== undefined) counts[id] += 1; });
      filterRow.innerHTML = FILTERS.map(function (f) {
        const active = activeCategory === f.id;
        const dot = catBadge(f.id);
        return '<button type="button" class="filter-pill' + (active ? ' is-active' : '') + '" role="tab" aria-selected="' + (active ? 'true' : 'false') + '" data-filter="' + f.id + '">' +
          dot + '<span>' + esc(f.label) + '</span><span class="filter-count">' + toFa(counts[f.id] || 0) + '</span></button>';
      }).join('');
    }
    const RECENT_EMPTY_ART =
      '<svg class="recent-empty-art" viewBox="0 0 240 96" fill="none" aria-hidden="true">' +
        '<defs>' +
          '<linearGradient id="reArtViolet" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#9B8CFF"/><stop offset="1" stop-color="#4E8CFF"/></linearGradient>' +
          '<linearGradient id="reArtCoral" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FF9A6B"/><stop offset="1" stop-color="#FF6B9E"/></linearGradient>' +
          '<linearGradient id="reArtGlass" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFFFFF" stop-opacity=".16"/><stop offset="1" stop-color="#FFFFFF" stop-opacity=".04"/></linearGradient>' +
          '<radialGradient id="reArtGlow" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#8B7CFF" stop-opacity=".42"/><stop offset=".65" stop-color="#5AC8FA" stop-opacity=".12"/><stop offset="1" stop-color="#5AC8FA" stop-opacity="0"/></radialGradient>' +
        '</defs>' +
        '<ellipse cx="120" cy="48" rx="104" ry="42" fill="url(#reArtGlow)"/>' +
        '<path class="re-art-orbit" d="M66 82c26 12 82 12 108 0" stroke="currentColor" stroke-opacity=".28" stroke-width="2" stroke-linecap="round" stroke-dasharray="1 7"/>' +
        '<g class="re-art-tile re-art-tile-a" transform="rotate(-8 54 46)">' +
          '<rect x="24" y="22" width="60" height="48" rx="16" fill="url(#reArtViolet)"/>' +
          '<rect x="26.5" y="24.5" width="55" height="20" rx="10" fill="#fff" opacity=".2"/>' +
          '<rect x="25" y="23" width="58" height="46" rx="15" stroke="#fff" stroke-opacity=".32" stroke-width="1.4"/>' +
          '<path d="M57 32l-11 14h7.5l-1.4 12 11.4-15.4h-7.8L57 32Z" fill="#fff"/>' +
        '</g>' +
        '<g class="re-art-tile re-art-tile-c" transform="rotate(8 186 46)">' +
          '<rect x="156" y="22" width="60" height="48" rx="16" fill="url(#reArtCoral)"/>' +
          '<rect x="158.5" y="24.5" width="55" height="20" rx="10" fill="#fff" opacity=".2"/>' +
          '<rect x="157" y="23" width="58" height="46" rx="15" stroke="#fff" stroke-opacity=".32" stroke-width="1.4"/>' +
          '<path d="M173 36.5a3 3 0 0 1 3-3h20a3 3 0 0 1 3 3v11a3 3 0 0 1-3 3h-11l-7 5.5V50.5h-2a3 3 0 0 1-3-3v-11Z" fill="#fff" fill-opacity=".92"/>' +
          '<circle cx="180" cy="42" r="1.7" fill="#E8607B"/><circle cx="186.5" cy="42" r="1.7" fill="#E8607B"/><circle cx="193" cy="42" r="1.7" fill="#E8607B"/>' +
        '</g>' +
        '<g class="re-art-orb">' +
          '<circle cx="120" cy="46" r="25" fill="url(#reArtGlass)" stroke="#fff" stroke-opacity=".26" stroke-width="1.4"/>' +
          '<circle cx="120" cy="46" r="25" stroke="#fff" stroke-opacity=".12" stroke-width="5" stroke-dasharray="44 113" stroke-linecap="round" transform="rotate(-90 120 46)"/>' +
          '<path d="M114 37v18l15-9-15-9Z" fill="#fff"/>' +
        '</g>' +
        '<g class="re-art-sparks" fill="#fff">' +
          '<circle cx="104" cy="14" r="2.2" opacity=".75"/>' +
          '<circle cx="140" cy="16" r="1.4" opacity=".5"/>' +
          '<circle cx="120" cy="8" r="1.2" opacity=".4"/>' +
          '<path d="M86 14l1.2 2.6L90 17.8l-2.8 1.2L86 21.6l-1.2-2.6L82 17.8l2.8-1.2L86 14Z" opacity=".65"/>' +
          '<path d="M153 8l.9 2 2 .9-2 .9-.9 2-.9-2-2-.9 2-.9.9-2Z" opacity=".55"/>' +
        '</g>' +
      '</svg>';

    function renderDashboard() {
      const today = dateKey(new Date());
      const todayCount = Number(stats.days && stats.days[today]) || 0;
      const total = Number(stats.total) || 0;
      const ringLen = 2 * Math.PI * 50;
      if (dashRing) {
        dashRing.style.strokeDasharray = String(ringLen);
        const prog = Math.min(1, todayCount / 5);
        dashRing.style.strokeDashoffset = String(ringLen * (1 - prog));
      }
      if (statToday) statToday.textContent = toFa(todayCount);
      if (statTotal) statTotal.textContent = toFa(total);
      let topTitle = '—';
      let topId = '';
      let topCount = 0;
      const perId = stats.perId || {};
      Object.keys(perId).forEach(function (k) {
        const p = perId[k];
        const exists = items.some(function (x) { return x.id === k; });
        if (exists && p && Number(p.count) > topCount) {
          topCount = Number(p.count);
          topId = k;
          topTitle = p.title || k;
        }
      });
      const topItem = items.find(function (x) { return x.id === topId; });
      if (statTop) {
        statTop.textContent = topItem ? topItem.title : topTitle;
        statTop.title = statTop.textContent;
      }
      if (dashDate) dashDate.textContent = faFullDate();
      const recent = (stats.recent || []).map(function (r) {
        const it = items.find(function (x) { return x.id === r.id; });
        if (!it) return '';
        const c = categoryOf(it);
        return '<button type="button" class="recent-btn" data-recent-run="' + esc(it.id) + '" aria-label="اجرای دوباره ' + esc(it.title) + '">' +
          '<span class="recent-icon theme-' + esc(it.theme) + '">' + iconMarkup(it.icon) + '</span>' +
          '<span class="recent-copy"><strong>' + esc(it.title) + '</strong><small>' + esc(timeAgo(r.ts)) + ' · ' + esc(c.label) + '</small></span>' +
          '<span class="recent-play" aria-hidden="true">' + icon('play') + '</span>' +
        '</button>';
      }).filter(Boolean).join('');
      recentList.innerHTML = recent || (
        '<div class="recent-empty">' +
          RECENT_EMPTY_ART +
          '<strong>هنوز اجرایی ثبت نشده</strong>' +
          '<span>یکی از کارت‌های پایین را لمس کن تا اینجا برای اجرای دوباره ظاهر شود.</span>' +
        '</div>'
      );
    }
    function renderAll() {
      items = loadItems();
      const enabledItems = items.filter(function (item) { return item.enabled; });
      const enabledCount = enabledItems.length;
      statusLine.textContent = items.length
        ? toFa(enabledCount) + ' شورتکات فعال' + (items.length > enabledCount ? ' از ' + toFa(items.length) : '')
        : 'آمادهٔ ساختن اولین شورتکات';
      arrangeBar.hidden = !arrangeMode;
      arrangeBtn.classList.toggle('is-on', arrangeMode);
      arrangeBtn.setAttribute('aria-pressed', arrangeMode ? 'true' : 'false');
      arrangeBtn.setAttribute('aria-label', arrangeMode ? 'پایان چیدمان' : 'حالت چیدمان');
      arrangeBtn.innerHTML = arrangeMode ? icon('check') : icon('sliders');
      grid.classList.toggle('arranging', arrangeMode);
      renderFilters();
      renderDashboard();

      const q = searchQuery.trim().toLowerCase();
      const filtering = !arrangeMode && (!!q || activeCategory !== 'all');
      let visible;
      if (arrangeMode) visible = items;
      else visible = enabledItems.filter(function (item) {
        return (activeCategory === 'all' || inferCategory(item) === activeCategory) && matchesQuery(item, q);
      });

      dashboard.hidden = arrangeMode || !!q || activeCategory !== 'all';
      clearFilterBtn.hidden = !filtering;

      if (arrangeMode) {
        gridTitle.textContent = 'همه شورتکات‌ها';
        gridSub.textContent = toFa(items.length) + ' شورتکات — حالت چیدمان';
      } else if (q) {
        gridTitle.textContent = 'نتایج جستجو';
        gridSub.textContent = toFa(visible.length) + ' نتیجه برای «' + searchQuery.trim() + '»';
      } else if (activeCategory !== 'all') {
        const cat = CATEGORY_MAP[activeCategory];
        gridTitle.textContent = 'دستهٔ ' + cat.label;
        gridSub.textContent = toFa(visible.length) + ' شورتکات در این دسته';
      } else {
        gridTitle.textContent = 'شورتکات‌ها';
        gridSub.textContent = enabledCount ? toFa(enabledCount) + ' میان‌بر آمادهٔ یک‌لمسی' : '';
      }

      let html = visible.map(renderTile).join('');
      if (!visible.length) html += filtering ? renderNoResults() : renderEmpty(items.length > 0);
      if (!filtering) {
        html += '<button type="button" class="tile-add" data-add-tile><span class="add-plus">' + icon('plus') + '</span><span>' + (arrangeMode ? 'شورتکات جدید' : 'افزودن شورتکات') + '</span></button>';
      }
      grid.innerHTML = html;
      updateTimerUI();
    }

    /* ------------------------------ Timer ------------------------------- */
    let audioContext = null;
    function ensureAudio() {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      try {
        if (!audioContext) audioContext = new AC();
        if (audioContext.state === 'suspended') audioContext.resume().catch(function () {});
        return audioContext;
      } catch (e) { return null; }
    }
    function playChime() {
      const ctx = ensureAudio();
      if (!ctx) return false;
      function run() {
        try {
          const start = ctx.currentTime + 0.02;
          [659.25, 880, 1046.5].forEach(function (freq, i) {
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();
            osc.type = 'sine';
            osc.frequency.value = freq;
            const t0 = start + i * 0.28;
            const t1 = t0 + 0.46;
            gain.gain.setValueAtTime(0.0001, t0);
            gain.gain.exponentialRampToValueAtTime(0.22, t0 + 0.025);
            gain.gain.exponentialRampToValueAtTime(0.0001, t1);
            osc.connect(gain);
            gain.connect(ctx.destination);
            osc.start(t0);
            osc.stop(t1 + 0.03);
          });
        } catch (e) { /* silent fallback: in-page toast still shows */ }
      }
      try {
        if (ctx.state === 'suspended') ctx.resume().then(run).catch(function () {});
        else run();
      } catch (e) { /* ignore */ }
      try { if (navigator.vibrate) navigator.vibrate([160, 80, 160, 80, 220]); } catch (e) { /* ignore */ }
      return true;
    }
    function askNotificationPermission() {
      try {
        if ('Notification' in window && Notification.permission === 'default') {
          const result = Notification.requestPermission();
          if (result && typeof result.catch === 'function') result.catch(function () {});
        }
      } catch (e) { /* not available in this webview */ }
    }
    function saveTimerState() {
      if (!activeTimer) { removeSession(K_TIMER); return; }
      writeSession(K_TIMER, JSON.stringify(activeTimer));
    }
    function loadTimerState() {
      const raw = readSession(K_TIMER);
      if (!raw) return;
      let saved = null;
      try { saved = JSON.parse(raw); } catch (e) { saved = null; }
      if (!saved || typeof saved !== 'object') return;
      const total = Number(saved.totalSec);
      if (!Number.isFinite(total) || total <= 0) return;
      activeTimer = {
        running: !!saved.running,
        endsAt: Number(saved.endsAt) || 0,
        remaining: Number(saved.remaining) || 0,
        totalSec: total,
        label: String(saved.label || 'تایمر'),
        itemId: String(saved.itemId || ''),
        done: !!saved.done
      };
      if (activeTimer.running && activeTimer.endsAt <= Date.now()) {
        activeTimer.running = false;
        activeTimer.done = true;
        activeTimer.remaining = 0;
        activeTimer.endsAt = 0;
        saveTimerState();
        scheduleDoneDismiss(8000);
        setTimeout(function () { showToast('تایمر وقتی برگشتی تمام شده بود.'); }, 250);
      } else if (activeTimer.running) {
        ensureTicker();
      } else if (activeTimer.done) {
        scheduleDoneDismiss(8000);
      }
    }
    function ensureTicker() {
      if (!tickerId) tickerId = setInterval(timerTick, 300);
    }
    function timerTick() {
      if (!activeTimer || !activeTimer.running) return;
      if (activeTimer.endsAt - Date.now() <= 0) finishTimer();
      else updateTimerUI();
    }
    function scheduleDoneDismiss(ms) {
      clearTimeout(doneAutoTimer);
      doneAutoTimer = setTimeout(function () {
        if (activeTimer && activeTimer.done) {
          activeTimer = null;
          saveTimerState();
          updateTimerUI();
        }
      }, ms);
    }
    function startTimer(minutes, label, itemId) {
      const mins = Math.round(clampNumber(minutes, 1, 180, 25));
      const totalSec = mins * 60;
      activeTimer = {
        running: true,
        endsAt: Date.now() + totalSec * 1000,
        remaining: totalSec,
        totalSec: totalSec,
        label: String(label || 'تایمر'),
        itemId: String(itemId || 'quick'),
        done: false
      };
      clearTimeout(doneAutoTimer);
      saveTimerState();
      ensureAudio();
      askNotificationPermission();
      ensureTicker();
      updateTimerUI();
    }
    function pauseTimer() {
      if (!activeTimer || !activeTimer.running) return;
      activeTimer.remaining = Math.max(0, (activeTimer.endsAt - Date.now()) / 1000);
      if (activeTimer.remaining <= 0.05) { finishTimer(); return; }
      activeTimer.running = false;
      activeTimer.endsAt = 0;
      saveTimerState();
      updateTimerUI();
    }
    function resumeTimer() {
      if (!activeTimer || activeTimer.running || activeTimer.done) return;
      const remaining = Number(activeTimer.remaining) || 0;
      if (remaining <= 0.05) {
        startTimer(Math.max(1, Math.round((activeTimer.totalSec || 1500) / 60)), activeTimer.label, activeTimer.itemId);
        return;
      }
      activeTimer.running = true;
      activeTimer.endsAt = Date.now() + remaining * 1000;
      saveTimerState();
      ensureAudio();
      ensureTicker();
      updateTimerUI();
    }
    function notifyTimerDone(label) {
      if (!('Notification' in window) || Notification.permission !== 'granted') return;
      const payload = { body: label || 'وقت تمام شد', icon: 'icon-192.png?v=2.2.2', tag: 'tapcard-timer' };
      if (IS_PWA && navigator.serviceWorker && navigator.serviceWorker.ready) {
        try {
          navigator.serviceWorker.ready.then(function (registration) {
            if (registration && typeof registration.showNotification === 'function') {
              registration.showNotification('تایمر تمام شد', payload).catch(function () {});
            }
          }).catch(function () {});
          return;
        } catch (e) { /* fall through to the classic constructor */ }
      }
      try {
        new Notification('تایمر تمام شد', payload);
      } catch (e) { /* constructor is blocked in some Android webviews; the in-page toast still shows */ }
    }
    function finishTimer() {
      if (!activeTimer || activeTimer.done) return;
      activeTimer.running = false;
      activeTimer.done = true;
      activeTimer.remaining = 0;
      activeTimer.endsAt = 0;
      saveTimerState();
      playChime();
      notifyTimerDone(activeTimer.label || 'وقت تمام شد');
      updateTimerUI();
      showToast('⏰ ' + (activeTimer.label || 'تایمر') + ' تمام شد', 'success');
      scheduleDoneDismiss(20000);
    }
    function resetTimer(itemId, silent) {
      if (!activeTimer) return;
      if (itemId && activeTimer.itemId !== itemId) return;
      clearTimeout(doneAutoTimer);
      activeTimer = null;
      saveTimerState();
      updateTimerUI();
      if (!silent) showToast('تایمر متوقف شد');
    }
    function toggleTimerForItem(item) {
      const meta = getTimerMeta(item);
      if (activeTimer && activeTimer.itemId === item.id && !activeTimer.done) {
        if (activeTimer.running) pauseTimer();
        else resumeTimer();
        return;
      }
      if (activeTimer && activeTimer.running && activeTimer.itemId !== item.id) showToast('تایمر قبلی جایگزین شد.');
      startTimer(meta.minutes, meta.label, item.id);
    }
    function updateTimerDock() {
      if (!activeTimer) { timerDock.hidden = true; return; }
      timerDock.hidden = false;
      const done = !!activeTimer.done;
      const running = !!activeTimer.running;
      const seconds = done ? 0 : (running ? Math.max(0, (activeTimer.endsAt - Date.now()) / 1000) : (Number(activeTimer.remaining) || 0));
      dockTime.textContent = formatTime(seconds);
      dockLabel.textContent = done ? ((activeTimer.label || 'تایمر') + ' تمام شد') : (activeTimer.label || 'تایمر');
      dockToggle.innerHTML = icon(running ? 'pause' : 'play');
      dockToggle.setAttribute('aria-label', done ? 'شروع دوباره' : (running ? 'مکث تایمر' : 'ادامه تایمر'));
    }
    function updateDocumentTitle() {
      if (activeTimer && activeTimer.running) {
        document.title = formatTime(Math.max(0, (activeTimer.endsAt - Date.now()) / 1000)) + ' · ' + BASE_TITLE;
      } else {
        document.title = FULL_TITLE;
      }
    }
    function updateTimerUI() {
      document.querySelectorAll('.timer-tile').forEach(function (tileEl) {
        const item = items.find(function (x) { return x.id === tileEl.dataset.id; });
        if (!item) return;
        if (!(item.actions.length === 1 && item.actions[0].type === 'timer')) return;
        const meta = getTimerMeta(item);
        let seconds = meta.minutes * 60;
        let total = meta.minutes * 60;
        let totalMin = meta.minutes;
        let progress = 1;
        let state = 'آماده';
        let button = 'شروع';
        const mine = activeTimer && activeTimer.itemId === item.id;
        if (mine) {
          total = activeTimer.totalSec || total;
          totalMin = Math.max(1, Math.round(total / 60));
          if (activeTimer.done) {
            seconds = 0; progress = 0; state = 'تمام شد'; button = 'دوباره';
          } else {
            seconds = activeTimer.running ? Math.max(0, (activeTimer.endsAt - Date.now()) / 1000) : (Number(activeTimer.remaining) || 0);
            progress = total > 0 ? Math.min(1, Math.max(0, seconds / total)) : 0;
            state = activeTimer.running ? 'در حال تمرکز' : 'متوقف';
            button = activeTimer.running ? 'مکث' : 'ادامه';
          }
        }
        const readout = tileEl.querySelector('[data-timer-readout]');
        if (readout) readout.textContent = formatTime(seconds);
        const stateEl = tileEl.querySelector('[data-timer-state]');
        if (stateEl) stateEl.textContent = state;
        tileEl.querySelectorAll('[data-timer-label]').forEach(function (btn) { btn.textContent = button; });
        tileEl.querySelectorAll('.timer-ring').forEach(function (btn) { btn.setAttribute('aria-label', button + ' تایمر ' + item.title); });
        const ring = tileEl.querySelector('.ring-progress');
        if (ring) {
          const radius = Number(ring.getAttribute('r')) || 71;
          const circumference = 2 * Math.PI * radius;
          ring.style.strokeDasharray = String(circumference);
          ring.style.strokeDashoffset = String(circumference * (1 - progress));
        }
        const cap = tileEl.querySelector('[data-timer-cap]');
        if (cap) {
          const theta = (1 - progress) * Math.PI * 2;
          cap.setAttribute('transform', 'translate(' + (100 + 71 * Math.sin(theta)).toFixed(2) + ' ' + (100 - 71 * Math.cos(theta)).toFixed(2) + ')');
          cap.style.opacity = progress > 0.004 ? '1' : '0';
        }
        const ticks = tileEl.querySelectorAll('.dial-tick');
        if (ticks.length) {
          const lit = Math.round(progress * ticks.length);
          for (let ti = 0; ti < ticks.length; ti++) ticks[ti].classList.toggle('on', ti >= ticks.length - lit);
        }
        const resetBtn = tileEl.querySelector('[data-timer-reset]');
        if (resetBtn) resetBtn.disabled = !mine;
        tileEl.classList.toggle('is-running', !!(mine && activeTimer && activeTimer.running));
        tileEl.classList.toggle('is-paused', !!(mine && activeTimer && !activeTimer.running && !activeTimer.done));
        tileEl.classList.toggle('is-done', !!(mine && activeTimer.done));
        tileEl.querySelectorAll('[data-timer-preset]').forEach(function (btn) {
          btn.setAttribute('aria-pressed', Number(btn.dataset.timerPreset) === totalMin ? 'true' : 'false');
        });
      });
      updateTimerDock();
      updateDocumentTitle();
    }

    /* ------------------------------- Sheets ------------------------------ */
    function openSheet(sheet) {
      if (!activeSheet) {
        const focused = document.activeElement;
        lastFocused = focused && focused !== document.body ? focused : null;
      } else if (activeSheet !== sheet) {
        activeSheet.hidden = true;
      }
      activeSheet = sheet;
      sheet.hidden = false;
      sheetBackdrop.hidden = false;
      document.body.classList.add('sheet-open');
    }
    function closeSheets() {
      if (activeSheet === inputSheet && pendingRuntimeResolve) {
        const resolvePending = pendingRuntimeResolve;
        pendingRuntimeResolve = null;
        resolvePending(null);
      }
      [builderSheet, manageSheet, importSheet, shareSheet, gallerySheet, installSheet, inputSheet, copySheet].forEach(function (sheet) { sheet.hidden = true; });
      sheetBackdrop.hidden = true;
      document.body.classList.remove('sheet-open');
      if (activeSheet === manageSheet) { manageId = null; manageDeleteArmed = false; }
      if (activeSheet === builderSheet) { draft = null; builderDeleteArmed = false; lastFieldEl = null; }
      if (activeSheet === importSheet) pendingImport = null;
      if (activeSheet === shareSheet) currentShareItem = null;
      activeSheet = null;
      if (lastFocused && document.contains(lastFocused)) {
        try { lastFocused.focus({ preventScroll: true }); } catch (e) { try { lastFocused.focus(); } catch (e2) {} }
      }
      lastFocused = null;
    }

    /* ------------------------------ Builder ------------------------------ */
    function actionField(label, control) {
      return '<label class="action-field"><span>' + label + '</span>' + control + '</label>';
    }
    function actionInput(field, value, type, placeholder, extra) {
      return '<input type="' + (type || 'text') + '" data-field="' + field + '" value="' + esc(value === null || value === undefined ? '' : value) + '" placeholder="' + esc(placeholder || '') + '" ' + (extra || '') + '>';
    }
    function actionTextarea(field, value, placeholder) {
      return '<textarea data-field="' + field + '" placeholder="' + esc(placeholder || '') + '">' + esc(value === null || value === undefined ? '' : value) + '</textarea>';
    }
    function renderActionFields(a) {
      switch (a.type) {
        case 'copy':
          return actionField('متن برای کپی', actionTextarea('text', a.text, 'مثلاً شماره کارت، آدرس یا یک متن آماده...'));
        case 'open':
          return actionField('نشانی وب یا اپلیکیشن', actionInput('url', a.url, 'text', 'https://example.com یا tg://...', 'class="ltr" inputmode="url"'));
        case 'call':
          return actionField('شماره تماس', actionInput('phone', a.phone, 'tel', '+98 912 123 4567', 'class="ltr" inputmode="tel"'));
        case 'sms':
          return actionField('شماره (خالی = انتخاب مخاطب در اپ پیامک)', actionInput('phone', a.phone, 'tel', '+98 912 123 4567', 'class="ltr" inputmode="tel"')) +
            actionField('متن پیامک', actionTextarea('text', a.text, 'متن پیامک...'));
        case 'whatsapp':
          return actionField('شماره واتساپ (خالی = انتخاب مخاطب)', actionInput('phone', a.phone, 'tel', '+98 912 123 4567', 'class="ltr" inputmode="tel"')) +
            actionField('متن پیام', actionTextarea('text', a.text, 'سلام 👋'));
        case 'telegram':
          return actionField('نام کاربری یا شمارهٔ تلگرام (خالی = انتخاب مخاطب)', actionInput('username', a.username, 'text', '@username / +989121234567', 'class="ltr" inputmode="text"')) +
            actionField('متن پیام', actionTextarea('text', a.text, 'سلام 👋'));
        case 'timer':
          return actionField('مدت به دقیقه (۱ تا ۱۸۰)', actionInput('minutes', a.minutes, 'number', '25', 'min="1" max="180" step="1" inputmode="numeric"')) +
            actionField('نام تایمر (اختیاری)', actionInput('label', a.label, 'text', 'مثلاً: تمرکز'));
        case 'webhook': {
          let html = actionField('نشانی وب‌هوک', actionInput('url', a.url, 'text', 'https://example.com/hook', 'class="ltr" inputmode="url"'));
          html += actionField('متد', '<select data-field="method" class="ltr">' + ['GET', 'POST', 'PUT', 'PATCH'].map(function (m) {
            return '<option value="' + m + '"' + (a.method === m ? ' selected' : '') + '>' + m + '</option>';
          }).join('') + '</select>');
          html += actionField('متن درخواست (Body)', actionTextarea('body', a.body, 'برای POST/PUT/PATCH...'));
          html += '<details class="advanced-fields"><summary>سربرگ‌های سفارشی (JSON، اختیاری)</summary>' + actionField('Headers', actionTextarea('headers', a.headers, '{"Authorization":"Bearer …"}')) + '</details>';
          if (IS_PWA) {
            html += '<label class="check-row"><input type="checkbox" data-field="noCors"' + (a.noCors ? ' checked' : '') + '><span>ارسال بدون خواندن پاسخ (برای وب‌هوک‌های بدون CORS؛ فقط GET/POST)</span></label>';
          }
          return html;
        }
        case 'share':
          return actionField('متنی که به اشتراک گذاشته می‌شود', actionTextarea('text', a.text, 'متن...'));
        case 'speak':
          return actionField('متنی که خوانده می‌شود', actionTextarea('text', a.text, 'متن...'));
        case 'location':
          return '<div class="action-info">موقعیت فعلی گرفته می‌شود و لینک نقشه در متغیر <strong>{{location}}</strong> قرار می‌گیرد. اگر اجازه موقعیت ندهی، بقیه اکشن‌ها با متن «موقعیت در دسترس نیست» ادامه پیدا می‌کنند.</div>';
        default:
          return '';
      }
    }
    function renderActionCard(a, index, total) {
      const options = ACTION_TYPES.map(function (t) {
        return '<option value="' + t.type + '"' + (a.type === t.type ? ' selected' : '') + '>' + t.label + '</option>';
      }).join('');
      const typeIcon = ACTION_ICON[a.type] || 'bolt';
      return '<div class="action-card" data-action-index="' + index + '">' +
        '<div class="step-rail" aria-hidden="true"><span class="step-num">' + toFa(index + 1) + '</span><span class="step-line"></span></div>' +
        '<div class="step-main">' +
          '<div class="action-head">' +
            '<span class="step-type-icon" aria-hidden="true">' + icon(typeIcon, '', { duo: true }) + '</span>' +
            '<select class="action-type" data-field="type" aria-label="نوع اکشن">' + options + '</select>' +
            '<div class="action-tools">' +
              '<button type="button" class="tool-btn" data-action-up aria-label="انتقال به بالا" title="بالا"' + (index === 0 ? ' disabled' : '') + '>' + icon('chevronUp') + '</button>' +
              '<button type="button" class="tool-btn" data-action-down aria-label="انتقال به پایین" title="پایین"' + (index === total - 1 ? ' disabled' : '') + '>' + icon('chevronDown') + '</button>' +
              '<button type="button" class="tool-btn" data-action-duplicate aria-label="تکثیر اکشن" title="تکثیر">' + icon('duplicate') + '</button>' +
              '<button type="button" class="tool-btn test" data-action-test aria-label="تست این اکشن" title="تست این اکشن">' + icon('play') + '</button>' +
              '<button type="button" class="tool-btn danger" data-action-remove aria-label="حذف اکشن" title="حذف">' + icon('trash') + '</button>' +
            '</div>' +
          '</div>' +
          '<div class="action-fields">' + renderActionFields(a) + '</div>' +
        '</div>' +
      '</div>';
    }
    function renderActionList() {
      if (!draft) return;
      if (!draft.actions.length) {
        actionList.innerHTML = '<div class="action-info">هنوز اکشنی نداری؛ با دکمه «افزودن اکشن» شروع کن.</div>';
        return;
      }
      actionList.innerHTML = draft.actions.map(function (a, i) { return renderActionCard(a, i, draft.actions.length); }).join('');
    }
    function renderIconPicker() {
      if (!draft) return;
      const named = ICON_PICKER.map(function (name) {
        const selected = draft.icon === name;
        return '<button type="button" class="icon-opt' + (selected ? ' is-selected' : '') + '" data-icon-choice="' + name + '" aria-label="' + esc(ICON_LABELS[name] || name) + '" aria-pressed="' + selected + '">' + icon(name, '', { duo: true }) + '</button>';
      }).join('');
      const emojis = EMOJI_PICKER.map(function (e) {
        const selected = draft.icon === e;
        return '<button type="button" class="icon-opt emoji-opt' + (selected ? ' is-selected' : '') + '" data-icon-choice="' + e + '" aria-label="ایموجی ' + esc(e) + '" aria-pressed="' + selected + '">' + e + '</button>';
      }).join('');
      iconPicker.innerHTML = named + emojis;
    }
    function renderSizePicker() {
      if (!draft) return;
      sizePicker.innerHTML = SIZE_OPTIONS.map(function (o) {
        const selected = draft.size === o.id;
        return '<button type="button" class="size-opt' + (selected ? ' is-selected' : '') + '" data-size-choice="' + o.id + '" aria-pressed="' + selected + '"><span class="vis vis-' + o.id + '"></span><span>' + o.label + ' · ' + o.hint + '</span></button>';
      }).join('');
    }
    function renderThemePicker() {
      if (!draft) return;
      themePicker.innerHTML = THEMES.map(function (id) {
        const selected = draft.theme === id;
        return '<button type="button" class="swatch' + (selected ? ' is-selected' : '') + '" style="background:' + THEME_SAMPLE[id] + '" data-theme-choice="' + id + '" aria-label="' + esc(THEME_LABELS[id]) + '" title="' + esc(THEME_LABELS[id]) + '" aria-pressed="' + selected + '"></button>';
      }).join('');
    }
    function renderCategoryPicker() {
      if (!draft) return;
      categoryPicker.innerHTML = CATEGORIES.map(function (c) {
        const selected = draft.category === c.id;
        return '<button type="button" class="size-opt cat-opt' + (selected ? ' is-selected' : '') + '" data-cat-choice="' + c.id + '" aria-pressed="' + selected + '>' + catBadge(c.id) + '<span>' + esc(c.label) + '</span></button>';
      }).join('');
    }
    function openBuilder(existing) {
      let base;
      if (existing) {
        base = {
          id: existing.id || null,
          title: existing.title || '',
          subtitle: existing.subtitle || '',
          icon: existing.icon || 'bolt',
          size: existing.size || '1x1',
          theme: existing.theme || 'indigo',
          category: inferCategory(existing),
          runtimeInput: existing.runtimeInput ? deepClone(existing.runtimeInput) : { enabled: false, label: '', placeholder: '' },
          actions: deepClone(existing.actions || []),
          isBuiltin: !!existing.isBuiltin,
          galleryId: existing.galleryId || ''
        };
      } else {
        base = { id: null, title: '', subtitle: '', icon: 'bolt', size: '1x1', theme: 'indigo', category: 'daily', runtimeInput: { enabled: false, label: '', placeholder: '' }, actions: [defaultAction('copy')], isBuiltin: false, galleryId: '' };
      }
      closeSheets();
      disarmResetAll();
      draft = base;
      builderDeleteArmed = false;
      lastFieldEl = null;
      builderHeading.textContent = existing ? 'ویرایش شورتکات' : 'شورتکات جدید';
      saveBuilderBtn.textContent = existing ? 'ذخیره تغییرات' : 'ساخت شورتکات';
      deleteShortcutBtn.hidden = !existing;
      deleteShortcutBtn.textContent = 'حذف';
      deleteShortcutBtn.classList.remove('is-armed');
      fTitle.value = draft.title;
      fSubtitle.value = draft.subtitle;
      fEmoji.value = ICONS[draft.icon] ? '' : draft.icon;
      rtSwitch.setAttribute('aria-checked', draft.runtimeInput.enabled ? 'true' : 'false');
      rtBox.classList.toggle('is-off', !draft.runtimeInput.enabled);
      rtLabel.value = draft.runtimeInput.label || '';
      rtPlaceholder.value = draft.runtimeInput.placeholder || '';
      builderError.hidden = true;
      builderError.textContent = '';
      renderIconPicker();
      renderCategoryPicker();
      renderSizePicker();
      renderThemePicker();
      renderActionList();
      const builderBody = builderSheet.querySelector('.sheet-body');
      if (builderBody) builderBody.scrollTop = 0;
      openSheet(builderSheet);
      setTimeout(function () { try { fTitle.focus({ preventScroll: true }); fTitle.select(); } catch (e) {} }, 90);
    }
    function showBuilderError(message) {
      builderError.textContent = message;
      builderError.hidden = false;
      try { builderError.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); } catch (e) {}
    }
    function validateActionList(actions) {
      if (!Array.isArray(actions) || !actions.length) return 'حداقل یک اکشن به شورتکات اضافه کن.';
      if (actions.length > 12) return 'تعداد اکشن‌ها نباید بیشتر از ۱۲ باشد.';
      for (let i = 0; i < actions.length; i++) {
        const a = actions[i];
        if (!a || !ACTION_LABEL[a.type]) return 'اکشن ' + toFa(i + 1) + ': نوع اکشن پشتیبانی نمی‌شود.';
        const prefix = 'اکشن ' + toFa(i + 1) + ': ';
        if (a.type === 'copy' && !String(a.text || '').trim()) return prefix + 'متن کپی را وارد کن.';
        if (a.type === 'open') {
          if (!String(a.url || '').trim()) return prefix + 'نشانی وب یا اپلیکیشن را وارد کن.';
          try { normalizeExternalUrl(a.url); } catch (e) { return prefix + (e.message || 'نشانی معتبر نیست.'); }
        }
        if (a.type === 'call') {
          if (normalizePhone(a.phone).replace(/\D/g, '').length < 3) return prefix + 'شماره تماس معتبر نیست.';
        }
        if (a.type === 'sms' || a.type === 'whatsapp') {
          if (String(a.phone || '').trim() && normalizePhone(a.phone).replace(/\D/g, '').length < 3) return prefix + 'شماره واردشده معتبر نیست.';
        }
        if (a.type === 'telegram' && String(a.username || '').trim() && !isValidTelegramTarget(a.username)) {
          return prefix + 'نام کاربری یا شمارهٔ تلگرام معتبر نیست.';
        }
        if (a.type === 'timer') {
          const minutes = Number(normalizeDigits(a.minutes));
          if (!Number.isFinite(minutes) || minutes < 1 || minutes > 180) return prefix + 'مدت تایمر باید بین ۱ تا ۱۸۰ دقیقه باشد.';
        }
        if (a.type === 'webhook') {
          const url = String(a.url || '').trim();
          if (!/^https?:\/\//i.test(url)) return prefix + 'نشانی وب‌هوک باید با http:// یا https:// شروع شود.';
          try { new URL(url); } catch (e) { return prefix + 'نشانی وب‌هوک معتبر نیست.'; }
          if (a.headers && String(a.headers).trim()) {
            try {
              const parsed = JSON.parse(a.headers);
              if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) throw new Error('bad');
            } catch (e) { return prefix + 'سربرگ‌ها باید JSON معتبر باشند، مثل {"Authorization":"Bearer …"}'; }
          }
        }
        if ((a.type === 'share' || a.type === 'speak') && !String(a.text || '').trim()) return prefix + 'متن را وارد کن.';
      }
      return '';
    }
    function validateDraft() {
      if (!draft) return 'شورتکات پیدا نشد.';
      const title = fTitle.value.trim();
      if (!title) return 'برای شورتکات یک عنوان کوتاه بنویس.';
      if (title.length > 32) return 'عنوان باید حداکثر ۳۲ کاراکتر باشد.';
      return validateActionList(draft.actions);
    }
    function saveBuilder() {
      if (!draft) return;
      const title = fTitle.value.trim().slice(0, 32);
      const subtitle = fSubtitle.value.trim().slice(0, 44);
      const emoji = fEmoji.value.trim();
      if (emoji) draft.icon = emoji.slice(0, 8);
      if (!draft.icon || !String(draft.icon).trim()) draft.icon = 'bolt';
      draft.title = title;
      draft.subtitle = subtitle;
      const problem = validateDraft();
      if (problem) { showBuilderError(problem); return; }
      const isNew = !draft.id;
      const id = draft.id || uid('c_');
      const actions = draft.actions.map(function (raw) {
        const a = cleanAction(raw);
        if (a) delete a.requiredEdit;
        return a;
      }).filter(Boolean);
      const runtimeInput = {
        enabled: rtSwitch.getAttribute('aria-checked') === 'true',
        label: rtLabel.value.trim().slice(0, 40),
        placeholder: rtPlaceholder.value.trim().slice(0, 60)
      };
      const saved = { title: title, subtitle: subtitle, icon: draft.icon, size: draft.size, theme: draft.theme, category: draft.category, actions: actions };
      if (runtimeInput.enabled) saved.runtimeInput = runtimeInput;
      if (draft.galleryId) saved.galleryId = draft.galleryId;
      writeJSON(K_ITEM(id), saved);
      if (!draft.isBuiltin) {
        const rawIndex = readJSON(K_INDEX, []);
        const index = Array.isArray(rawIndex) ? rawIndex : [];
        if (index.indexOf(id) < 0) writeJSON(K_INDEX, index.concat(id));
      }
      if (isNew) {
        const ids = loadItems().map(function (item) { return item.id; });
        if (ids.indexOf(id) < 0) ids.push(id);
        writeJSON(K_ORDER, ids);
      }
      closeSheets();
      renderAll();
      showToast(isNew ? 'شورتکات ساخته شد' : 'تغییرات ذخیره شد', 'success');
    }
    /* -------------------------- Gallery / share -------------------------- */
    function chainPreviewHtml(actions) {
      const parts = [];
      (actions || []).forEach(function (a, i) {
        if (i > 0) parts.push('<span class="chain-arrow" aria-hidden="true">' + icon('chevronLeft') + '</span>');
        parts.push('<span class="chain-node">' + icon(ACTION_ICON[a.type] || 'bolt') + '<em>' + esc(ACTION_LABEL[a.type] || 'اکشن') + '</em></span>');
      });
      return '<div class="chain-preview">' + parts.join('') + '</div>';
    }
    function galleryCardHtml(g) {
      const cat = CATEGORY_MAP[g.category] || CATEGORIES[0];
      const added = items.some(function (x) { return x.galleryId === g.gid; });
      const sizeOpt = SIZE_OPTIONS.find(function (s) { return s.id === g.size; });
      const sizeLabel = sizeOpt ? sizeOpt.label : 'کوچک';
      const rt = g.runtimeInput && g.runtimeInput.enabled ? '<span class="g-runtime">' + icon('edit') + ' با ورودی هنگام اجرا</span>' : '';
      return '<article class="g-card" data-gallery-id="' + esc(g.gid) + '">' +
        '<div class="g-preview theme-' + esc(g.theme) + '">' +
          '<span class="g-size">' + esc(sizeLabel) + '</span>' +
          '<span class="g-icon">' + iconMarkup(g.icon) + '</span>' +
          '<div class="g-preview-copy"><h3>' + esc(g.title) + '</h3><p>' + esc(g.subtitle || '') + '</p></div>' +
        '</div>' +
        '<div class="g-meta"><span class="g-cat">' + catBadge(cat.id) + esc(cat.label) + '</span>' + rt + '</div>' +
        chainPreviewHtml(g.actions) +
        '<div class="g-actions"><button type="button" class="g-add' + (added ? ' is-added' : '') + '" data-gallery-add="' + esc(g.gid) + '">' + icon(added ? 'check' : 'plus') + '<span>' + (added ? 'افزوده شد · دوباره اضافه کن' : 'افزودن به برد') + '</span></button></div>' +
      '</article>';
    }
    function renderGallery() {
      if (!galleryTabs || !galleryList) return;
      const counts = { all: GALLERY.length };
      CATEGORIES.forEach(function (c) { counts[c.id] = 0; });
      GALLERY.forEach(function (g) { if (counts[g.category] !== undefined) counts[g.category] += 1; });
      galleryTabs.innerHTML = FILTERS.map(function (f) {
        const active = galleryCategory === f.id;
        const dot = catBadge(f.id);
        return '<button type="button" class="filter-pill' + (active ? ' is-active' : '') + '" role="tab" aria-selected="' + (active ? 'true' : 'false') + '" data-gallery-filter="' + f.id + '">' + dot + '<span>' + esc(f.label) + '</span><span class="filter-count">' + toFa(counts[f.id] || 0) + '</span></button>';
      }).join('');
      const list = GALLERY.filter(function (g) { return galleryCategory === 'all' || g.category === galleryCategory; });
      galleryList.innerHTML = list.map(galleryCardHtml).join('');
    }
    function openGallery() {
      hideRunPanel();
      disarmResetAll();
      renderGallery();
      openSheet(gallerySheet);
      const scroller = gallerySheet.querySelector('.sheet-body');
      if (scroller) scroller.scrollTop = 0;
    }
    function addGalleryItem(gid) {
      const g = GALLERY_MAP.get(gid);
      if (!g) return;
      const id = uid('c_');
      const actions = (g.actions || []).map(function (raw) {
        const a = cleanAction(raw);
        if (a) delete a.requiredEdit;
        return a;
      }).filter(Boolean);
      const problem = validateActionList(actions);
      if (problem) { showToast(problem, 'error'); return; }
      const saved = { title: g.title, subtitle: g.subtitle || '', icon: g.icon || 'bolt', size: g.size || '2x1', theme: g.theme || 'indigo', category: g.category || 'daily', actions: actions, galleryId: g.gid };
      if (g.runtimeInput && g.runtimeInput.enabled) saved.runtimeInput = { enabled: true, label: g.runtimeInput.label || '', placeholder: g.runtimeInput.placeholder || '' };
      writeJSON(K_ITEM(id), saved);
      const rawIndex = readJSON(K_INDEX, []);
      const index = Array.isArray(rawIndex) ? rawIndex : [];
      if (index.indexOf(id) < 0) index.push(id);
      writeJSON(K_INDEX, index);
      writeJSON(K_ORDER, loadItems().map(function (x) { return x.id; }));
      activeCategory = 'all';
      searchQuery = '';
      searchInput.value = '';
      const spot = searchInput.closest('.spotlight');
      if (spot) spot.classList.remove('has-value');
      searchClear.hidden = true;
      renderAll();
      renderGallery();
      showToast('«' + g.title + '» به برد اضافه شد ✓', 'success');
    }

    function buildQrSvg(text) {
      if (typeof qrcode !== 'function') return '';
      try {
        if (!qrcode.__bentoUtf8) {
          qrcode.stringToBytes = function (s) {
            if (typeof TextEncoder !== 'undefined') return Array.prototype.slice.call(new TextEncoder().encode(s));
            const bytes = [];
            for (let i = 0; i < s.length; i += 1) bytes.push(s.charCodeAt(i) & 0xff);
            return bytes;
          };
          qrcode.__bentoUtf8 = true;
        }
        const qr = qrcode(0, 'L');
        qr.addData(text);
        qr.make();
        const count = qr.getModuleCount();
        const quiet = 4;
        const total = count + quiet * 2;
        let d = '';
        for (let r = 0; r < count; r++) {
          let c = 0;
          while (c < count) {
            if (!qr.isDark(r, c)) { c++; continue; }
            let run = 1;
            while (c + run < count && qr.isDark(r, c + run)) run++;
            d += 'M' + (c + quiet) + ' ' + (r + quiet) + 'h' + run + 'v1h-' + run + 'z';
            c += run;
          }
        }
        return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + total + ' ' + total + '" role="img" aria-label="کد QR اشتراک شورتکات" shape-rendering="crispEdges"><rect width="' + total + '" height="' + total + '" fill="#FFFFFF"/><path d="' + d + '" fill="#0B0C12"/></svg>';
      } catch (e) { return ''; }
    }
    function openShareSheet(item) {
      if (!item) return;
      let url = '';
      let error = '';
      try { url = buildShareUrl(item); } catch (e) { error = e && e.message ? e.message : 'ساخت لینک ممکن نشد.'; }
      hideRunPanel();
      disarmResetAll();
      currentShareItem = item;
      const cat = categoryOf(item);
      const rt = item.runtimeInput && item.runtimeInput.enabled ? '<div class="g-meta" style="margin-top:8px"><span class="g-runtime">' + icon('edit') + ' با ورودی هنگام اجرا</span></div>' : '';
      let html = '<div class="share-preview theme-' + esc(item.theme || 'indigo') + '">' +
        '<span class="g-icon">' + iconMarkup(item.icon) + '</span>' +
        '<div class="g-preview-copy"><h3>' + esc(item.title) + '</h3><p>' + esc(item.subtitle || summaryText(item)) + '</p>' +
          '<div class="manage-preview-sub">' + catBadge(cat.id) + '<span>' + esc(cat.label) + '</span></div>' +
        '</div>' +
      '</div>';
      html += '<div class="share-chain"><span class="share-chain-label">مراحل اجرای این شورتکات</span>' + chainPreviewHtml(item.actions) + '</div>' + rt;
      if (error) {
        html += '<div class="form-error" style="margin-top:12px">' + esc(error) + '</div>';
      } else {
        const qrSvg = buildQrSvg(url);
        html += '<div class="qr-wrap">' +
          (qrSvg ? '<div class="qr-frame">' + qrSvg + '</div><span class="qr-caption">با دوربین گوشی اسکن کن تا شورتکات مستقیم باز شود</span>'
                 : '<div class="qr-fallback">لینک این شورتکات برای QR کمی بلند است؛ از دکمهٔ کپی لینک استفاده کن.</div>') +
        '</div>';
        html += '<div class="share-link-box"><input type="text" id="shareUrlInput" readonly value="' + esc(url) + '" aria-label="لینک اشتراک شورتکات"><button type="button" class="share-link-copy" data-share-copy-link aria-label="کپی لینک">' + icon('copy') + '</button></div>';
        html += '<div class="share-actions">' +
          '<button type="button" class="btn primary" data-share-native>' + icon('share') + ' ارسال به دوستان</button>' +
          '<button type="button" class="btn secondary" data-share-copy-link>' + icon('copy') + ' کپی لینک</button>' +
          '<button type="button" class="btn secondary" data-share-copy-json>' + icon('clipboard') + ' کپی کد JSON</button>' +
        '</div>';
      }
      html += '<p class="hint share-note">دوستت با باز کردن لینک یا اسکن QR، شورتکات را می‌بیند و با یک لمس به تَپ‌کارت خودش اضافه می‌کند.</p>';
      shareBody.innerHTML = html;
      openSheet(shareSheet);
      const scroller = shareSheet.querySelector('.sheet-body');
      if (scroller) scroller.scrollTop = 0;
    }

    /* --------------------------- Install guide --------------------------- */
    function isStandalone() {
      return (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches) || window.navigator.standalone === true;
    }
    function installStepsHtml() {
      const ua = navigator.userAgent || '';
      const isAndroid = /Android/i.test(ua);
      const isIOS = /iPhone|iPad|iPod/i.test(ua);
      let steps;
      if (isIOS) {
        steps = [
          'تَپ‌کارت را در <strong>Safari</strong> باز کن.',
          'روی دکمهٔ <strong>اشتراک‌گذاری</strong> (مربع با فلش رو به بالا) بزن.',
          'گزینهٔ <strong>Add to Home Screen / افزودن به صفحهٔ اصلی</strong> را انتخاب کن.',
          'نام «تَپ‌کارت» را تأیید کن؛ آیکون روی صفحهٔ اصلی ظاهر می‌شود.'
        ];
      } else if (isAndroid) {
        steps = [
          'اگر دکمهٔ نصب در بالای صفحه فعال است، همان را بزن؛ وگرنه منوی <strong>⋮</strong> مرورگر Chrome را باز کن.',
          'گزینهٔ <strong>Install app / نصب برنامه</strong> یا <strong>Add to Home screen / افزودن به صفحهٔ اصلی</strong> را بزن.',
          'در پنجرهٔ تأیید، <strong>Install / نصب</strong> را بزن.',
          'تَپ‌کارت مثل یک اپ واقعی باز می‌شود؛ حتی بدون اینترنت و روی صفحهٔ اصلی.'
        ];
      } else {
        steps = [
          'در مرورگر Chrome یا Edge، آیکون نصب در نوار آدرس را بزن یا منوی مرورگر را باز کن.',
          'گزینهٔ <strong>Install app / نصب برنامه</strong> را انتخاب کن.',
          'برای دوستانت هم لینک همین صفحه را بفرست تا روی گوشی نصبش کنند.'
        ];
      }
      return steps.map(function (s, i) {
        return '<div class="install-step"><span class="install-step-num">' + toFa(i + 1) + '</span><span>' + s + '</span></div>';
      }).join('');
    }
    function renderInstallGuide() {
      if (!installBody) return;
      let html = '';
      if (isStandalone()) {
        html += '<div class="install-status"><span class="install-status-icon">' + icon('check') + '</span><span>تَپ‌کارت روی همین دستگاه نصب شده و در حالت اپ اجرا می‌شود.</span></div>';
      } else if (deferredInstallPrompt) {
        html += '<div class="install-status"><span class="install-status-icon">' + icon('download') + '</span><span>مرورگر آمادهٔ نصب است؛ با یک لمس تَپ‌کارت را روی گوشی نصب کن.</span></div>';
        html += '<div class="install-actions" style="margin-bottom:14px"><button type="button" class="btn primary" data-install-native>' + icon('download') + ' نصب فوری تَپ‌کارت</button></div>';
      } else {
        html += '<div class="install-status"><span class="install-status-icon">' + icon('smartphone') + '</span><span>برای نصب، فقط چند قدم ساده در مرورگر گوشی مانده.</span></div>';
      }
      html += '<div class="install-steps">' + installStepsHtml() + '</div>';
      html += '<div class="install-actions">' +
        '<button type="button" class="btn secondary" data-install-copy-link>' + icon('copy') + ' کپی لینک تَپ‌کارت برای دوستان</button>' +
        '<button type="button" class="btn secondary" data-close-sheet>بستن</button>' +
      '</div>';
      installBody.innerHTML = html;
    }
    function openInstallGuide() {
      hideRunPanel();
      disarmResetAll();
      renderInstallGuide();
      openSheet(installSheet);
      const scroller = installSheet.querySelector('.sheet-body');
      if (scroller) scroller.scrollTop = 0;
    }
    function triggerInstallPrompt() {
      if (!deferredInstallPrompt) { openInstallGuide(); return; }
      const promptEvent = deferredInstallPrompt;
      deferredInstallPrompt = null;
      installBtn.hidden = true;
      if (installBanner) installBanner.hidden = true;
      try {
        const p = promptEvent.prompt();
        Promise.resolve(p).then(function () { return promptEvent.userChoice; }).then(function () {
          if (activeSheet === installSheet) renderInstallGuide();
        }).catch(function () {});
      } catch (e) { /* ignored */ }
    }

    /* --------------------------- Runtime input --------------------------- */
    function askRuntimeInput(item) {
      return new Promise(function (resolve) {
        if (pendingRuntimeResolve) {
          const oldResolve = pendingRuntimeResolve;
          pendingRuntimeResolve = null;
          oldResolve(null);
        }
        closeSheets();
        pendingRuntimeResolve = resolve;
        const rt = item.runtimeInput || {};
        inputHeading.textContent = item.title || 'ورودی هنگام اجرا';
        inputPrompt.textContent = rt.label || 'مقدار ورودی را وارد کن';
        runtimeInput.value = rt.placeholder || '';
        runtimeInput.placeholder = rt.placeholder || 'مثلاً: ۱۰۰';
        openSheet(inputSheet);
        setTimeout(function () {
          try { runtimeInput.focus({ preventScroll: true }); runtimeInput.select(); } catch (e) {}
        }, 130);
      });
    }
    function finishRuntimeInput(value) {
      if (!pendingRuntimeResolve) return;
      const resolve = pendingRuntimeResolve;
      pendingRuntimeResolve = null;
      if (activeSheet === inputSheet) {
        inputSheet.hidden = true;
        sheetBackdrop.hidden = true;
        document.body.classList.remove('sheet-open');
        activeSheet = null;
      }
      resolve(value);
    }

    /* -------------------------- Export / import -------------------------- */
    function exportPayload(item) {
      const problem = validateActionList(item.actions);
      if (problem) throw new Error(problem);
      const actions = item.actions.map(function (raw) {
        const a = cleanAction(raw);
        if (a) delete a.requiredEdit;
        return a;
      }).filter(Boolean);
      const shortcut = {
        title: item.title,
        subtitle: item.subtitle || '',
        icon: item.icon || 'bolt',
        size: item.size || '1x1',
        theme: item.theme || 'indigo',
        category: inferCategory(item),
        actions: actions
      };
      if (item.runtimeInput && item.runtimeInput.enabled) {
        shortcut.runtimeInput = { enabled: true, label: item.runtimeInput.label || '', placeholder: item.runtimeInput.placeholder || '' };
      }
      return {
        app: 'bento-shortcuts',
        v: 1,
        shortcut: shortcut
      };
    }
    function utf8ToBase64(text) {
      let binary = '';
      if (typeof TextEncoder !== 'undefined') {
        const bytes = new TextEncoder().encode(text);
        for (let i = 0; i < bytes.length; i += 0x8000) {
          binary += String.fromCharCode.apply(null, bytes.subarray(i, i + 0x8000));
        }
      } else {
        binary = unescape(encodeURIComponent(text));
      }
      return btoa(binary);
    }
    function base64ToUtf8(b64) {
      const binary = atob(b64);
      if (typeof TextDecoder !== 'undefined') {
        const bytes = new Uint8Array(binary.length);
        for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
        return new TextDecoder().decode(bytes);
      }
      return decodeURIComponent(escape(binary));
    }
    function encodeSharePayload(payload) {
      return utf8ToBase64(JSON.stringify(payload)).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
    }
    function decodeSharePayload(value) {
      const raw = String(value || '').trim().replace(/-/g, '+').replace(/_/g, '/');
      const pad = raw.length % 4 ? '='.repeat(4 - (raw.length % 4)) : '';
      return base64ToUtf8(raw + pad);
    }
    function buildShareUrl(item) {
      const payload = exportPayload(item);
      const base = String(location.href || '').split('#')[0];
      return base + '#shortcut=' + encodeSharePayload(payload);
    }
    function parseImportItem(input) {
      let value = String(input === null || input === undefined ? '' : input).trim();
      if (!value) throw new Error('کد یا لینک شورتکات را وارد کن.');
      let marker = value.indexOf('#shortcut=');
      if (marker < 0 && value.indexOf('%23shortcut=') >= 0) {
        try {
          const decoded = decodeURIComponent(value);
          marker = decoded.indexOf('#shortcut=');
          if (marker >= 0) value = decoded;
        } catch (e) { /* not a percent-encoded link */ }
      }
      if (marker >= 0) value = value.slice(marker + 10);
      else if (value.indexOf('shortcut=') === 0) value = value.slice(9);
      value = value.split('&')[0].trim();
      if (!value) throw new Error('لینک شورتکات کد اشتراک ندارد.');
      let obj = null;
      if (value.charAt(0) === '{' || value.charAt(0) === '[') {
        try { obj = JSON.parse(value); } catch (e) { throw new Error('کد JSON شورتکات معتبر نیست.'); }
      } else {
        try { obj = JSON.parse(decodeSharePayload(value)); }
        catch (e) {
          try { obj = JSON.parse(decodeURIComponent(value)); }
          catch (e2) { throw new Error('کد یا لینک شورتکات معتبر نیست.'); }
        }
      }
      if (Array.isArray(obj)) {
        if (obj.length !== 1) throw new Error('فقط یک شورتکات را می‌توان وارد کرد.');
        obj = obj[0];
      }
      if (!obj || typeof obj !== 'object') throw new Error('اطلاعات شورتکات معتبر نیست.');
      if (obj.app && obj.app !== 'bento-shortcuts') throw new Error('این فایل مربوط به تَپ‌کارت نیست.');
      const raw = obj.shortcut && typeof obj.shortcut === 'object' ? obj.shortcut : obj;
      const item = cleanItem(raw, null);
      if (!item) throw new Error('اطلاعات شورتکات کامل نیست.');
      const problem = validateActionList(item.actions);
      if (problem) throw new Error('شورتکات معتبر نیست — ' + problem);
      return item;
    }
    async function copyShortcutJson(item) {
      let json;
      try { json = JSON.stringify(exportPayload(item)); } catch (e) { showToast(e.message, 'error'); return; }
      const ok = await copyText(json);
      if (ok) showToast('کد شورتکات کپی شد؛ برای دوستت بفرست.', 'success');
      else openCopyFallback(json);
    }
    async function shareShortcutLink(item) {
      let url;
      try { url = buildShareUrl(item); } catch (e) { showToast(e.message, 'error'); return; }
      if (navigator.share) {
        try {
          await navigator.share({
            title: 'شورتکات ' + item.title + ' از تَپ‌کارت',
            text: 'این شورتکات را در تَپ‌کارت باز کن و با یک لمس اضافه کن:',
            url: url
          });
          return;
        } catch (err) {
          if (err && err.name === 'AbortError') return;
        }
      }
      const ok = await copyText(url);
      if (ok) showToast('لینک شورتکات کپی شد؛ برای دوستت بفرست.', 'success');
      else openCopyFallback(url);
    }
    function importActionSummary(item) {
      return item.actions.map(function (a) { return ACTION_LABEL[a.type] || 'اکشن'; }).join('، ');
    }
    function renderImportInput(prefill, errorMessage) {
      pendingImport = null;
      importBody.innerHTML = '<p class="hint" style="margin-top:0">اگر دوستت لینک شورتکات را فرستاده، فقط بازش کن؛ پیش‌نمایش خودکار می‌آید. یا کد JSON / لینک <code>#shortcut=...</code> را اینجا بچسبان.</p>' +
        '<textarea class="copy-textarea" id="importText" placeholder="کد JSON یا لینک شورتکات..." style="min-height:130px;margin-top:10px"></textarea>' +
        '<div class="form-error" id="importError" role="alert"' + (errorMessage ? '' : ' hidden') + '>' + esc(errorMessage || '') + '</div>' +
        '<div class="copy-actions"><button class="btn primary" type="button" data-import-parse>بررسی و پیش‌نمایش</button><button class="btn secondary" type="button" data-close-sheet>بستن</button></div>';
      const ta = importBody.querySelector('#importText');
      if (ta) ta.value = prefill || '';
    }
    function renderImportPreview(item) {
      pendingImport = item;
      const cat = categoryOf(item);
      importBody.innerHTML = '<div class="share-preview theme-' + esc(item.theme || 'indigo') + '"><span class="g-icon">' + iconMarkup(item.icon) + '</span><div class="g-preview-copy"><h3>' + esc(item.title) + '</h3><p>' + esc(item.subtitle || summaryText(item)) + '</p><div class="manage-preview-sub">' + catBadge(cat.id) + '<span>' + esc(cat.label) + '</span></div></div></div>' +
        '<div class="share-chain"><span class="share-chain-label">مراحل این شورتکات</span>' + chainPreviewHtml(item.actions) + '</div>' +
        (item.runtimeInput && item.runtimeInput.enabled ? '<div class="g-meta" style="margin-top:8px"><span class="g-runtime">' + icon('edit') + ' با ورودی هنگام اجرا</span></div>' : '') +
        '<p class="hint" style="margin:10px 0 4px">این شورتکات به انتهای گرید اضافه می‌شود؛ بعداً می‌توانی ویرایش، غیرفعال یا حذفش کنی.</p>' +
        '<div class="copy-actions import-preview-actions"><button class="btn primary" type="button" data-import-confirm>افزودن به شورتکات‌ها</button><button class="btn secondary" type="button" data-import-back>بازگشت</button></div>';
    }
    function tryPreviewImport(text) {
      try {
        const item = parseImportItem(text);
        pendingImport = item;
        renderImportPreview(item);
      } catch (err) {
        pendingImport = null;
        renderImportInput(text, err && err.message ? err.message : 'شورتکات معتبر نیست.');
      }
    }
    function openImportSheet(prefill, autoParse) {
      hideRunPanel();
      closeSheets();
      disarmResetAll();
      if (autoParse && prefill) tryPreviewImport(prefill);
      else renderImportInput(prefill || '', '');
      openSheet(importSheet);
      const scroller = importSheet.querySelector('.sheet-body');
      if (scroller) scroller.scrollTop = 0;
    }
    function confirmImport() {
      if (!pendingImport) { showToast('اول یک شورتکات معتبر را بررسی کن.', 'error'); return; }
      const problem = validateActionList(pendingImport.actions);
      if (problem) { showToast(problem, 'error'); return; }
      const id = uid('c_');
      const item = cleanItem(pendingImport, id);
      if (!item) { showToast('شورتکات معتبر نیست.', 'error'); return; }
      const actions = item.actions.map(function (raw) {
        const a = cleanAction(raw);
        if (a) delete a.requiredEdit;
        return a;
      }).filter(Boolean);
      const saved = { title: item.title, subtitle: item.subtitle, icon: item.icon, size: item.size, theme: item.theme, category: inferCategory(item), actions: actions };
      if (item.runtimeInput && item.runtimeInput.enabled) saved.runtimeInput = item.runtimeInput;
      writeJSON(K_ITEM(id), saved);
      const rawIndex = readJSON(K_INDEX, []);
      const index = Array.isArray(rawIndex) ? rawIndex : [];
      if (index.indexOf(id) < 0) index.push(id);
      writeJSON(K_INDEX, index);
      writeJSON(K_ORDER, loadItems().map(function (x) { return x.id; }));
      pendingImport = null;
      closeSheets();
      renderAll();
      showToast('شورتکات به تَپ‌کارت اضافه شد', 'success');
    }
    function handleHashImport() {
      const href = String(location.href || '');
      if (href.indexOf('#shortcut=') < 0) return;
      let item = null;
      let error = '';
      try { item = parseImportItem(href); } catch (err) { error = err && err.message ? err.message : 'لینک شورتکات معتبر نیست.'; }
      try {
        if (window.history && typeof window.history.replaceState === 'function') {
          window.history.replaceState(null, '', location.pathname + (location.search || ''));
        }
      } catch (err) { /* some webviews do not allow history edits */ }
      if (!item) { showToast(error, 'error'); return; }
      hideRunPanel();
      closeSheets();
      pendingImport = item;
      renderImportPreview(item);
      openSheet(importSheet);
    }

    function deleteShortcut(id) {
      if (!id) return;
      if (BUILTIN_MAP.has(id)) {
        writeRaw(K_DELETED(id), '1');
        removeRaw(K_ITEM(id));
      } else {
        removeRaw(K_ITEM(id));
        const rawIndex = readJSON(K_INDEX, []);
        const index = Array.isArray(rawIndex) ? rawIndex : [];
        writeJSON(K_INDEX, index.filter(function (x) { return x !== id; }));
      }
      removeRaw(K_ENABLED(id));
      if (activeTimer && activeTimer.itemId === id) resetTimer(id, true);
      items = loadItems();
      writeJSON(K_ORDER, items.map(function (item) { return item.id; }));
      manageId = null;
      manageDeleteArmed = false;
      builderDeleteArmed = false;
      closeSheets();
      renderAll();
      showToast('شورتکات حذف شد');
    }

    /* ------------------------------ Manage ------------------------------- */
    function renderManage() {
      if (!manageId) { closeSheets(); return; }
      const item = items.find(function (x) { return x.id === manageId; });
      if (!item) { closeSheets(); return; }
      const index = items.findIndex(function (x) { return x.id === manageId; });
      const last = items.length - 1;
      const cat = categoryOf(item);
      let html = '<div class="manage-preview theme-' + esc(item.theme || 'indigo') + '">' +
        '<span class="preview-icon">' + iconMarkup(item.icon) + '</span>' +
        '<div><h3>' + esc(item.title) + '</h3><p>' + esc(summaryText(item)) + '</p>' +
        '<div class="manage-preview-sub">' + catBadge(cat.id) + '<span>' + esc(cat.label) + '</span>' +
        (item.runtimeInput && item.runtimeInput.enabled ? '<span>· با ورودی هنگام اجرا</span>' : '') + '</div></div>' +
      '</div>';
      html += '<div class="manage-row">' +
        '<div class="manage-row-copy"><strong>فعال باشد</strong><p>در حالت عادی نمایش داده شود.</p></div>' +
        '<button class="switch" type="button" role="switch" aria-checked="' + (item.enabled ? 'true' : 'false') + '" aria-label="فعال یا غیرفعال کردن شورتکات" data-manage-toggle></button>' +
      '</div>';
      html += '<div class="manage-row">' +
        '<div class="manage-row-copy"><strong>ترتیب</strong><p>جای کارت را در گرید عوض کن.</p></div>' +
        '<div class="order-btns">' +
          '<button class="order-btn" type="button" data-manage-move="-1"' + (index <= 0 ? ' disabled' : '') + '>' + icon('chevronRight') + ' قبلی</button>' +
          '<button class="order-btn" type="button" data-manage-move="1"' + (index >= last ? ' disabled' : '') + '>بعدی ' + icon('chevronLeft') + '</button>' +
        '</div>' +
      '</div>';
      html += '<div class="manage-actions">' +
        '<button class="btn primary" type="button" data-manage-edit>' + icon('edit') + ' ویرایش شورتکات</button>' +
        (IS_PWA ? '<button class="btn secondary" type="button" data-manage-share>' + icon('share') + ' کارت اشتراک + QR با دوستان</button>' : '') +
        '<button class="btn secondary" type="button" data-manage-copy-json>' + icon('copy') + ' کپی کد شورتکات (JSON)</button>' +
        '<button class="btn danger-ghost" type="button" data-manage-delete>حذف شورتکات</button>' +
      '</div>';
      if (IS_PWA) {
        html += '<p class="hint">دوستت با باز کردن لینک، همین کارت را می‌بیند و با یک لمس به تَپ‌کارت اضافه می‌کند.</p>';
      } else {
        html += '<p class="hint">برای فرستادن به دوستان، نسخه PWA تَپ‌کارت را با آن‌ها به اشتراک بگذار و این کد را در «ورود شورتکات» بچسبان.</p>';
      }
      if (manageDeleteArmed) {
        html += '<div class="delete-confirm"><p>این شورتکات از دستگاه حذف شود؟ ' + (item.isBuiltin ? 'شورتکات پیش‌فرض با «بازنشانی همه» برمی‌گردد.' : 'این کار قابل برگشت نیست.') + '</p>' +
          '<div class="confirm-btns"><button class="btn danger" type="button" data-manage-delete-confirm>بله، حذف کن</button><button class="btn secondary" type="button" data-manage-cancel-delete>انصراف</button></div></div>';
      }
      manageBody.innerHTML = html;
    }
    function openManage(id) {
      const item = items.find(function (x) { return x.id === id; });
      if (!item) return;
      disarmResetAll();
      hideRunPanel();
      manageId = id;
      manageDeleteArmed = false;
      renderManage();
      const manageScroller = manageSheet.querySelector('.sheet-body');
      if (manageScroller) manageScroller.scrollTop = 0;
      openSheet(manageSheet);
    }
    function moveShortcut(id, delta) {
      const ids = items.map(function (item) { return item.id; });
      const from = ids.indexOf(id);
      const to = from + delta;
      if (from < 0 || to < 0 || to >= ids.length) return;
      const tmp = ids[from];
      ids[from] = ids[to];
      ids[to] = tmp;
      writeJSON(K_ORDER, ids);
      items = loadItems();
      renderAll();
      renderManage();
    }

    /* --------------------------- Reset / arrange ------------------------- */
    function disarmResetAll() {
      resetAllArmed = false;
      resetAllBtn.classList.remove('is-armed');
      resetAllBtn.textContent = 'بازنشانی همه';
    }
    function resetAllShortcuts() {
      const keys = [];
      try {
        for (let i = 0; i < localStorage.length; i++) {
          const key = localStorage.key(i);
          if (key && key.indexOf(PREFIX) === 0) keys.push(key);
        }
      } catch (e) { /* ignore */ }
      keys.forEach(removeRaw);
      Array.from(mem.keys()).forEach(function (key) { if (key.indexOf(PREFIX) === 0) mem.delete(key); });
      clearTimeout(doneAutoTimer);
      activeTimer = null;
      saveTimerState();
      arrangeMode = false;
      manageId = null;
      closeSheets();
      renderAll();
      showToast('همه شورتکات‌ها به حالت اولیه برگشتند', 'success');
    }
    function toggleArrange() {
      arrangeMode = !arrangeMode;
      disarmResetAll();
      if (arrangeMode) hideRunPanel();
      renderAll();
      if (arrangeMode) showToast('روی هر کارت بزن تا مدیریت، جابه‌جایی یا فعال‌سازی‌اش را انجام بدهی.');
    }

    /* ------------------------------ Actions ------------------------------ */
    function interpolate(template, ctx) {
      let out = String(template === null || template === undefined ? '' : template).replace(/\{\{\s*([a-zA-Z0-9_]+)\s*\}\}/g, function (match, key) {
        if (contextValue(key, ctx) !== undefined) return contextValue(key, ctx);
        return '';
      });
      out = out.replace(/\{(clipboard|time|date|location|input|title|webhook|latitude|longitude)\}/g, function (match, key) {
        const value = contextValue(key, ctx);
        return value === undefined ? match : value;
      });
      return out;
    }
    function contextValue(key, ctx) {
      if (ctx && ctx[key] !== undefined && ctx[key] !== null) return String(ctx[key]);
      if (key === 'time') return currentTimeText();
      if (key === 'date') return currentDateText();
      return undefined;
    }
    function normalizePhone(raw) {
      let value = normalizeDigits(raw).replace(/[^\d+]/g, '');
      if (value.indexOf('+') > 0) value = value.replace(/\+/g, '');
      return value;
    }
    function cleanTelegramRaw(raw) {
      let value = normalizeDigits(raw).trim();
      if (!value) return '';
      value = value.replace(/^https?:\/\/(?:www\.)?(?:t\.me|telegram\.me)\//i, '').replace(/^tg:\/\/resolve\?domain=/i, '');
      return value.replace(/[?#].*$/, '').replace(/^@+/, '').replace(/\/+$/, '');
    }
    function normalizeTelegramTarget(raw) {
      const value = cleanTelegramRaw(raw);
      if (!value) return '';
      if (/^[+\d][\d\s\-()]*$/.test(value)) {
        const digits = value.replace(/\D/g, '');
        return digits ? '+' + digits.replace(/^00/, '') : '';
      }
      return value.replace(/[^A-Za-z0-9_]/g, '');
    }
    function isValidTelegramTarget(raw) {
      const value = cleanTelegramRaw(raw);
      if (!value) return true;
      if (/^[+\d][\d\s\-()]*$/.test(value)) return value.replace(/\D/g, '').length >= 5;
      return /^[A-Za-z][A-Za-z0-9_]{2,31}$/.test(value);
    }
    function normalizeExternalUrl(raw) {
      let value = String(raw || '').trim();
      if (!value) throw new Error('نشانی خالی است.');
      if (!/^[a-z][a-z0-9+.-]*:/i.test(value)) value = 'https://' + value;
      const scheme = (value.match(/^([a-z][a-z0-9+.-]*):/i) || [])[1].toLowerCase();
      if (['javascript', 'data', 'file', 'vbscript'].indexOf(scheme) >= 0) throw new Error('این نوع نشانی مجاز نیست.');
      if (scheme === 'http' || scheme === 'https') {
        try { new URL(value); } catch (e) { throw new Error('نشانی معتبر نیست.'); }
      } else if (!value.slice(scheme.length + 1).length) {
        throw new Error('نشانی معتبر نیست.');
      }
      return value;
    }
    function openExternalHref(href) {
      const isHttp = /^https?:/i.test(href);
      nativeLink.href = href;
      nativeLink.target = isHttp ? '_blank' : '_self';
      nativeLink.rel = 'noopener noreferrer';
      try { nativeLink.click(); } catch (e) { /* the fallback link in the panel remains */ }
    }
    function legacyCopy(text) {
      try {
        const ta = document.createElement('textarea');
        ta.value = text;
        ta.setAttribute('readonly', '');
        ta.style.position = 'fixed';
        ta.style.top = '0';
        ta.style.left = '-9999px';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        try { ta.focus({ preventScroll: true }); } catch (e) { ta.focus(); }
        ta.select();
        ta.setSelectionRange(0, ta.value.length);
        let ok = false;
        try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
        ta.remove();
        return ok;
      } catch (e) { return false; }
    }
    async function copyText(text) {
      // On the Pickle mini-app screen the async clipboard API is absent; the PWA build
      // injects window.__bentoClipboardWrite. Everything else uses execCommand and, if
      // that is refused, a selectable text sheet the user can long-press to copy.
      if (typeof window.__bentoClipboardWrite === 'function') {
        try {
          await window.__bentoClipboardWrite(text);
          return true;
        } catch (e) { /* fall through to the WebView-friendly fallback */ }
      }
      return legacyCopy(text);
    }
    function openCopyFallback(text) {
      copyFallbackText.value = text;
      openSheet(copySheet);
      setTimeout(function () {
        try { copyFallbackText.focus(); copyFallbackText.select(); copyFallbackText.setSelectionRange(0, copyFallbackText.value.length); } catch (e) {}
      }, 120);
    }
    function shareText(text, title) {
      return new Promise(function (resolve) {
        if (navigator.share) {
          navigator.share({ title: title, text: text }).then(function () {
            resolve('shared');
          }).catch(function (err) {
            if (err && err.name === 'AbortError') { resolve('aborted'); return; }
            copyText(text).then(function (ok) { resolve(ok ? 'copied' : 'copy-failed'); });
          });
        } else {
          copyText(text).then(function (ok) { resolve(ok ? 'copied' : 'copy-failed'); });
        }
      });
    }
    function speakText(text) {
      if (!('speechSynthesis' in window) || typeof SpeechSynthesisUtterance === 'undefined') return false;
      try {
        const utter = new SpeechSynthesisUtterance(text);
        utter.lang = 'fa-IR';
        utter.rate = 1;
        utter.pitch = 1;
        utter.onerror = function () { showToast('خواندن متن با صدا در این دستگاه ممکن نشد.', 'error'); };
        window.speechSynthesis.cancel();
        window.speechSynthesis.speak(utter);
        return true;
      } catch (e) { return false; }
    }
    function getLocation() {
      return new Promise(function (resolve, reject) {
        if (!navigator.geolocation) { reject(new Error('موقعیت مکانی در این مرورگر پشتیبانی نمی‌شود.')); return; }
        navigator.geolocation.getCurrentPosition(function (pos) {
          resolve({ lat: Number(pos.coords.latitude).toFixed(6), lon: Number(pos.coords.longitude).toFixed(6) });
        }, function (err) {
          let message = 'موقعیت مکانی در دسترس نیست.';
          if (err && err.code === 1) message = 'اجازه موقعیت مکانی داده نشد.';
          else if (err && err.code === 3) message = 'زمان گرفتن موقعیت تمام شد.';
          reject(new Error(message));
        }, { enableHighAccuracy: false, timeout: 10000, maximumAge: 60000 });
      });
    }
    function looksLikeJson(text) {
      const s = String(text || '').trim();
      if (!s || (s.charAt(0) !== '{' && s.charAt(0) !== '[')) return false;
      try { JSON.parse(s); return true; } catch (e) { return false; }
    }
    async function sendWebhook(action, ctx) {
      const url = interpolate(action.url, ctx).trim();
      const method = ['GET', 'POST', 'PUT', 'PATCH'].indexOf(action.method) >= 0 ? action.method : 'POST';
      const body = action.body ? interpolate(action.body, ctx) : '';
      let headers = {};
      if (action.headers && String(action.headers).trim()) {
        try {
          const parsed = JSON.parse(action.headers);
          if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) throw new Error('bad');
          Object.keys(parsed).forEach(function (key) { headers[String(key)] = String(parsed[key]); });
        } catch (e) { throw new Error('سربرگ‌های وب‌هوک JSON معتبر نیستند.'); }
      }
      if (IS_PWA) {
        if (action.noCors) {
          if (method !== 'GET' && method !== 'POST') throw new Error('ارسال بدون خواندن پاسخ فقط با GET یا POST کار می‌کند.');
          const controller = new AbortController();
          const timer = setTimeout(function () { controller.abort(); }, 9000);
          try {
            const opts = { method: method, mode: 'no-cors', signal: controller.signal };
            if (method === 'POST' && body) opts.body = body;
            await fetch(url, opts);
            ctx.webhook = 'ارسال شد';
            return { status: 0, statusText: '', elapsed_ms: 0, preview: '', truncated: false, url: url, method: method, note: 'ارسال شد؛ پاسخ به‌دلیل CORS خوانده نشد' };
          } catch (err) {
            if (err && err.name === 'AbortError') throw new Error('زمان انتظار وب‌هوک تمام شد.');
            throw new Error('ارسال وب‌هوک از مرورگر ناموفق بود.');
          } finally { clearTimeout(timer); }
        }
        const controller = new AbortController();
        const timer = setTimeout(function () { controller.abort(); }, 9500);
        const started = (window.performance && window.performance.now) ? window.performance.now() : Date.now();
        try {
          const opts = { method: method, headers: Object.assign({}, headers), signal: controller.signal };
          if (method !== 'GET' && body) {
            const hasType = Object.keys(opts.headers).some(function (key) { return key.toLowerCase() === 'content-type'; });
            if (!hasType) opts.headers['Content-Type'] = looksLikeJson(body) ? 'application/json' : 'text/plain; charset=utf-8';
            opts.body = body;
          }
          const res = await fetch(url, opts);
          const text = await res.text().catch(function () { return ''; });
          const elapsed = Math.round(((window.performance && window.performance.now) ? window.performance.now() : Date.now()) - started);
          const result = {
            ok: res.ok, status: res.status, statusText: res.statusText || '', elapsed_ms: elapsed,
            preview: text.slice(0, 1500), truncated: text.length > 1500, url: res.url || url, method: method,
            note: toFa(res.status) + ' · ' + toFa(elapsed) + 'ms'
          };
          ctx.webhook = text.slice(0, 300) || String(res.status);
          if (!res.ok) {
            const err = new Error('وب‌هوک با وضعیت ' + toFa(res.status) + ' پاسخ داد.');
            err.webhookResult = result;
            throw err;
          }
          return result;
        } catch (err) {
          if (err && err.webhookResult) throw err;
          if (err && err.name === 'AbortError') throw new Error('زمان انتظار وب‌هوک تمام شد.');
          throw new Error('وب‌هوک از مرورگر ارسال نشد؛ معمولاً سرور CORS را باز نکرده یا اینترنت قطع است. برای وب‌هوک‌های بدون CORS گزینه «ارسال بدون خواندن پاسخ» را روشن کن، یا از نسخه مینی‌اپ استفاده کن.');
        } finally { clearTimeout(timer); }
      }
      const res = await fetch('api/webhook', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ url: url, method: method, body: body, headers: headers })
      });
      const data = await res.json().catch(function () { return { ok: false, error: 'پاسخ نامعتبر از سرور مینی‌اپ.' }; });
      if (!res.ok || data.ok === false) {
        const err = new Error(data.error || 'ارسال وب‌هوک ناموفق بود.');
        if (data && typeof data === 'object' && data.status) err.webhookResult = data;
        throw err;
      }
      const result = {
        ok: true,
        status: data.status,
        statusText: data.statusText || '',
        elapsed_ms: data.elapsed_ms || 0,
        preview: data.preview || '',
        truncated: !!data.truncated,
        url: data.url || url,
        method: data.method || method,
        note: toFa(data.status) + ' · ' + toFa(data.elapsed_ms || 0) + 'ms'
      };
      ctx.webhook = String(data.preview || data.status || '').slice(0, 300);
      return result;
    }

    /* ---------------------------- Run HUD -------------------------------- */
    function hideRunPanel() {
      clearTimeout(runHideTimer);
      runPanel.hidden = true;
      runPanel.classList.remove('is-running', 'is-ok', 'is-err');
      document.body.classList.remove('hud-overlay');
    }
    function setStepState(stepEl, state, note) {
      if (!stepEl) return;
      stepEl.classList.remove('running', 'ok', 'err', 'skip');
      stepEl.classList.add(state);
      const iconEl = stepEl.querySelector('.step-icon');
      if (iconEl) {
        if (state === 'running') iconEl.textContent = '';
        else iconEl.textContent = state === 'ok' ? '✓' : state === 'err' ? '!' : state === 'skip' ? '–' : '';
      }
      const noteEl = stepEl.querySelector('.step-note');
      if (noteEl) noteEl.textContent = note ? ' · ' + note : '';
      if (state === 'running' && stepEl.scrollIntoView) {
        try { stepEl.scrollIntoView({ block: 'nearest' }); } catch (e) {}
      }
    }
    function updateHudProgress(done, total, state) {
      const t = Math.max(1, Number(total) || 1);
      const d = Math.max(0, Math.min(t, Number(done) || 0));
      if (hudProgressBar) hudProgressBar.style.width = (d / t * 100) + '%';
      if (hudOrbText) {
        if (state === 'ok') hudOrbText.textContent = '✓';
        else if (state === 'err') hudOrbText.textContent = '!';
        else hudOrbText.textContent = toFa(d) + '/' + toFa(t);
      }
      if (hudRing) {
        const c = 2 * Math.PI * 19;
        hudRing.style.strokeDasharray = String(c);
        hudRing.style.strokeDashoffset = String(c * (1 - d / t));
      }
    }
    function setHudOutput(text, ltr) {
      const value = String(text === null || text === undefined ? '' : text);
      if (!value.trim()) return;
      lastRunResult = value;
      lastRunResultLtr = !!ltr;
      if (!hudOutput || !runOutputText) return;
      hudOutput.hidden = false;
      runOutputText.textContent = value;
      runOutputText.title = value;
      runOutputText.classList.toggle('is-ltr', !!ltr);
    }
    function openRunPanel(item) {
      clearTimeout(runHideTimer);
      runPanel.hidden = false;
      runPanel.classList.remove('is-ok', 'is-err');
      runPanel.classList.add('is-running');
      runEyebrow.textContent = 'در حال اجرا';
      runTitle.textContent = item.title;
      runSteps.innerHTML = '';
      runExtra.innerHTML = '';
      hudOutput.hidden = true;
      hudActions.hidden = true;
      if (runOutputText) runOutputText.textContent = '';
      lastRunResult = '';
      lastRunResultLtr = false;
      runStepEls = [];
      updateHudProgress(0, item.actions.length, 'run');
      item.actions.forEach(function (action) {
        const row = document.createElement('div');
        row.className = 'run-step';
        const ic = document.createElement('span');
        ic.className = 'step-icon';
        const body = document.createElement('div');
        body.className = 'step-body';
        const strong = document.createElement('strong');
        strong.textContent = STEP_LABELS[action.type] || 'اکشن';
        const note = document.createElement('span');
        note.className = 'step-note';
        body.appendChild(strong);
        body.appendChild(note);
        row.appendChild(ic);
        row.appendChild(body);
        runSteps.appendChild(row);
        runStepEls.push(row);
      });
    }
    function registerFallbackLink(href, label) {
      const a = document.createElement('a');
      a.className = 'run-link';
      a.href = href;
      a.target = /^https?:/i.test(href) ? '_blank' : '_self';
      a.rel = 'noopener noreferrer';
      a.innerHTML = icon('external') + '<span>' + esc(label) + '</span>';
      runExtra.appendChild(a);
    }
    function addWebhookDetail(result) {
      if (!result) return;
      const details = document.createElement('details');
      details.className = 'run-details';
      const summary = document.createElement('summary');
      summary.textContent = result.status
        ? 'پاسخ وب‌هوک · ' + toFa(result.status) + ' ' + (result.statusText || '')
        : 'نتیجه وب‌هوک';
      const pre = document.createElement('pre');
      let text = result.preview || '';
      if (!text) text = result.error || (result.status ? 'وضعیت ' + toFa(result.status) : 'پاسخی برای نمایش نیست.');
      if (result.truncated) text += '\n… (پاسخ کوتاه شد)';
      pre.textContent = text;
      details.appendChild(summary);
      details.appendChild(pre);
      runExtra.appendChild(details);
    }
    function playRunFeedback(ok) {
      try {
        const ctx = ensureAudio();
        if (ctx) {
          const run = function () {
            try {
              const notes = ok ? [523.25, 659.25, 783.99] : [247, 196];
              const t0 = ctx.currentTime + 0.01;
              notes.forEach(function (freq, i) {
                const osc = ctx.createOscillator();
                const gain = ctx.createGain();
                osc.type = ok ? 'sine' : 'triangle';
                osc.frequency.value = freq;
                const s = t0 + i * (ok ? 0.07 : 0.13);
                const e = s + (ok ? 0.22 : 0.2);
                gain.gain.setValueAtTime(0.0001, s);
                gain.gain.exponentialRampToValueAtTime(ok ? 0.12 : 0.1, s + 0.02);
                gain.gain.exponentialRampToValueAtTime(0.0001, e);
                osc.connect(gain);
                gain.connect(ctx.destination);
                osc.start(s);
                osc.stop(e + 0.03);
              });
            } catch (e) { /* silent */ }
          };
          if (ctx.state === 'suspended') ctx.resume().then(run).catch(function () {});
          else run();
        }
      } catch (e) { /* silent */ }
      try { if (navigator.vibrate) navigator.vibrate(ok ? [35, 40, 70] : [80, 60, 80]); } catch (e) { /* ignore */ }
    }
    function finishRunPanel(failed, skippedAny, single) {
      runPanel.classList.remove('is-running');
      runPanel.classList.add(failed ? 'is-err' : 'is-ok');
      runEyebrow.textContent = failed ? 'متوقف شد' : (skippedAny ? 'انجام شد، با هشدار' : 'انجام شد');
      if (hudActions) {
        hudActions.hidden = false;
        runCopyAction.hidden = !lastRunResult;
        runShareAction.hidden = !lastRunResult;
        runAgainAction.hidden = !!single || !lastRunItemId;
      }
      playRunFeedback(!failed);
      const delay = failed ? 14000 : (single ? 8000 : (lastRunResult || runExtra.children.length ? 12000 : 6500));
      clearTimeout(runHideTimer);
      runHideTimer = setTimeout(hideRunPanel, delay);
    }
    function itemNeedsClipboard(item) {
      return item.actions.some(function (a) {
        const bag = [a.text, a.body, a.url, a.label].filter(Boolean).join(' ');
        return /\{\{\s*clipboard\s*\}\}|\{clipboard\}/.test(bag);
      });
    }
    async function prepareRunContext(item, inputValue) {
      const ctx = {
        title: item.title,
        input: inputValue === null || inputValue === undefined ? '' : String(inputValue),
        clipboard: '',
        location: '',
        webhook: '',
        time: currentTimeText(),
        date: currentDateText()
      };
      if (itemNeedsClipboard(item) && navigator.clipboard && typeof navigator.clipboard.readText === 'function' && window.isSecureContext) {
        try {
          const read = navigator.clipboard.readText();
          const timeout = new Promise(function (resolve) { setTimeout(function () { resolve(''); }, 900); });
          const value = await Promise.race([read.catch(function () { return ''; }), timeout]);
          ctx.clipboard = typeof value === 'string' ? value : '';
        } catch (e) { ctx.clipboard = ''; }
      }
      return ctx;
    }
    async function executeAction(action, ctx, item) {
      switch (action.type) {
        case 'copy': {
          const text = interpolate(action.text, ctx);
          if (!text.trim()) { const err = new Error('متنی برای کپی تنظیم نشده.'); err.needsEdit = true; throw err; }
          const ok = await copyText(text);
          if (!ok) { openCopyFallback(text); throw new Error('کپی خودکار ممکن نشد؛ متن را در پنجره انتخاب و کپی کن.'); }
          ctx.clipboard = text;
          ctx.last = text;
          showToast('در کلیپ‌بورد کپی شد', 'success');
          return { note: 'کپی شد' };
        }
        case 'open': {
          const href = normalizeExternalUrl(interpolate(action.url, ctx));
          ctx.last = href;
          openExternalHref(href);
          registerFallbackLink(href, 'اگر باز نشد، اینجا را لمس کن');
          return { note: 'در حال باز شدن…' };
        }
        case 'call': {
          const phone = normalizePhone(interpolate(action.phone, ctx));
          if (phone.replace(/\D/g, '').length < 3) throw new Error('شماره تماس معتبر نیست.');
          const href = 'tel:' + phone;
          ctx.last = href;
          openExternalHref(href);
          registerFallbackLink(href, 'باز کردن شماره‌گیر');
          return { note: phone };
        }
        case 'sms': {
          const phone = normalizePhone(interpolate(action.phone, ctx));
          const text = interpolate(action.text, ctx);
          let href = 'sms:' + phone;
          if (text) href += '?body=' + encodeURIComponent(text);
          ctx.last = href;
          openExternalHref(href);
          registerFallbackLink(href, 'باز کردن اپ پیامک');
          return { note: phone ? phone : 'انتخاب مخاطب در اپ پیامک' };
        }
        case 'whatsapp': {
          const phone = normalizePhone(interpolate(action.phone, ctx)).replace(/\D/g, '');
          const text = interpolate(action.text, ctx);
          const href = 'https://wa.me/' + (phone || '') + (text ? '?text=' + encodeURIComponent(text) : '');
          ctx.last = href;
          openExternalHref(href);
          registerFallbackLink(href, 'باز کردن واتساپ');
          return { note: 'در حال باز شدن…' };
        }
        case 'telegram': {
          const target = normalizeTelegramTarget(interpolate(action.username, ctx));
          const text = interpolate(action.text, ctx);
          let href = 'https://t.me/';
          if (target) href += target + (text ? '?text=' + encodeURIComponent(text) : '');
          else if (text) href = 'https://t.me/share/url?url=&text=' + encodeURIComponent(text);
          ctx.last = href;
          openExternalHref(href);
          registerFallbackLink(href, 'باز کردن تلگرام');
          return { note: target ? '@' + target : (text ? 'انتخاب مخاطب در تلگرام' : 'باز شدن تلگرام') };
        }
        case 'timer': {
          const minutes = Math.round(clampNumber(action.minutes, 1, 180, 25));
          const label = interpolate(action.label, ctx).trim() || item.title;
          startTimer(minutes, label, item.id);
          ctx.last = toFa(minutes) + ' دقیقه';
          return { note: toFa(minutes) + ' دقیقه' };
        }
        case 'location': {
          const pos = await getLocation();
          const link = 'https://maps.google.com/?q=' + pos.lat + ',' + pos.lon;
          ctx.location = link;
          ctx.latitude = pos.lat;
          ctx.longitude = pos.lon;
          ctx.last = link;
          return { note: 'موقعیت گرفته شد' };
        }
        case 'share': {
          const text = interpolate(action.text, ctx);
          if (!text.trim()) throw new Error('متنی برای اشتراک‌گذاری تنظیم نشده.');
          const result = await shareText(text, item.title);
          if (result === 'aborted') return { skipped: true, note: 'لغو شد' };
          if (result === 'copy-failed') { openCopyFallback(text); throw new Error('اشتراک‌گذاری ممکن نشد؛ متن را در پنجره انتخاب و کپی کن.'); }
          ctx.last = text;
          if (result === 'copied') { ctx.clipboard = text; return { note: 'اشتراک‌گذاری در دسترس نبود؛ کپی شد' }; }
          return { note: 'ارسال شد' };
        }
        case 'speak': {
          const text = interpolate(action.text, ctx);
          if (!text.trim()) throw new Error('متنی برای خواندن تنظیم نشده.');
          if (!speakText(text)) throw new Error('خواندن متن در این مرورگر یا اپ پشتیبانی نمی‌شود.');
          ctx.last = text;
          return { note: 'در حال خواندن…' };
        }
        case 'webhook': {
          const result = await sendWebhook(action, ctx);
          if (result && result.preview) ctx.last = String(result.preview).slice(0, 300);
          else if (result) ctx.last = 'HTTP ' + toFa(result.status || 0);
          return Object.assign({}, result, { webhookResult: result });
        }
        default:
          throw new Error('این اکشن پشتیبانی نمی‌شود.');
      }
    }
    async function executeItem(item, opts) {
      opts = opts || {};
      const record = opts.record !== false;
      const single = !!opts.single;
      isRunning = true;
      let failed = false;
      let skippedAny = false;
      let editAfter = false;
      let doneCount = 0;
      const total = item.actions.length;
      const ctx = await prepareRunContext(item, opts.input);
      try {
        openRunPanel(item);
        for (let i = 0; i < total; i++) {
          const action = item.actions[i];
          const stepEl = runStepEls[i];
          ctx.time = currentTimeText();
          ctx.date = currentDateText();
          setStepState(stepEl, 'running', '');
          try {
            const result = await executeAction(action, ctx, item);
            if (result && result.webhookResult) addWebhookDetail(result.webhookResult);
            doneCount = i + 1;
            if (result && result.skipped) {
              setStepState(stepEl, 'skip', result.note || 'رد شد');
              skippedAny = true;
            } else {
              setStepState(stepEl, 'ok', result && result.note ? result.note : '');
            }
            updateHudProgress(doneCount, total, 'run');
            if (ctx.last) setHudOutput(ctx.last, /^(https?:\/\/|tel:|sms:|mailto:|\/)/i.test(String(ctx.last)));
            await new Promise(function (resolve) { setTimeout(resolve, 200); });
          } catch (err) {
            if (err && err.needsEdit) {
              failed = true;
              editAfter = true;
              setStepState(stepEl, 'err', 'نیاز به ویرایش');
              updateHudProgress(i + 1, total, 'err');
              break;
            }
            if (action.type === 'location') {
              ctx.location = 'موقعیت در دسترس نیست';
              setStepState(stepEl, 'skip', err && err.message ? err.message : 'موقعیت در دسترس نیست');
              skippedAny = true;
              doneCount = i + 1;
              updateHudProgress(doneCount, total, 'run');
              continue;
            }
            if (err && err.webhookResult) addWebhookDetail(err.webhookResult);
            setStepState(stepEl, 'err', err && err.message ? err.message : 'اجرای این مرحله ناموفق بود.');
            updateHudProgress(i + 1, total, 'err');
            failed = true;
            break;
          }
        }
      } finally {
        isRunning = false;
      }
      if (editAfter) { hideRunPanel(); openBuilder(item); return; }
      updateHudProgress(failed ? doneCount : total, total, failed ? 'err' : 'ok');
      finishRunPanel(failed, skippedAny, single);
      if (record) {
        recordRun(item, !failed);
        renderDashboard();
      }
    }
    async function runShortcutById(id) {
      if (isRunning) { showToast('یک شورتکات دیگر در حال اجراست؛ چند لحظه صبر کن.'); return; }
      const item = items.find(function (x) { return x.id === id; });
      if (!item) { showToast('این شورتکات دیگر روی برد نیست.', 'error'); return; }
      const needsEdit = item.actions.some(function (a) { return a.requiredEdit || (a.type === 'copy' && !String(a.text || '').trim()); });
      if (needsEdit) { showToast('برای کپی، متن شورتکات را یک‌بار در ویرایش وارد کن.'); openBuilder(item); return; }
      lastRunItemId = item.id;
      if (item.runtimeInput && item.runtimeInput.enabled) {
        const value = await askRuntimeInput(item);
        if (value === null) return;
        await executeItem(item, { input: value, record: true });
        return;
      }
      await executeItem(item, { record: true });
    }
    function testDraftAction(index) {
      if (!draft) return;
      const raw = draft.actions[index];
      if (!raw) return;
      const a = cleanAction(raw);
      if (!a) { showToast('اطلاعات این اکشن کامل نیست.', 'error'); return; }
      delete a.requiredEdit;
      const problem = validateActionList([a]);
      if (problem) { showToast(problem, 'error'); return; }
      const temp = {
        id: '__test__',
        title: 'تست: ' + (draft.title || ACTION_LABEL[a.type] || 'اکشن'),
        actions: [a],
        theme: draft.theme || 'indigo'
      };
      const inputDefault = (draft.runtimeInput && draft.runtimeInput.placeholder) || '';
      document.body.classList.add('hud-overlay');
      executeItem(temp, { input: inputDefault, record: false, single: true });
    }

    /* ------------------------------- Events ------------------------------ */
    function clearSearchAndFilter() {
      searchQuery = '';
      activeCategory = 'all';
      searchInput.value = '';
      const spot = searchInput.closest('.spotlight');
      if (spot) spot.classList.remove('has-value');
      searchClear.hidden = true;
      renderAll();
    }
    function applyTheme(theme) {
      const t = theme === 'pastel' ? 'pastel' : 'obsidian';
      document.documentElement.setAttribute('data-theme', t);
      if (metaTheme) metaTheme.setAttribute('content', t === 'pastel' ? '#F4F1FF' : '#07080E');
      if (themeBtn) {
        const toLight = t === 'obsidian';
        themeBtn.innerHTML = icon(toLight ? 'sun' : 'moon');
        const label = toLight ? 'رفتن به تم پاستلی روشن' : 'رفتن به تم شبانهٔ اوبسیدین';
        themeBtn.setAttribute('aria-label', label);
        themeBtn.title = label;
        themeBtn.setAttribute('aria-pressed', t === 'pastel' ? 'true' : 'false');
      }
    }
    function toggleTheme() {
      prefs.theme = prefs.theme === 'pastel' ? 'obsidian' : 'pastel';
      savePrefs();
      applyTheme(prefs.theme);
      showToast(prefs.theme === 'pastel' ? 'تم پاستلی روشن فعال شد ☀️' : 'تم شبانهٔ اوبسیدین فعال شد 🌙');
    }
    function insertToken(token) {
      if (!draft || !token) return;
      let el = lastFieldEl;
      if (el && (!document.contains(el) || !actionList.contains(el))) el = null;
      if (!el) {
        const first = actionList.querySelector('textarea, input[type="text"], input:not([type])');
        if (first) el = first;
      }
      if (!el) { showToast('اول داخل یکی از متن‌های اکشن بزن، بعد متغیر را انتخاب کن.'); return; }
      const start = typeof el.selectionStart === 'number' ? el.selectionStart : el.value.length;
      const end = typeof el.selectionEnd === 'number' ? el.selectionEnd : el.value.length;
      el.value = el.value.slice(0, start) + token + el.value.slice(end);
      const pos = start + token.length;
      try { el.focus({ preventScroll: true }); el.setSelectionRange(pos, pos); } catch (e) {}
      el.dispatchEvent(new Event('input', { bubbles: true }));
      showToast('متغیر ' + token + ' درج شد');
    }
    function bindEvents() {
      arrangeBtn.addEventListener('click', toggleArrange);
      themeBtn.addEventListener('click', toggleTheme);
      openGalleryBtn.addEventListener('click', openGallery);
      heroCreateBtn.addEventListener('click', function () { disarmResetAll(); openBuilder(null); });
      importBtn.addEventListener('click', function () { openImportSheet('', false); });
      searchInput.addEventListener('input', function () {
        searchQuery = searchInput.value || '';
        const spot = searchInput.closest('.spotlight');
        if (spot) spot.classList.toggle('has-value', !!searchQuery);
        searchClear.hidden = !searchQuery;
        renderAll();
      });
      searchInput.addEventListener('keydown', function (e) { if (e.key === 'Escape') clearSearchAndFilter(); });
      searchClear.addEventListener('click', function () {
        searchInput.value = '';
        searchQuery = '';
        const spot = searchInput.closest('.spotlight');
        if (spot) spot.classList.remove('has-value');
        searchClear.hidden = true;
        renderAll();
        searchInput.focus();
      });
      filterRow.addEventListener('click', function (e) {
        const btn = e.target.closest('[data-filter]');
        if (!btn) return;
        activeCategory = btn.dataset.filter;
        renderAll();
      });
      clearFilterBtn.addEventListener('click', clearSearchAndFilter);
      dashboard.addEventListener('click', function (e) {
        const btn = e.target.closest('[data-recent-run]');
        if (!btn) return;
        runShortcutById(btn.dataset.recentRun);
      });
      installBtn.addEventListener('click', triggerInstallPrompt);
      installBannerBtn.addEventListener('click', triggerInstallPrompt);
      installBannerClose.addEventListener('click', function () {
        prefs.installBannerDismissed = true;
        savePrefs();
        installBanner.hidden = true;
      });
      galleryTabs.addEventListener('click', function (e) {
        const btn = e.target.closest('[data-gallery-filter]');
        if (!btn) return;
        galleryCategory = btn.dataset.galleryFilter;
        renderGallery();
      });
      galleryList.addEventListener('click', function (e) {
        const btn = e.target.closest('[data-gallery-add]');
        if (!btn) return;
        addGalleryItem(btn.dataset.galleryAdd);
      });
      shareBody.addEventListener('click', async function (e) {
        if (!currentShareItem) return;
        if (e.target.closest('[data-share-copy-link]')) {
          let url = '';
          try { url = buildShareUrl(currentShareItem); } catch (err) { showToast(err.message, 'error'); return; }
          const ok = await copyText(url);
          if (ok) showToast('لینک شورتکات کپی شد؛ برای دوستت بفرست.', 'success');
          else openCopyFallback(url);
          return;
        }
        if (e.target.closest('[data-share-copy-json]')) { copyShortcutJson(currentShareItem); return; }
        if (e.target.closest('[data-share-native]')) {
          let url = '';
          try { url = buildShareUrl(currentShareItem); } catch (err) { showToast(err.message, 'error'); return; }
          if (navigator.share) {
            try {
              await navigator.share({ title: 'شورتکات ' + currentShareItem.title + ' از تَپ‌کارت', text: 'این شورتکات را در تَپ‌کارت باز کن و با یک لمس اضافه کن:', url: url });
              return;
            } catch (err) { if (err && err.name === 'AbortError') return; }
          }
          const ok = await copyText(url);
          if (ok) showToast('لینک شورتکات کپی شد؛ برای دوستت بفرست.', 'success');
          else openCopyFallback(url);
        }
      });
      installBody.addEventListener('click', async function (e) {
        if (e.target.closest('[data-install-native]')) { triggerInstallPrompt(); return; }
        if (e.target.closest('[data-install-copy-link]')) {
          const url = String(location.href || '').split('#')[0];
          const ok = await copyText(url);
          if (ok) showToast('لینک تَپ‌کارت کپی شد؛ برای دوستت بفرست.', 'success');
          else openCopyFallback(url);
        }
      });
      runtimeForm.addEventListener('submit', function (e) {
        e.preventDefault();
        finishRuntimeInput(runtimeInput.value);
      });
      inputSheet.addEventListener('click', function (e) {
        if (e.target.closest('[data-input-cancel]')) { e.preventDefault(); finishRuntimeInput(null); }
      });
      runClose.addEventListener('click', hideRunPanel);
      runCopyBtn.addEventListener('click', async function () {
        if (!lastRunResult) return;
        const ok = await copyText(lastRunResult);
        if (ok) showToast('خروجی کپی شد', 'success');
        else openCopyFallback(lastRunResult);
      });
      runCopyAction.addEventListener('click', async function () {
        if (!lastRunResult) return;
        const ok = await copyText(lastRunResult);
        if (ok) showToast('خروجی کپی شد', 'success');
        else openCopyFallback(lastRunResult);
      });
      runShareAction.addEventListener('click', async function () {
        if (!lastRunResult) return;
        const res = await shareText(lastRunResult, 'خروجی تَپ‌کارت');
        if (res === 'shared') showToast('اشتراک‌گذاری شد', 'success');
        else if (res === 'copied') showToast('متن کپی شد؛ می‌توانی بفرستی.', 'success');
        else if (res === 'copy-failed') openCopyFallback(lastRunResult);
      });
      runAgainAction.addEventListener('click', function () {
        const id = lastRunItemId;
        hideRunPanel();
        if (id) runShortcutById(id);
      });
      importBody.addEventListener('click', function (e) {
        if (e.target.closest('[data-import-parse]')) {
          const ta = importBody.querySelector('#importText');
          tryPreviewImport(ta ? ta.value : '');
          return;
        }
        if (e.target.closest('[data-import-confirm]')) { confirmImport(); return; }
        if (e.target.closest('[data-import-back]')) { renderImportInput('', ''); return; }
      });
      importBody.addEventListener('input', function (e) {
        if (e.target && e.target.id === 'importText') {
          const err = importBody.querySelector('#importError');
          if (err) err.hidden = true;
        }
      });
      window.addEventListener('hashchange', handleHashImport);
      document.addEventListener('keydown', function (e) {
        const t = e.target;
        const typing = t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' || t.tagName === 'SELECT' || t.isContentEditable);
        if (typing || activeSheet) return;
        if (e.key === '/' || ((e.key === 'k' || e.key === 'K') && (e.metaKey || e.ctrlKey))) {
          e.preventDefault();
          searchInput.focus();
        }
      });
      resetAllBtn.addEventListener('click', function () {
        if (!arrangeMode) return;
        if (!resetAllArmed) {
          resetAllArmed = true;
          resetAllBtn.classList.add('is-armed');
          resetAllBtn.textContent = 'مطمئنی؟ بزن';
          return;
        }
        resetAllShortcuts();
      });

      grid.addEventListener('click', function (e) {
        if (e.target.closest('[data-add-tile]')) { disarmResetAll(); openBuilder(null); return; }
        if (e.target.closest('[data-empty-add]')) { disarmResetAll(); openBuilder(null); return; }
        if (e.target.closest('[data-empty-arrange]')) { arrangeMode = true; renderAll(); return; }
        if (e.target.closest('[data-clear-filter]')) { clearSearchAndFilter(); return; }
        const tile = e.target.closest('.tile');
        if (!tile) return;
        const id = tile.dataset.id;
        const item = items.find(function (x) { return x.id === id; });
        if (!item) return;
        if (arrangeMode) { openManage(id); return; }
        const preset = e.target.closest('[data-timer-preset]');
        if (preset) {
          const meta = getTimerMeta(item);
          startTimer(Number(preset.dataset.timerPreset), meta.label, item.id);
          return;
        }
        if (e.target.closest('[data-timer-toggle]')) { toggleTimerForItem(item); return; }
        if (e.target.closest('[data-timer-reset]')) { resetTimer(item.id); return; }
        if (item.actions.length === 1 && item.actions[0].type === 'timer') { toggleTimerForItem(item); return; }
        runShortcutById(id);
      });
      grid.addEventListener('keydown', function (e) {
        if (e.key !== 'Enter' && e.key !== ' ') return;
        const tile = e.target.closest('.tile[role="button"]');
        if (!tile || e.target !== tile) return;
        e.preventDefault();
        if (arrangeMode) { openManage(tile.dataset.id); return; }
        const item = items.find(function (x) { return x.id === tile.dataset.id; });
        if (!item) return;
        if (item.actions.length === 1 && item.actions[0].type === 'timer') toggleTimerForItem(item);
        else runShortcutById(item.id);
      });

      dockToggle.addEventListener('click', function () {
        if (!activeTimer) return;
        if (activeTimer.done) {
          const item = items.find(function (x) { return x.id === activeTimer.itemId; });
          const meta = item ? getTimerMeta(item) : { minutes: Math.max(1, Math.round((activeTimer.totalSec || 1500) / 60)), label: activeTimer.label || 'تایمر' };
          startTimer(meta.minutes, meta.label, activeTimer.itemId || 'quick');
        } else if (activeTimer.running) pauseTimer();
        else resumeTimer();
      });
      dockStop.addEventListener('click', function () {
        if (activeTimer) resetTimer(activeTimer.itemId);
      });

      sheetBackdrop.addEventListener('click', closeSheets);
      document.addEventListener('click', function (e) {
        if (e.target.closest('[data-close-sheet]')) { e.preventDefault(); closeSheets(); }
      });
      document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape') {
          if (activeSheet) closeSheets();
          else if (!runPanel.hidden) hideRunPanel();
        }
      });
      document.addEventListener('visibilitychange', function () {
        if (!document.hidden) { timerTick(); updateTimerUI(); }
      });
      window.addEventListener('storage', function (e) {
        if (e.key && e.key.indexOf(PREFIX) === 0) {
          mem.delete(e.key);
          items = loadItems();
          renderAll();
          if (activeSheet === manageSheet && manageId) renderManage();
        }
      });

      builderForm.addEventListener('submit', function (e) { e.preventDefault(); saveBuilder(); });
      builderForm.addEventListener('input', function () { if (!builderError.hidden) builderError.hidden = true; });
      fEmoji.addEventListener('input', function () {
        if (!draft) return;
        const raw = fEmoji.value.trim();
        if (raw) draft.icon = raw.slice(0, 8);
        else if (!ICONS[draft.icon]) draft.icon = 'bolt';
        renderIconPicker();
      });
      iconPicker.addEventListener('click', function (e) {
        const btn = e.target.closest('[data-icon-choice]');
        if (!btn || !draft) return;
        draft.icon = btn.dataset.iconChoice;
        fEmoji.value = ICONS[draft.icon] ? '' : draft.icon;
        renderIconPicker();
      });
      sizePicker.addEventListener('click', function (e) {
        const btn = e.target.closest('[data-size-choice]');
        if (!btn || !draft) return;
        draft.size = btn.dataset.sizeChoice;
        renderSizePicker();
      });
      themePicker.addEventListener('click', function (e) {
        const btn = e.target.closest('[data-theme-choice]');
        if (!btn || !draft) return;
        draft.theme = btn.dataset.themeChoice;
        renderThemePicker();
      });
      categoryPicker.addEventListener('click', function (e) {
        const btn = e.target.closest('[data-cat-choice]');
        if (!btn || !draft) return;
        draft.category = btn.dataset.catChoice;
        renderCategoryPicker();
      });
      rtSwitch.addEventListener('click', function () {
        if (!draft) return;
        const next = rtSwitch.getAttribute('aria-checked') !== 'true';
        rtSwitch.setAttribute('aria-checked', next ? 'true' : 'false');
        rtBox.classList.toggle('is-off', !next);
        draft.runtimeInput = draft.runtimeInput || { enabled: false, label: '', placeholder: '' };
        draft.runtimeInput.enabled = next;
      });
      rtLabel.addEventListener('input', function () {
        if (!draft) return;
        draft.runtimeInput = draft.runtimeInput || { enabled: false, label: '', placeholder: '' };
        draft.runtimeInput.label = rtLabel.value;
      });
      rtPlaceholder.addEventListener('input', function () {
        if (!draft) return;
        draft.runtimeInput = draft.runtimeInput || { enabled: false, label: '', placeholder: '' };
        draft.runtimeInput.placeholder = rtPlaceholder.value;
      });
      tokenBar.addEventListener('click', function (e) {
        const btn = e.target.closest('[data-token]');
        if (!btn) return;
        insertToken(btn.dataset.token || '');
      });
      actionList.addEventListener('focusin', function (e) {
        const t = e.target;
        if (t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' || t.tagName === 'SELECT')) lastFieldEl = t;
      });
      addActionBtn.addEventListener('click', function () {
        if (!draft) return;
        draft.actions.push(defaultAction('copy'));
        renderActionList();
        const last = actionList.lastElementChild;
        if (last) {
          try { last.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); } catch (e) {}
          const ta = last.querySelector('textarea');
          if (ta) setTimeout(function () { try { ta.focus({ preventScroll: true }); } catch (e) {} }, 140);
        }
      });
      actionList.addEventListener('input', function (e) {
        if (!draft) return;
        const card = e.target.closest('[data-action-index]');
        if (!card || !e.target.dataset.field) return;
        if (e.target.tagName === 'SELECT' || e.target.type === 'checkbox') return;
        const i = Number(card.dataset.actionIndex);
        const a = draft.actions[i];
        if (!a) return;
        const field = e.target.dataset.field;
        if (field === 'minutes') a.minutes = e.target.value;
        else a[field] = e.target.value;
        if (a.type === 'copy') delete a.requiredEdit;
      });
      actionList.addEventListener('change', function (e) {
        if (!draft) return;
        const card = e.target.closest('[data-action-index]');
        if (!card) return;
        const i = Number(card.dataset.actionIndex);
        const a = draft.actions[i];
        if (!a) return;
        const field = e.target.dataset.field;
        if (field === 'type') { draft.actions[i] = defaultAction(e.target.value); renderActionList(); return; }
        if (field === 'noCors') { a.noCors = !!e.target.checked; return; }
        if (field === 'method') { a.method = e.target.value; }
      });
      actionList.addEventListener('click', function (e) {
        if (!draft) return;
        const card = e.target.closest('[data-action-index]');
        if (!card) return;
        const i = Number(card.dataset.actionIndex);
        if (e.target.closest('[data-action-remove]')) { draft.actions.splice(i, 1); renderActionList(); return; }
        if (e.target.closest('[data-action-up]') && i > 0) {
          const tmp = draft.actions[i - 1]; draft.actions[i - 1] = draft.actions[i]; draft.actions[i] = tmp; renderActionList(); return;
        }
        if (e.target.closest('[data-action-down]') && i < draft.actions.length - 1) {
          const tmp = draft.actions[i + 1]; draft.actions[i + 1] = draft.actions[i]; draft.actions[i] = tmp; renderActionList(); return;
        }
        if (e.target.closest('[data-action-duplicate]')) {
          const copy = cleanAction(draft.actions[i]);
          if (copy) { delete copy.requiredEdit; draft.actions.splice(i + 1, 0, copy); renderActionList(); }
          return;
        }
        if (e.target.closest('[data-action-test]')) {
          testDraftAction(i);
          return;
        }
      });
      deleteShortcutBtn.addEventListener('click', function () {
        if (!draft || !draft.id) return;
        if (!builderDeleteArmed) {
          builderDeleteArmed = true;
          deleteShortcutBtn.textContent = 'مطمئنی؟ حذف کن';
          deleteShortcutBtn.classList.add('is-armed');
          return;
        }
        deleteShortcut(draft.id);
      });

      manageBody.addEventListener('click', function (e) {
        const item = items.find(function (x) { return x.id === manageId; });
        if (!item) { closeSheets(); return; }
        if (e.target.closest('[data-manage-toggle]')) {
          const next = !item.enabled;
          writeRaw(K_ENABLED(item.id), next ? '1' : '0');
          items = loadItems();
          renderAll();
          renderManage();
          showToast(next ? 'شورتکات فعال شد' : 'شورتکات غیرفعال شد');
          return;
        }
        const moveBtn = e.target.closest('[data-manage-move]');
        if (moveBtn) { moveShortcut(manageId, Number(moveBtn.dataset.manageMove)); return; }
        if (e.target.closest('[data-manage-edit]')) {
          const clone = deepClone(item);
          delete clone.enabled;
          closeSheets();
          openBuilder(clone);
          return;
        }
        if (e.target.closest('[data-manage-share]')) { openShareSheet(item); return; }
        if (e.target.closest('[data-manage-copy-json]')) { copyShortcutJson(item); return; }
        if (e.target.closest('[data-manage-cancel-delete]')) { manageDeleteArmed = false; renderManage(); return; }
        if (e.target.closest('[data-manage-delete-confirm]')) { deleteShortcut(manageId); return; }
        if (e.target.closest('[data-manage-delete]')) { manageDeleteArmed = true; renderManage(); return; }
      });

      copySelectBtn.addEventListener('click', async function () {
        const text = copyFallbackText.value;
        copyFallbackText.focus();
        copyFallbackText.select();
        let ok = legacyCopy(text);
        if (!ok && typeof window.__bentoClipboardWrite === 'function') {
          try { await window.__bentoClipboardWrite(text); ok = true; } catch (e) { ok = false; }
        }
        if (ok) { showToast('در کلیپ‌بورد کپی شد', 'success'); closeSheets(); }
        else {
          copyFallbackText.focus();
          copyFallbackText.select();
          showToast('متن انتخاب شد؛ انگشتت را نگه دار و Copy را بزن.');
        }
      });
    }

    function setupInstall() {
      if (!IS_PWA) {
        installBtn.hidden = true;
        if (installBanner) installBanner.hidden = true;
        return;
      }
      window.addEventListener('beforeinstallprompt', function (e) {
        e.preventDefault();
        deferredInstallPrompt = e;
        installBtn.hidden = false;
        if (installBanner && !prefs.installBannerDismissed) installBanner.hidden = false;
        if (activeSheet === installSheet) renderInstallGuide();
      });
      window.addEventListener('appinstalled', function () {
        installBtn.hidden = true;
        if (installBanner) installBanner.hidden = true;
        showToast('تَپ‌کارت نصب شد ✓', 'success');
        if (activeSheet === installSheet) renderInstallGuide();
      });
      if (isStandalone()) {
        installBtn.hidden = true;
        if (installBanner) installBanner.hidden = true;
        return;
      }
      installBtn.hidden = false;
      if (installBanner) installBanner.hidden = !!prefs.installBannerDismissed;
    }
    function registerServiceWorker() {
      if (!IS_PWA || !('serviceWorker' in navigator)) return;
      const local = location.hostname === 'localhost' || location.hostname === '127.0.0.1';
      if (!(location.protocol === 'https:' || local)) return;
      window.addEventListener('load', function () {
        navigator.serviceWorker.register('./sw.js').catch(function () {});
      });
    }

    function init() {
      applyTheme(prefs.theme);
      loadTimerState();
      bindEvents();
      renderAll();
      setupInstall();
      registerServiceWorker();
      handleHashImport();
    }
    init();
  })();
