/* ============================================================
   TapCard v3 — Phase 1 web app (vanilla JS, no framework)
   Library · Sentence Editor · Gallery · Friends & Shared
   ============================================================ */
(function () {
  'use strict';

  /* ------------------------------------------------------------
     1. Icons — one minimalist stroke family (24px grid, 2px)
     ------------------------------------------------------------ */
  const ICONS = {
    bolt: '<path d="M13 2L5 13h6l-1 9 8-11h-6l1-9z"/>',
    wallet: '<path d="M3 7a2 2 0 0 1 2-2h13a1 1 0 0 1 1 1v2"/><path d="M3 7v10a2 2 0 0 0 2 2h14a1 1 0 0 0 1-1v-3"/><path d="M20 10h-5a2 2 0 0 0 0 4h5a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1z"/>',
    pin: '<path d="M12 21s7-6.2 7-11a7 7 0 1 0-14 0c0 4.8 7 11 7 11z"/><circle cx="12" cy="10" r="2.5"/>',
    lamp: '<path d="M8 4h8l2 7H6l2-7z"/><path d="M12 11v6"/><path d="M8 20h8"/><path d="M10 17h4"/>',
    play: '<path d="M8 5.2v13.6L19 12 8 5.2z" fill="currentColor" stroke="none"/>',
    moon: '<path d="M20 14.5A8 8 0 0 1 9.5 4 8 8 0 1 0 20 14.5z"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.2 2"/>',
    sunrise: '<path d="M3 18h18"/><path d="M7 15a5 5 0 0 1 10 0"/><path d="M12 3v4"/><path d="M5 8.5L6.5 10"/><path d="M19 8.5L17.5 10"/><path d="M2 21h20"/>',
    message: '<path d="M4 5h16v11H9l-5 4V5z"/>',
    bell: '<path d="M6 16v-5a6 6 0 1 1 12 0v5l1.5 2h-15L6 16z"/><path d="M10 20a2 2 0 0 0 4 0"/>',
    volume: '<path d="M4 10v4h4l5 4V6l-5 4H4z"/><path d="M16.5 9a4 4 0 0 1 0 6"/><path d="M19 6.5a8 8 0 0 1 0 11"/>',
    flashlight: '<path d="M8 3h8v4l-2 2v12h-4V9L8 7V3z"/><path d="M8 5.5h8"/>',
    copy: '<rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V6a2 2 0 0 1 2-2h9"/>',
    link: '<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1.2 1.2"/><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1.2-1.2"/>',
    hourglass: '<path d="M7 3h10M7 21h10M8 3v3.5L12 11l4-4.5V3M8 21v-3.5L12 13l4 4.5V21"/>',
    globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>',
    alarm: '<circle cx="12" cy="13" r="7"/><path d="M12 9.5V13l2.5 1.5"/><path d="M5 3l2.5 2.5M19 3l-2.5 2.5"/>',
    music: '<path d="M9 18V5l10-2v13"/><circle cx="6.5" cy="18" r="2.5"/><circle cx="16.5" cy="16" r="2.5"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
    sparkles: '<path d="M12 3l2.2 5.8L20 11l-5.8 2.2L12 19l-2.2-5.8L4 11l5.8-2.2L12 3z"/>',
    star: '<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9L12 3z"/>',
    heart: '<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/>',
    coffee: '<path d="M4 9h13v5a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5V9z"/><path d="M17 10h2a2 2 0 0 1 0 4h-2"/><path d="M8 3v2M12 3v2"/>',
    home: '<path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    x: '<path d="M6 6l12 12M18 6L6 18"/>',
    dots: '<circle cx="5" cy="12" r="1.7" fill="currentColor" stroke="none"/><circle cx="12" cy="12" r="1.7" fill="currentColor" stroke="none"/><circle cx="19" cy="12" r="1.7" fill="currentColor" stroke="none"/>',
    check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
    chevron: '<path d="M15 5l-7 7 7 7"/>',
    pencil: '<path d="M4 20l4.5-1L19 8.5a2.1 2.1 0 0 0-3-3L5.5 16 4 20z"/>',
    trash: '<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/>',
    share: '<path d="M12 3v12M8 7l4-4 4 4"/><path d="M5 13v6a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-6"/>',
    grid: '<rect x="4" y="4" width="7" height="7" rx="2"/><rect x="13" y="4" width="7" height="7" rx="2"/><rect x="4" y="13" width="7" height="7" rx="2"/><rect x="13" y="13" width="7" height="7" rx="2"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
    users: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0"/><path d="M16 5.2a3.5 3.5 0 0 1 0 6.6"/><path d="M18 14.5a6 6 0 0 1 3.5 5.5"/>',
    logout: '<path d="M10 4H6a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h4"/><path d="M15 8l4 4-4 4M19 12H9"/>',
    stop: '<rect x="7" y="7" width="10" height="10" rx="2.5" fill="currentColor" stroke="none"/>',
    swap: '<path d="M4 8h14M14 4l4 4-4 4"/><path d="M20 16H6M10 12l-4 4 4 4"/>',
    grip: '<circle cx="9" cy="7" r="1.35" fill="currentColor" stroke="none"/><circle cx="15" cy="7" r="1.35" fill="currentColor" stroke="none"/><circle cx="9" cy="12" r="1.35" fill="currentColor" stroke="none"/><circle cx="15" cy="12" r="1.35" fill="currentColor" stroke="none"/><circle cx="9" cy="17" r="1.35" fill="currentColor" stroke="none"/><circle cx="15" cy="17" r="1.35" fill="currentColor" stroke="none"/>'
  };
  const GLYPH_CHOICES = ['bolt', 'wallet', 'pin', 'lamp', 'play', 'moon', 'clock', 'sunrise', 'message', 'bell', 'volume', 'flashlight', 'copy', 'link', 'hourglass', 'globe', 'alarm', 'music', 'sparkles', 'star', 'heart', 'coffee', 'home', 'sun'];
  const TINTS = ['sky', 'steel', 'violet'];

  function icon(name, cls) {
    return '<svg' + (cls ? ' class="' + cls + '"' : '') + ' viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (ICONS[name] || ICONS.bolt) + '</svg>';
  }

  /* ------------------------------------------------------------
     2. Strings (FA / EN)
     ------------------------------------------------------------ */
  const STR = {
    fa: {
      library: 'کتابخانه', gallery: 'گالری', friends: 'دوستان',
      searchPlaceholder: 'جست‌وجوی تَپ‌کارت‌ها…',
      actionsCount: '{n} اکشن',
      newShortcut: 'شورت‌کات جدید', untitled: 'شورت‌کات بی‌نام',
      noResults: 'شورت‌کاتی پیدا نشد',
      done: 'تمام', addAction: 'افزودن اکشن', removeAction: 'حذف اکشن',
      rename: 'تغییر نام', renameHint: 'نام تَپ‌کارت را بنویس', namePlaceholder: 'نام…',
      save: 'ذخیره', cancel: 'انصراف', close: 'بستن',
      chooseValue: 'تغییر {label}', chooseIcon: 'انتخاب آیکون و رنگ',
      addActionTitle: 'افزودن اکشن', searchActions: 'جست‌وجوی اکشن‌ها…',
      catAll: 'همه', cat_communication: 'ارتباطات', cat_focus: 'تمرکز', cat_device: 'دستگاه', cat_media: 'رسانه', cat_utilities: 'ابزار', cat_essentials: 'ضروری‌ها', cat_home: 'خانه',
      edit: 'ویرایش', duplicate: 'تکثیر', delete: 'حذف', shareWithFriend: 'اشتراک با دوست',
      deleted: 'حذف شد', duplicated: 'تکثیر شد', saved: 'ذخیره شد',
      run: 'اجرا', running: 'در حال اجرا…', runDone: 'انجام شد', stopped: 'متوقف شد', stop: 'توقف',
      options: 'گزینه‌ها',
      addFriend: 'افزودن دوست', addFriendPlaceholder: 'کد دوست: TC-XXXX', add: 'افزودن',
      friendAdded: '{name} به دوستان اضافه شد', friendNotFound: 'کدی با این شماره پیدا نشد', alreadyFriend: 'این دوست از قبل اضافه شده', cannotAddSelf: 'این کد خودتونه!',
      suggested: 'پیشنهاد برای شروع', myFriends: 'دوستان من',
      noFriends: 'هنوز دوستی اضافه نکردی. کد بالات را برای دوستت بفرست یا یکی از پیشنهادها را اضافه کن.',
      shared: 'کارها و شورت‌کات‌های مشترک',
      sharedEmpty: 'هنوز چیزی به اشتراک نگذاشتی. یک کار مشترک بساز یا یکی از شورت‌کات‌هات را با دوستت شریک کن.',
      newTask: 'کار مشترک', shareShortcutBtn: 'اشتراک شورت‌کات',
      taskTitlePlaceholder: 'مثلاً: خرید کردن', newTaskTitle: 'کار مشترک جدید',
      shareShortcutTitle: 'اشتراک شورت‌کات', pickFriend: 'با کی؟', pickShortcut: 'کدام شورت‌کات؟',
      create: 'ساختن', needFriend: 'اول یک دوست اضافه کن.', needTitle: 'یه عنوان بنویس.',
      sharedCreated: 'به اشتراک گذاشته شد', noShortcutsToShare: 'شورت‌کاتی در کتابخانه نداری.',
      task: 'کار', shortcut: 'شورت‌کات', withFriend: 'با {name}', byYou: 'ساختهٔ تو', byThem: 'ساختهٔ {name}',
      yourAccount: 'حساب تو', signedOutTitle: 'به تَپ‌کارت وصل شو',
      signedOutDesc: 'با ساخت حساب، یک نام کاربری و کد دوستِ کوتاه می‌گیری تا شورت‌کات‌ها و کارها را با دوستانت مشترک کنی.',
      createAccount: 'ساخت حساب', signIn: 'ورود', signOut: 'خروج از حساب', switchAccount: 'عوض کردن حساب',
      displayName: 'نام نمایشی', username: 'نام کاربری', usernameHint: 'حروف انگلیسی، عدد و _ (۳ تا ۱۶ حرف)',
      usernameTaken: 'این نام کاربری قبلاً گرفته شده', needName: 'نامت را بنویس', needUsername: 'نام کاربری باید ۳ تا ۱۶ حرف انگلیسی، عدد یا _ باشد',
      accountCreated: 'حسابت ساخته شد!', signedIn: 'خوش اومدی!', yourCode: 'کد دوست', copyCode: 'کپی کد', copied: 'کپی شد',
      existingAccounts: 'حساب‌های موجود (نسخهٔ نمایشی)', signInHint: 'با نام کاربری یا کد دوست وارد شو', or: 'یا',
      noAccount: 'حسابی با این مشخصات پیدا نشد', authSub: 'حساب تَپ‌کارت', signupTab: 'ساخت حساب', signinTab: 'ورود',
      gallerySub: 'شورت‌کات‌های آماده؛ با یک لمس به کتابخانه اضافه‌اش کن.',
      addToLibrary: 'افزودن به کتابخانه', added: 'به کتابخانه اضافه شد', back: 'بازگشت',
      footnote: 'نسخهٔ نمایشی قدم ۱ — اجرای اکشن‌ها شبیه‌سازی می‌شود و اطلاعات روی همین دستگاه ذخیره می‌شود.',
      friendsSub: 'حساب بساز، با کد دوست اضافه کن و کارها و شورت‌کات‌ها را با هم داشته باشید.',
      memberYou: 'تو', textEmpty: 'متن', timeLabel: 'زمان', removeFriend: 'حذف دوست',
      sharedByHint: 'با سوییچ کردن حساب به دوستت، همین‌جا می‌تونی کار مشترک را تیک بزنی یا شورت‌کات را اجرا کنی.',
      pendingFriend: 'بعد از ورود، {code} اضافه می‌شود.',
      edEmpty: 'هنوز اکشنی ندارد. «افزودن اکشن» را بزن تا شورت‌کات ساخته شود.',
      signedOut: 'از حساب خارج شدی',
      enableLabel: 'فعال بودن شورت‌کات', dragLabel: 'جابه‌جایی اکشن', disabledTag: 'غیرفعال', shortcutOff: 'این شورت‌کات خاموش است', moved: 'جابه‌جا شد',
      tint_sky: 'آبی', tint_steel: 'فولادی', tint_violet: 'بنفش'
    },
    en: {
      library: 'Library', gallery: 'Gallery', friends: 'Friends',
      searchPlaceholder: 'Search tapcards…',
      actionsCount: '{n} actions',
      newShortcut: 'New shortcut', untitled: 'Untitled shortcut',
      noResults: 'No shortcuts found',
      done: 'Done', addAction: 'Add action', removeAction: 'Remove action',
      rename: 'Rename', renameHint: 'Name your tapcard', namePlaceholder: 'Name…',
      save: 'Save', cancel: 'Cancel', close: 'Close',
      chooseValue: 'Change {label}', chooseIcon: 'Icon & colour',
      addActionTitle: 'Add action', searchActions: 'Search actions…',
      catAll: 'All', cat_communication: 'Communication', cat_focus: 'Focus', cat_device: 'Device', cat_media: 'Media', cat_utilities: 'Utilities', cat_essentials: 'Essentials', cat_home: 'Home',
      edit: 'Edit', duplicate: 'Duplicate', delete: 'Delete', shareWithFriend: 'Share with a friend',
      deleted: 'Deleted', duplicated: 'Duplicated', saved: 'Saved',
      run: 'Run', running: 'Running…', runDone: 'Done', stopped: 'Stopped', stop: 'Stop',
      options: 'Options',
      addFriend: 'Add friend', addFriendPlaceholder: 'Friend code: TC-XXXX', add: 'Add',
      friendAdded: '{name} added as a friend', friendNotFound: 'No account found with that code', alreadyFriend: 'Already friends', cannotAddSelf: "That's your own code!",
      suggested: 'Suggested to try', myFriends: 'My friends',
      noFriends: 'No friends yet. Share your code above or add one of the suggestions.',
      shared: 'Shared tasks & shortcuts',
      sharedEmpty: 'Nothing shared yet. Create a shared task or share one of your shortcuts.',
      newTask: 'Shared task', shareShortcutBtn: 'Share shortcut',
      taskTitlePlaceholder: 'e.g. Buy groceries', newTaskTitle: 'New shared task',
      shareShortcutTitle: 'Share a shortcut', pickFriend: 'With whom?', pickShortcut: 'Which shortcut?',
      create: 'Create', needFriend: 'Add a friend first.', needTitle: 'Enter a title.',
      sharedCreated: 'Shared', noShortcutsToShare: 'No shortcuts in your library.',
      task: 'Task', shortcut: 'Shortcut', withFriend: 'with {name}', byYou: 'by you', byThem: 'by {name}',
      yourAccount: 'Your account', signedOutTitle: 'Join TapCard',
      signedOutDesc: 'Create an account to get a username and a short friend code, then share shortcuts and tasks with friends.',
      createAccount: 'Create account', signIn: 'Sign in', signOut: 'Sign out', switchAccount: 'Switch account',
      displayName: 'Display name', username: 'Username', usernameHint: 'a–z, 0–9, _ (3–16 chars)',
      usernameTaken: 'That username is taken', needName: 'Enter your name', needUsername: 'Username must be 3–16 chars (a–z, 0–9, _)',
      accountCreated: 'Account created!', signedIn: 'Welcome back!', yourCode: 'Friend code', copyCode: 'Copy code', copied: 'Copied',
      existingAccounts: 'Existing accounts (demo)', signInHint: 'Sign in with username or friend code', or: 'or',
      noAccount: 'No account matches that', authSub: 'TapCard account', signupTab: 'Sign up', signinTab: 'Sign in',
      gallerySub: 'Curated shortcuts — add one to your library in a tap.',
      addToLibrary: 'Add to Library', added: 'Added to library', back: 'Back',
      footnote: 'Phase 1 demo build — actions are simulated and data stays on this device.',
      friendsSub: 'Create an account, add friends by code, and share tasks and shortcuts together.',
      memberYou: 'you', textEmpty: 'Text', timeLabel: 'Time', removeFriend: 'Remove friend',
      sharedByHint: 'Switch to your friend’s account to tick the shared task or run the shared shortcut from the other side.',
      pendingFriend: '{code} will be added right after you sign in.',
      edEmpty: 'No actions yet. Tap “Add action” to build your shortcut.',
      signedOut: 'Signed out',
      enableLabel: 'Shortcut enabled', dragLabel: 'Reorder action', disabledTag: 'Off', shortcutOff: 'This shortcut is off', moved: 'Moved',
      tint_sky: 'Sky', tint_steel: 'Steel', tint_violet: 'Violet'
    }
  };

  /* ------------------------------------------------------------
     3. Action catalogue (sentence templates + slot specs)
     ------------------------------------------------------------ */
  const ON_OFF = [{ v: 'on', fa: 'روشن', en: 'on' }, { v: 'off', fa: 'خاموش', en: 'off' }];
  const DND_MODES = [
    { v: 'dnd', fa: 'مزاحم نشوید', en: 'Do Not Disturb' },
    { v: 'sleep', fa: 'خواب', en: 'Sleep' },
    { v: 'work', fa: 'کار', en: 'Work' },
    { v: 'personal', fa: 'شخصی', en: 'Personal' }
  ];
  const MSG_APPS = [
    { v: 'telegram', fa: 'تلگرام', en: 'Telegram' },
    { v: 'whatsapp', fa: 'واتساپ', en: 'WhatsApp' },
    { v: 'sms', fa: 'پیامک', en: 'SMS' }
  ];
  const minutes = (arr) => arr.map((n) => ({ v: String(n), fa: faNum(n) + ' دقیقه', en: n + ' min' }));
  const percents = [20, 50, 80, 100].map((n) => ({ v: String(n), fa: faNum(n) + '٪', en: n + '%' }));
  const DEVICES = [
    { v: 'bedroom', fa: 'اسپیکر اتاق خواب', en: 'Bedroom Speaker' },
    { v: 'kitchen', fa: 'اسپیکر آشپزخانه', en: 'Kitchen Speaker' },
    { v: 'headphones', fa: 'هدفون', en: 'Headphones' }
  ];

  const ACTIONS = {
    message: {
      glyph: 'message', tint: 'sky', cat: 'communication',
      name: { fa: 'ارسال پیام', en: 'Send Message' },
      tpl: {
        fa: ['ارسال ', { slot: 'text', kind: 'text', label: 'پیام', tone: 'blue' }, ' با ', { slot: 'app', kind: 'choice', label: 'اپ', tone: 'violet', options: MSG_APPS }],
        en: ['Send ', { slot: 'text', kind: 'text', label: 'Message', tone: 'blue' }, ' via ', { slot: 'app', kind: 'choice', label: 'App', tone: 'violet', options: MSG_APPS }]
      },
      def: { text: { fa: 'سلام!', en: 'Hello!' }, app: 'telegram' }
    },
    timer: {
      glyph: 'clock', tint: 'sky', cat: 'utilities',
      name: { fa: 'تایمر', en: 'Timer' },
      tpl: {
        fa: ['تایمر ', { slot: 'duration', kind: 'choice', label: 'مدت', tone: 'blue', options: minutes([5, 10, 15, 25, 30, 45, 60]) }],
        en: ['Timer ', { slot: 'duration', kind: 'choice', label: 'Duration', tone: 'blue', options: minutes([5, 10, 15, 25, 30, 45, 60]) }]
      },
      def: { duration: '25' }
    },
    dnd: {
      glyph: 'moon', tint: 'violet', cat: 'focus',
      name: { fa: 'حالت مزاحم نشوید', en: 'Do Not Disturb' },
      tpl: {
        fa: ['حالت ', { slot: 'mode', kind: 'choice', label: 'حالت', tone: 'violet', options: DND_MODES }, ' را ', { slot: 'state', kind: 'choice', label: 'وضعیت', tone: 'steel', options: ON_OFF }, ' کن'],
        en: ['Turn ', { slot: 'state', kind: 'choice', label: 'State', tone: 'steel', options: ON_OFF }, ' ', { slot: 'mode', kind: 'choice', label: 'Focus', tone: 'violet', options: DND_MODES }]
      },
      def: { mode: 'dnd', state: 'on' }
    },
    brightness: {
      glyph: 'sun', tint: 'sky', cat: 'device',
      name: { fa: 'روشنایی صفحه', en: 'Set Brightness' },
      tpl: {
        fa: ['تنظیم روشنایی روی ', { slot: 'level', kind: 'choice', label: 'روشنایی', tone: 'blue', options: percents }],
        en: ['Set brightness to ', { slot: 'level', kind: 'choice', label: 'Brightness', tone: 'blue', options: percents }]
      },
      def: { level: '80' }
    },
    volume: {
      glyph: 'volume', tint: 'sky', cat: 'device',
      name: { fa: 'صدا', en: 'Set Volume' },
      tpl: {
        fa: ['تنظیم صدا روی ', { slot: 'level', kind: 'choice', label: 'صدا', tone: 'blue', options: percents }],
        en: ['Set volume to ', { slot: 'level', kind: 'choice', label: 'Volume', tone: 'blue', options: percents }]
      },
      def: { level: '50' }
    },
    flashlight: {
      glyph: 'flashlight', tint: 'steel', cat: 'device',
      name: { fa: 'چراغ‌قوه', en: 'Flashlight' },
      tpl: {
        fa: ['چراغ‌قوه ', { slot: 'state', kind: 'choice', label: 'وضعیت', tone: 'steel', options: ON_OFF }],
        en: ['Flashlight ', { slot: 'state', kind: 'choice', label: 'State', tone: 'steel', options: ON_OFF }]
      },
      def: { state: 'on' }
    },
    speak: {
      glyph: 'music', tint: 'violet', cat: 'media',
      name: { fa: 'خواندن با صدا', en: 'Speak Text' },
      tpl: {
        fa: ['خواندن ', { slot: 'text', kind: 'text', label: 'متن', tone: 'violet' }, ' با صدای بلند'],
        en: ['Speak ', { slot: 'text', kind: 'text', label: 'Text', tone: 'violet' }]
      },
      def: { text: { fa: 'وقت حرکت است!', en: 'Time to go!' } }
    },
    copy: {
      glyph: 'copy', tint: 'steel', cat: 'utilities',
      name: { fa: 'کپی در کلیپ‌بورد', en: 'Copy to Clipboard' },
      tpl: {
        fa: ['کپی ', { slot: 'text', kind: 'text', label: 'متن', tone: 'blue' }, ' در کلیپ‌بورد'],
        en: ['Copy ', { slot: 'text', kind: 'text', label: 'Text', tone: 'blue' }, ' to clipboard']
      },
      def: { text: { fa: 'متن من', en: 'My text' } }
    },
    webhook: {
      glyph: 'link', tint: 'steel', cat: 'utilities',
      name: { fa: 'درخواست وب‌هوک', en: 'Send Webhook' },
      tpl: {
        fa: ['ارسال درخواست به ', { slot: 'url', kind: 'text', label: 'آدرس', tone: 'steel' }],
        en: ['Send request to ', { slot: 'url', kind: 'text', label: 'URL', tone: 'steel' }]
      },
      def: { url: 'https://api.example.com/hook' }
    },
    open: {
      glyph: 'globe', tint: 'sky', cat: 'utilities',
      name: { fa: 'باز کردن لینک', en: 'Open URL' },
      tpl: {
        fa: ['باز کردن ', { slot: 'url', kind: 'text', label: 'آدرس', tone: 'blue' }],
        en: ['Open ', { slot: 'url', kind: 'text', label: 'URL', tone: 'blue' }]
      },
      def: { url: { fa: 'https://maps.google.com', en: 'https://maps.google.com' } }
    },
    notify: {
      glyph: 'bell', tint: 'violet', cat: 'utilities',
      name: { fa: 'نمایش اعلان', en: 'Show Notification' },
      tpl: {
        fa: ['نمایش اعلان ', { slot: 'text', kind: 'text', label: 'متن', tone: 'violet' }],
        en: ['Show notification ', { slot: 'text', kind: 'text', label: 'Message', tone: 'violet' }]
      },
      def: { text: { fa: 'انجام شد!', en: 'All done!' } }
    },
    alarm: {
      glyph: 'alarm', tint: 'violet', cat: 'utilities',
      name: { fa: 'تنظیم آلارم', en: 'Set Alarm' },
      tpl: {
        fa: ['تنظیم آلارم برای ', { slot: 'time', kind: 'time', label: 'ساعت', tone: 'blue' }],
        en: ['Set alarm for ', { slot: 'time', kind: 'time', label: 'Time', tone: 'blue' }]
      },
      def: { time: '07:00' }
    },
    play: {
      glyph: 'music', tint: 'violet', cat: 'media',
      name: { fa: 'پخش موسیقی', en: 'Play Music' },
      tpl: {
        fa: ['پخش ', { slot: 'text', kind: 'text', label: 'پلی‌لیست', tone: 'violet' }, ' روی ', { slot: 'device', kind: 'choice', label: 'دستگاه', tone: 'blue', options: DEVICES }],
        en: ['Play ', { slot: 'text', kind: 'text', label: 'Playlist', tone: 'violet' }, ' on ', { slot: 'device', kind: 'choice', label: 'Device', tone: 'blue', options: DEVICES }]
      },
      def: { text: { fa: 'موسیقی آرام', en: 'Sleep Ambient' }, device: 'bedroom' }
    },
    wait: {
      glyph: 'hourglass', tint: 'steel', cat: 'utilities',
      name: { fa: 'صبر کن', en: 'Wait' },
      tpl: {
        fa: ['صبر ', { slot: 'duration', kind: 'choice', label: 'مدت', tone: 'blue', options: minutes([1, 5, 10, 15, 30]) }],
        en: ['Wait ', { slot: 'duration', kind: 'choice', label: 'Duration', tone: 'blue', options: minutes([1, 5, 10, 15, 30]) }]
      },
      def: { duration: '5' }
    }
  };
  const ACTION_CATS = ['communication', 'focus', 'device', 'media', 'utilities'];

  /* ------------------------------------------------------------
     4. Seed data
     ------------------------------------------------------------ */
  const mk = (type, params) => ({ id: uid('a'), type: type, params: params || {} });
  const mkName = (fa, en) => ({ fa: fa, en: en });

  function seedShortcuts() {
    return [
      { id: 'sc_pay', icon: 'wallet', tint: 'sky', name: mkName('پرداخت و ثبت', 'Tap to Pay & Log'), actions: [
        mk('copy', { text: { fa: 'پرداخت ۱۲۰٬۰۰۰ تومان', en: 'Paid $12.00' } }),
        mk('notify', { text: { fa: 'پرداخت ثبت شد', en: 'Payment logged' } }),
        mk('webhook', { url: 'https://api.tapcard.app/log' })
      ] },
      { id: 'sc_commute', icon: 'pin', tint: 'steel', name: mkName('حالت مسیر', 'Commute Mode'), actions: [
        mk('dnd', { mode: 'work', state: 'off' }),
        mk('volume', { level: '80' }),
        mk('open', { url: 'https://maps.google.com' }),
        mk('speak', { text: { fa: 'دارم می‌رسم!', en: 'On my way!' } })
      ] },
      { id: 'sc_home', icon: 'lamp', tint: 'sky', name: mkName('رسیدن به خانه', 'Arrive Home'), actions: [
        mk('brightness', { level: '80' }),
        mk('dnd', { mode: 'dnd', state: 'off' }),
        mk('speak', { text: { fa: 'خوش اومدی!', en: 'Welcome home!' } })
      ] },
      { id: 'sc_work', icon: 'play', tint: 'violet', name: mkName('تمرکز کاری', 'Work Focus'), actions: [
        mk('dnd', { mode: 'work', state: 'on' }),
        mk('brightness', { level: '50' }),
        mk('timer', { duration: '25' }),
        mk('notify', { text: { fa: 'جلسهٔ تمرکز شروع شد', en: 'Focus session started' } })
      ] },
      { id: 'sc_bed', icon: 'moon', tint: 'violet', name: mkName('روتین خواب', 'Bedtime Routine'), actions: [
        mk('dnd', { mode: 'sleep', state: 'on' }),
        mk('alarm', { time: '07:00' }),
        mk('play', { text: { fa: 'موسیقی آرام', en: 'Sleep Ambient' }, device: 'bedroom' })
      ] },
      { id: 'sc_timer', icon: 'clock', tint: 'sky', name: mkName('تایمر سریع', 'Quick Timer'), actions: [
        mk('timer', { duration: '10' }),
        mk('notify', { text: { fa: 'زمان تمام شد', en: 'Time is up' } })
      ] },
      { id: 'sc_morning', icon: 'sunrise', tint: 'sky', name: mkName('شروع صبح', 'Morning Kickstart'), actions: [
        mk('dnd', { mode: 'sleep', state: 'off' }),
        mk('brightness', { level: '100' }),
        mk('speak', { text: { fa: 'صبح بخیر! روز خوبی داشته باشی', en: 'Good morning! Have a great day' } })
      ] }
    ];
  }

  const GALLERY = [
    { gid: 'g_evening', cat: 'home', icon: 'moon', tint: 'violet', name: mkName('آرامش شب', 'Evening Wind-down'),
      desc: { fa: 'موبایل را برای خواب آماده کن: مزاحم نشوید، روشنایی کم، موسیقی آرام و آلارم صبح.', en: 'Get your phone ready for sleep: DND, dim light, calm music and a morning alarm.' },
      actions: [ mk('dnd', { mode: 'sleep', state: 'on' }), mk('brightness', { level: '20' }), mk('play', { text: { fa: 'موسیقی آرام', en: 'Sleep Ambient' }, device: 'bedroom' }), mk('alarm', { time: '06:30' }) ] },
    { gid: 'g_morning', cat: 'essentials', icon: 'sunrise', tint: 'sky', name: mkName('شروع صبح', 'Morning Kickstart'),
      desc: { fa: 'خواب را خاموش کن، صفحه را روشن کن و یک صبح‌بخیر بشنو.', en: 'Turn off Sleep focus, light up the screen and hear a good morning.' },
      actions: [ mk('dnd', { mode: 'sleep', state: 'off' }), mk('brightness', { level: '100' }), mk('speak', { text: { fa: 'صبح بخیر! روز خوبی داشته باشی', en: 'Good morning! Have a great day' } }) ] },
    { gid: 'g_deepwork', cat: 'focus', icon: 'play', tint: 'violet', name: mkName('تمرکز عمیق', 'Deep Work'),
      desc: { fa: 'یک جلسهٔ ۵۰ دقیقه‌ای بی‌مزاحمت با اعلان شروع و پایان.', en: 'A distraction-free 50-minute session with a start notification.' },
      actions: [ mk('dnd', { mode: 'work', state: 'on' }), mk('timer', { duration: '50' }), mk('notify', { text: { fa: 'جلسهٔ تمرکز شروع شد', en: 'Focus session started' } }) ] },
    { gid: 'g_reading', cat: 'home', icon: 'flashlight', tint: 'steel', name: mkName('چراغ مطالعه', 'Reading Light'),
      desc: { fa: 'چراغ‌قوه روشن، نور کم و یک تایمر ۱۵ دقیقه‌ای برای مطالعه.', en: 'Flashlight on, soft brightness and a 15-minute reading timer.' },
      actions: [ mk('flashlight', { state: 'on' }), mk('brightness', { level: '20' }), mk('timer', { duration: '15' }) ] },
    { gid: 'g_shareloc', cat: 'essentials', icon: 'pin', tint: 'sky', name: mkName('ارسال موقعیت', 'Share Location'),
      desc: { fa: 'لینک موقعیت را کپی کن و در تلگرام برای رفیقت بفرست.', en: 'Copy your location link and send it on Telegram.' },
      actions: [ mk('copy', { text: { fa: 'https://maps.app.goo.gl/tapcard', en: 'https://maps.app.goo.gl/tapcard' } }), mk('message', { text: { fa: 'دارم می‌رسم', en: 'On my way' }, app: 'telegram' }) ] },
    { gid: 'g_meeting', cat: 'essentials', icon: 'bell', tint: 'violet', name: mkName('یادآور جلسه', 'Meeting Reminder'),
      desc: { fa: 'پنج دقیقه صبر کن، بعد اعلان و اعلام صوتی جلسه.', en: 'Wait five minutes, then a notification and a spoken reminder.' },
      actions: [ mk('wait', { duration: '5' }), mk('notify', { text: { fa: 'جلسه تا چند دقیقهٔ دیگر شروع می‌شود', en: 'Your meeting starts in a few minutes' } }), mk('speak', { text: { fa: 'وقت جلسه‌ست', en: "It's meeting time" } }) ] },
    { gid: 'g_sleeptimer', cat: 'home', icon: 'clock', tint: 'violet', name: mkName('تایمر خواب', 'Sleep Timer'),
      desc: { fa: 'تایمر ۳۰ دقیقه، صدای کم و حالت خواب.', en: 'A 30-minute timer, low volume and Sleep focus.' },
      actions: [ mk('timer', { duration: '30' }), mk('volume', { level: '20' }), mk('dnd', { mode: 'sleep', state: 'on' }) ] },
    { gid: 'g_quickcopy', cat: 'essentials', icon: 'copy', tint: 'steel', name: mkName('کپی سریع', 'Quick Copy'),
      desc: { fa: 'یک متن پرتکرار را کپی کن و اعلانش را ببین.', en: 'Copy a text you reuse and get a confirmation.' },
      actions: [ mk('copy', { text: { fa: 'کد تخفیف: TAPCARD', en: 'Promo code: TAPCARD' } }), mk('notify', { text: { fa: 'در کلیپ‌بورد کپی شد', en: 'Copied to clipboard' } }) ] }
  ];
  const GALLERY_CATS = ['essentials', 'focus', 'home'];

  /* ------------------------------------------------------------
     5. State + helpers
     ------------------------------------------------------------ */
  const KEYS = { prefs: 'tapcard.v3.prefs', shortcuts: 'tapcard.v3.shortcuts' };
  const state = { lang: 'fa', theme: 'dark', tab: 'library', view: 'tabs', query: '', galleryTick: 0, lastEdId: null, lastEdCount: null };
  const social = { session: null, friends: [], suggestions: [], shared: [] };
  let shortcuts = [];
  let pendingFriendCode = null;

  function uid(p) { return p + '_' + Math.random().toString(36).slice(2, 9); }
  function faNum(n) { return String(n).replace(/[0-9]/g, (d) => '۰۱۲۳۴۵۶۷۸۹'[d]); }
  function nd(s) { return state.lang === 'fa' ? faNum(s) : String(s); }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])); }
  function L(o) { if (o == null) return ''; if (typeof o !== 'object') return String(o); return o[state.lang] != null ? o[state.lang] : (o.fa != null ? o.fa : ''); }
  function t(key, vars) {
    let s = (STR[state.lang] && STR[state.lang][key]);
    if (s == null) s = STR.en[key] != null ? STR.en[key] : key;
    if (state.lang === 'fa') s = faNum(s);
    if (vars) Object.keys(vars).forEach((k) => { s = s.split('{' + k + '}').join(String(vars[k])); });
    return s;
  }
  function pv(v) { return v && typeof v === 'object' ? (v[state.lang] != null ? v[state.lang] : v.fa) : (v == null ? '' : String(v)); }
  function clone(o) { return JSON.parse(JSON.stringify(o)); }
  function $(sel, root) { return (root || document).querySelector(sel); }
  function $all(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }

  function fmtTime(hhmm) {
    const m = /^(\d{1,2}):(\d{2})/.exec(String(hhmm || '07:00'));
    const h = m ? Math.min(23, +m[1]) : 7;
    const mm = m ? m[2] : '00';
    if (state.lang === 'fa') return faNum(h) + ':' + faNum(mm);
    const h12 = h % 12 === 0 ? 12 : h % 12;
    return h12 + ':' + mm + (h < 12 ? ' AM' : ' PM');
  }

  function loadPrefs() {
    try {
      const p = JSON.parse(localStorage.getItem(KEYS.prefs) || '{}');
      if (p.lang === 'fa' || p.lang === 'en') state.lang = p.lang;
      if (p.theme === 'dark' || p.theme === 'light') state.theme = p.theme;
    } catch (e) { /* noop */ }
  }
  function savePrefs() {
    try { localStorage.setItem(KEYS.prefs, JSON.stringify({ lang: state.lang, theme: state.theme })); } catch (e) { /* noop */ }
  }
  function loadShortcuts() {
    try {
      const raw = localStorage.getItem(KEYS.shortcuts);
      if (raw) { const arr = JSON.parse(raw); if (Array.isArray(arr) && arr.length) { shortcuts = arr; return; } }
    } catch (e) { /* noop */ }
    shortcuts = seedShortcuts();
    saveShortcuts();
  }
  function saveShortcuts() {
    try { localStorage.setItem(KEYS.shortcuts, JSON.stringify(shortcuts)); } catch (e) { /* noop */ }
  }
  function getShortcut(id) { return shortcuts.find((s) => s.id === id) || null; }

  /* ---- action helpers ---- */
  function slotSpec(action, slot) {
    const spec = ACTIONS[action.type];
    if (!spec) return null;
    const parts = spec.tpl[state.lang] || spec.tpl.en;
    for (let i = 0; i < parts.length; i++) {
      if (typeof parts[i] === 'object' && parts[i].slot === slot) return parts[i];
    }
    return null;
  }
  function truncate(s, n) { s = String(s); return s.length > n ? s.slice(0, n - 1) + '…' : s; }
  function slotDisplay(spec, rawValue) {
    const v = pv(rawValue);
    if (spec.kind === 'choice') {
      const opt = (spec.options || []).find((o) => o.v === v) || (spec.options || [])[0];
      return opt ? (opt[state.lang] != null ? opt[state.lang] : opt.fa) : '';
    }
    if (spec.kind === 'time') return fmtTime(v);
    if (spec.kind === 'number') return nd(v);
    return v ? truncate(v, 24) : t('textEmpty');
  }
  function plainSentence(action) {
    const spec = ACTIONS[action.type];
    if (!spec) return '';
    const parts = spec.tpl[state.lang] || spec.tpl.en;
    return parts.map((p) => (typeof p === 'string' ? p : slotDisplay(p, (action.params || {})[p.slot]))).join('');
  }
  function sentenceHTML(action) {
    const spec = ACTIONS[action.type];
    if (!spec) return esc(action.type);
    const parts = spec.tpl[state.lang] || spec.tpl.en;
    return parts.map((p) => {
      if (typeof p === 'string') return esc(p);
      const disp = slotDisplay(p, (action.params || {})[p.slot]);
      return '<button type="button" class="pill tone-' + (p.tone || 'blue') + '" data-pill="' + esc(p.slot) + '" aria-label="' + esc(t('chooseValue', { label: p.label })) + '">' + esc(disp) + '</button>';
    }).join('');
  }
  function defaultParams(type) {
    const spec = ACTIONS[type];
    const out = {};
    const parts = spec.tpl.en;
    parts.forEach((p) => {
      if (typeof p !== 'object') return;
      const d = spec.def ? spec.def[p.slot] : undefined;
      if (p.kind === 'choice') out[p.slot] = d != null ? d : p.options[0].v;
      else if (p.kind === 'time') out[p.slot] = d != null ? d : '07:00';
      else if (p.kind === 'number') out[p.slot] = d != null ? d : '1';
      else out[p.slot] = d != null ? d : '';
    });
    return out;
  }
  function badgeHTML(glyph, tint, size) {
    return '<span class="badge' + (size ? ' ' + size : '') + ' tint-' + (tint || 'sky') + '">' + icon(glyph) + '</span>';
  }
  /* NumberFlow-style counter: digits roll when the value changes */
  function nfHTML(v) {
    const s = nd(v);
    if (window.TapMotion) return TapMotion.nf(s);
    return esc(s);
  }
  function countLabel(n) {
    const raw = (STR[state.lang] && STR[state.lang].actionsCount) || '{n} actions';
    const parts = raw.split('{n}');
    return (parts[0] ? esc(parts[0]) : '') + '<span class="count-nf">' + nfHTML(n) + '</span>' + esc(parts[1] || '');
  }
  function revealHTML(text) {
    return window.TapMotion ? TapMotion.reveal(text) : esc(text);
  }

  /* ------------------------------------------------------------
     6. Sheet + toast primitives
     ------------------------------------------------------------ */
  let sheetOpen = false;
  function openSheet(html, onReady) {
    const root = document.getElementById('sheetRoot');
    root.innerHTML = '<div class="overlay" data-overlay><div class="sheet" role="dialog" aria-modal="true">' + html + '</div></div>';
    const overlay = root.firstElementChild;
    overlay.addEventListener('click', (e) => { if (e.target === overlay) closeSheet(); });
    requestAnimationFrame(() => requestAnimationFrame(() => overlay.classList.add('open')));
    sheetOpen = true;
    if (onReady) onReady(overlay);
    return overlay;
  }
  function closeSheet() {
    const root = document.getElementById('sheetRoot');
    const overlay = $('[data-overlay]', root);
    if (!overlay) return;
    overlay.classList.remove('open');
    sheetOpen = false;
    setTimeout(() => { if (root.firstElementChild === overlay) root.innerHTML = ''; }, 420);
  }
  function sheetHead(title, sub) {
    return '<div class="sheet-handle"></div><div class="sheet-head"><div><div class="sheet-title">' + revealHTML(title) + '</div>' + (sub ? '<div class="sheet-sub">' + esc(sub) + '</div>' : '') + '</div><button type="button" class="sheet-close" data-close aria-label="' + esc(t('close')) + '">' + icon('x') + '</button></div>';
  }
  function toast(msg) {
    const root = document.getElementById('toastRoot');
    const el = document.createElement('div');
    el.className = 'toast';
    el.textContent = msg;
    root.appendChild(el);
    setTimeout(() => { el.classList.add('out'); setTimeout(() => el.remove(), 280); }, 2000);
  }
  async function copyText(text) {
    try { await navigator.clipboard.writeText(text); return true; }
    catch (e) {
      try {
        const ta = document.createElement('textarea');
        ta.value = text; ta.style.position = 'fixed'; ta.style.opacity = '0';
        document.body.appendChild(ta); ta.select(); document.execCommand('copy'); ta.remove();
        return true;
      } catch (e2) { return false; }
    }
  }

  function copyFeedback(el) {
    if (!el || el.getAttribute('data-copying') === '1') return;
    const hadLabel = !!el.querySelector('span');
    const old = el.innerHTML;
    el.setAttribute('data-copying', '1');
    el.classList.add('copied');
    el.innerHTML = icon('check') + (hadLabel ? '<span>' + esc(t('copied')) + '</span>' : '');
    if (window.TapMotion) TapMotion.animate(el, [{ transform: 'scale(.9)' }, { transform: 'scale(1.06)' }, { transform: 'scale(1)' }], { duration: 460, easing: TapMotion.EASE.bounce });
    setTimeout(() => {
      el.classList.remove('copied');
      if (el.isConnected) el.innerHTML = old;
      el.removeAttribute('data-copying');
    }, 1300);
  }

  /* ------------------------------------------------------------
     7. Run engine + compact HUD banner
     ------------------------------------------------------------ */
  let runToken = null;
  let runTimer = null;
  let hudHideTimer = null;

  function hudEl() { return document.getElementById('hud'); }
  function sleep(ms) {
    return new Promise((resolve) => {
      const tok = runToken;
      runTimer = setTimeout(() => { if (runToken === tok) resolve(true); else resolve(false); }, ms);
    });
  }
  function stopRun(silent) {
    if (runTimer) { clearTimeout(runTimer); runTimer = null; }
    if (hudHideTimer) { clearTimeout(hudHideTimer); hudHideTimer = null; }
    runToken = null;
    $all('.tile.is-running').forEach((el) => el.classList.remove('is-running'));
    if (!silent) {
      const hud = hudEl();
      if (hud.classList.contains('show')) {
        hud.classList.remove('hud-done');
        const st = $('.hud-status', hud);
        if (st) st.textContent = t('stopped');
        const act = $('.hud-action', hud);
        if (act) {
          act.setAttribute('data-hud', 'close');
          act.setAttribute('aria-label', t('close'));
          act.innerHTML = icon('check', 'hud-check');
        }
        hudHideTimer = setTimeout(() => hud.classList.remove('show'), 800);
      }
    }
  }
  function mountHud(sc) {
    const hud = hudEl();
    hud.className = 'hud lg-glass';
    hud.innerHTML =
      badgeHTML(sc.icon || 'bolt', sc.tint || 'sky', 'badge-sm') +
      '<div class="hud-info">' +
        '<div class="hud-top"><div class="hud-name">' + esc(L(sc.name)) + '</div><span class="hud-step" aria-hidden="true"></span></div>' +
        '<div class="hud-status"></div>' +
        '<div class="hud-track"><div class="hud-fill" style="width:0%"></div><div class="hud-shine"></div></div>' +
      '</div>' +
      '<button type="button" class="hud-action" data-hud="stop" aria-label="' + esc(t('stop')) + '">' + icon('stop') + '</button>';
    void hud.offsetWidth;
    hud.classList.add('show');
  }
  function updateHud(step, total, statusText, done, pct) {
    const hud = hudEl();
    hud.classList.toggle('hud-done', !!done);
    const st = $('.hud-status', hud);
    if (st) st.textContent = statusText;
    const stepEl = $('.hud-step', hud);
    if (stepEl && total > 0) {
      const str = nd(step) + '/' + nd(total);
      const cur = $('.nf', stepEl);
      if (!cur) stepEl.innerHTML = window.TapMotion ? TapMotion.nf(str) : esc(str);
      else if (window.TapMotion) TapMotion.nfUpdate(cur, str);
    }
    const fill = $('.hud-fill', hud);
    if (fill) fill.style.width = Math.max(0, Math.min(100, pct || 0)) + '%';
    const act = $('.hud-action', hud);
    if (act) {
      const want = done ? 'close' : 'stop';
      if (act.getAttribute('data-hud') !== want) {
        act.setAttribute('data-hud', want);
        act.setAttribute('aria-label', done ? t('close') : t('stop'));
        act.innerHTML = icon(done ? 'check' : 'stop', done ? 'hud-check' : '');
        if (done && window.TapMotion) TapMotion.animate(act, [{ transform: 'scale(.55) rotate(-12deg)' }, { transform: 'scale(1) rotate(0deg)' }], { duration: 540, easing: TapMotion.EASE.bounce });
      }
    }
  }
  async function runShortcut(sc) {
    if (!sc) return;
    if (sc.enabled === false) { toast(t('shortcutOff')); return; }
    stopRun(true);
    runToken = {};
    const actions = sc.actions || [];
    const tile = document.querySelector('.tile[data-run="' + String(sc.id).replace(/"/g, '\\"') + '"]');
    if (tile) tile.classList.add('is-running');
    const clearTile = () => { if (tile) tile.classList.remove('is-running'); };
    if (!actions.length) {
      mountHud(sc);
      updateHud(0, 0, t('runDone'), true, 100);
      clearTile();
      hudHideTimer = setTimeout(() => hudEl().classList.remove('show'), 1800);
      return;
    }
    mountHud(sc);
    for (let i = 0; i < actions.length; i++) {
      const act = actions[i];
      updateHud(i + 1, actions.length, truncate(plainSentence(act), 52), false, Math.round((i / actions.length) * 100));
      const ok = await sleep(680);
      if (!ok) { clearTile(); return; }
      if (act.type === 'copy') { try { await navigator.clipboard.writeText(pv((act.params || {}).text)); } catch (e) { /* ignore */ } }
    }
    updateHud(actions.length, actions.length, t('runDone') + ' · ' + t('actionsCount', { n: nd(actions.length) }), true, 100);
    clearTile();
    const tok = runToken;
    hudHideTimer = setTimeout(() => { if (runToken === tok) hudEl().classList.remove('show'); }, 2200);
  }
  function initHud() {
    document.getElementById('hud').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-hud]');
      if (!btn) return;
      if (btn.getAttribute('data-hud') === 'stop') stopRun(false);
      else { hudEl().classList.remove('show'); }
    });
  }

  /* ------------------------------------------------------------
     8. Chrome: topbar, tabs, preferences
     ------------------------------------------------------------ */
  function applyPrefs() {
    const html = document.documentElement;
    html.lang = state.lang;
    html.dir = state.lang === 'fa' ? 'rtl' : 'ltr';
    html.dataset.theme = state.theme;
    const meta = document.getElementById('metaTheme');
    if (meta) meta.setAttribute('content', state.theme === 'dark' ? '#0B0B0F' : '#F5F7FA');
    document.title = state.lang === 'fa' ? 'تَپ‌کارت — TapCard v3.5' : 'TapCard v3.5 — Shortcuts';
    if (window.TapMotion) TapMotion.setLang(state.lang);
    const seg = document.getElementById('langSeg');
    if (seg) seg.dataset.active = state.lang;
    $('#brandName').textContent = 'TapCard';
    $('#langFa').setAttribute('aria-pressed', state.lang === 'fa' ? 'true' : 'false');
    $('#langEn').setAttribute('aria-pressed', state.lang === 'en' ? 'true' : 'false');
    const tb = $('#themeBtn');
    tb.innerHTML = icon(state.theme === 'dark' ? 'sun' : 'moon');
    tb.setAttribute('aria-label', state.lang === 'fa' ? (state.theme === 'dark' ? 'حالت روز' : 'حالت شب') : (state.theme === 'dark' ? 'Switch to day mode' : 'Switch to night mode'));
    tb.title = tb.getAttribute('aria-label');
  }
  function renderTopbar() {
    const av = $('#accountAvatar');
    const label = $('#accountLabel');
    if (social.session) {
      const name = social.session.displayName || social.session.username;
      av.textContent = name.trim().charAt(0) || '?';
      av.className = 'avatar avatar-sm';
      label.textContent = '@' + social.session.username;
    } else {
      av.innerHTML = icon('user');
      av.className = 'avatar avatar-sm avatar-steel';
      av.style.color = 'rgba(255,255,255,.9)';
      av.firstElementChild.style.width = '16px';
      av.firstElementChild.style.height = '16px';
      label.textContent = t('signIn');
    }
    $('#accountBtn').setAttribute('aria-label', t('yourAccount'));
  }
  function renderTabs() {
    const tabs = [
      { id: 'library', icon: 'grid', label: t('library') },
      { id: 'gallery', icon: 'sparkles', label: t('gallery') },
      { id: 'friends', icon: 'users', label: t('friends') }
    ];
    const nav = document.getElementById('tabbar');
    const pending = social.session ? social.shared.filter((s) => s.kind === 'task' && !s.done).length : 0;
    const activeIdx = Math.max(0, tabs.findIndex((tb) => tb.id === state.tab));
    const prevIdx = typeof renderTabs._prev === 'number' ? renderTabs._prev : activeIdx;
    nav.innerHTML = '<span class="tab-thumb" aria-hidden="true"></span>' + tabs.map((tb) =>
      '<button type="button" class="tab-btn" data-tab="' + tb.id + '" role="tab" aria-selected="' + (state.view === 'tabs' && state.tab === tb.id ? 'true' : 'false') + '">' +
        icon(tb.icon) + '<span>' + esc(tb.label) + '</span>' +
        (tb.id === 'friends' && pending > 0 ? '<span class="tab-badge">' + esc(nd(pending)) + '</span>' : '') +
      '</button>'
    ).join('');
    const thumb = $('.tab-thumb', nav);
    if (thumb) {
      const dirSign = state.lang === 'fa' ? -1 : 1;
      const w = thumb.getBoundingClientRect().width + 2;
      const base = 'translateX(' + (activeIdx * w * dirSign) + 'px)';
      thumb.style.transform = base;
      if (prevIdx !== activeIdx && w && window.TapMotion) {
        TapMotion.animate(thumb, [{ transform: 'translateX(' + (prevIdx * w * dirSign) + 'px)' }, { transform: base }], { duration: 540, easing: TapMotion.EASE.spring });
      }
    }
    renderTabs._prev = activeIdx;
  }
  function navigate(route) {
    if (('#/' + route) === location.hash) { render(); return; }
    location.hash = '#/' + route;
  }

  /* ------------------------------------------------------------
     9. Library view
     ------------------------------------------------------------ */
  function filteredShortcuts() {
    const q = state.query.trim().toLowerCase();
    if (!q) return shortcuts;
    return shortcuts.filter((s) => ((s.name.fa || '') + ' ' + (s.name.en || '')).toLowerCase().indexOf(q) !== -1);
  }
  function tileHTML(s) {
    const off = s.enabled === false;
    return '<div class="tile' + (off ? ' is-off' : '') + '" role="button" tabindex="0" data-run="' + esc(s.id) + '" data-flip="' + esc(s.id) + '" aria-label="' + esc(t('run') + ' ' + L(s.name)) + '">' +
      badgeHTML(s.icon, s.tint) +
      '<button type="button" class="tile-menu" data-menu="' + esc(s.id) + '" aria-label="' + esc(t('options')) + '">' + icon('dots') + '</button>' +
      '<div class="tile-title">' + esc(L(s.name)) + '</div>' +
      '<div class="tile-meta">' + (off ? esc(t('disabledTag')) : countLabel((s.actions || []).length)) + '</div>' +
    '</div>';
  }
  function libraryGridHTML() {
    const list = filteredShortcuts();
    let html = list.map(tileHTML).join('');
    if (!list.length && state.query.trim()) {
      html += '<div class="empty-note">' + esc(t('noResults')) + '</div>';
    }
    html += '<button type="button" class="tile tile-new" data-flip="__new" data-new="1" aria-label="' + esc(t('newShortcut')) + '">' +
      '<span class="new-plus">' + icon('plus') + '</span>' +
      '<span class="tile-title">' + esc(t('newShortcut')) + '</span>' +
    '</button>';
    return html;
  }
  function renderLibrary(main) {
    main.innerHTML =
      '<div class="page-head"><h1 class="page-title">' + revealHTML(t('library')) + '</h1></div>' +
      '<div class="search-box">' + icon('search') + '<input id="searchInput" type="search" autocomplete="off" placeholder="' + esc(t('searchPlaceholder')) + '" value="' + esc(state.query) + '" aria-label="' + esc(t('searchPlaceholder')) + '"></div>' +
      '<div class="grid" id="libGrid">' + libraryGridHTML() + '</div>' +
      '<p class="footnote">' + esc(t('footnote')) + '</p>';

    const grid = $('#libGrid', main);
    const input = $('#searchInput', main);
    input.addEventListener('input', () => {
      state.query = input.value;
      const prev = window.TapMotion ? TapMotion.capture(grid, '.tile[data-flip]', 'data-flip') : null;
      grid.innerHTML = libraryGridHTML();
      if (prev) TapMotion.play(grid, prev, '.tile[data-flip]', 'data-flip', { stagger: 0.018, enter: true });
    });
    grid.addEventListener('click', (e) => {
      const menuBtn = e.target.closest('[data-menu]');
      if (menuBtn) { e.stopPropagation(); openTileMenu(menuBtn.getAttribute('data-menu')); return; }
      const newBtn = e.target.closest('[data-new]');
      if (newBtn) { createShortcut(); return; }
      const tile = e.target.closest('[data-run]');
      if (tile) { const s = getShortcut(tile.getAttribute('data-run')); if (s) runShortcut(s); }
    });
    grid.addEventListener('keydown', (e) => {
      if (e.key !== 'Enter' && e.key !== ' ') return;
      const tile = e.target.closest('[data-run]');
      if (tile && e.target === tile) { e.preventDefault(); const s = getShortcut(tile.getAttribute('data-run')); if (s) runShortcut(s); }
    });
  }
  function createShortcut() {
    const s = { id: uid('sc'), icon: 'bolt', tint: 'sky', name: mkName(t('untitled'), STR.en.untitled), actions: [] };
    shortcuts.unshift(s);
    saveShortcuts();
    navigate('editor/' + s.id);
  }
  function openTileMenu(id) {
    const s = getShortcut(id);
    if (!s) return;
    const row = (act, ic, label, extra) =>
      '<button type="button" class="opt-row" data-tmenu="' + act + '"' + (extra || '') + '><span class="opt-row-ico">' + icon(ic) + '</span><span class="opt-main"><span class="opt-title">' + esc(label) + '</span></span></button>';
    const html = sheetHead(L(s.name), t('actionsCount', { n: nd((s.actions || []).length) })) +
      '<div class="opt-list">' +
        row('edit', 'pencil', t('edit')) +
        row('dup', 'copy', t('duplicate')) +
        row('share', 'share', t('shareWithFriend')) +
        row('del', 'trash', t('delete')) +
      '</div>';
    const overlay = openSheet(html);
    overlay.addEventListener('click', async (e) => {
      const b = e.target.closest('[data-tmenu]');
      if (!b) return;
      const act = b.getAttribute('data-tmenu');
      closeSheet();
      if (act === 'edit') { navigate('editor/' + id); }
      else if (act === 'dup') {
        const copy = clone(s); copy.id = uid('sc'); copy.name = { fa: LnameFor(s, 'fa'), en: LnameFor(s, 'en') };
        (copy.actions || []).forEach((a) => { a.id = uid('a'); });
        shortcuts.unshift(copy); saveShortcuts(); toast(t('duplicated')); render();
      } else if (act === 'share') { openShareShortcutSheet(id); }
      else if (act === 'del') {
        shortcuts = shortcuts.filter((x) => x.id !== id);
        saveShortcuts();
        if (suiteEditingId() === id) navigate('library');
        toast(t('deleted')); render();
      }
    });
  }
  function LnameFor(s, lang) { return (s.name && s.name[lang]) || (s.name && s.name.fa) || ''; }
  function suiteEditingId() { const m = /^#\/editor\/(.+)$/.exec(location.hash); return m ? decodeURIComponent(m[1]) : null; }

  /* ------------------------------------------------------------
     10. Editor view
     ------------------------------------------------------------ */
  function renderEditor(main, id) {
    const s = getShortcut(id);
    if (!s) { location.replace('#/library'); return; }
    const actions = s.actions || [];
    const isOn = s.enabled !== false;
    const prevN = (state.lastEdId === id && typeof state.lastEdCount === 'number') ? state.lastEdCount : actions.length;
    const cards = actions.map((a) => {
      const spec = ACTIONS[a.type];
      const glyph = spec ? spec.glyph : 'bolt';
      const tint = spec ? spec.tint : 'steel';
      return '<div class="act-card" data-actid="' + esc(a.id) + '">' +
        '<button type="button" class="act-grip" data-drag="' + esc(a.id) + '" aria-label="' + esc(t('dragLabel')) + '" title="' + esc(t('dragLabel')) + '">' + icon('grip') + '</button>' +
        badgeHTML(glyph, tint, 'badge-sm') +
        '<div class="sentence">' + sentenceHTML(a) + '</div>' +
        '<button type="button" class="act-del" data-delact="' + esc(a.id) + '" aria-label="' + esc(t('removeAction')) + '">' + icon('x') + '</button>' +
      '</div>';
    }).join('');

    main.innerHTML =
      '<div class="editor">' +
        '<div class="ed-bar lg-glass">' +
          '<button type="button" class="icon-btn" data-ed="back" aria-label="' + esc(t('back')) + '">' + icon('chevron', 'dir-icon') + '</button>' +
          '<div class="ed-bar-end">' +
            '<button type="button" class="switch' + (isOn ? ' on' : '') + '" data-ed="enable" role="switch" aria-checked="' + (isOn ? 'true' : 'false') + '" aria-label="' + esc(t('enableLabel')) + '"><span class="switch-thumb"></span></button>' +
            '<button type="button" class="ed-done" data-ed="done">' + esc(t('done')) + '</button>' +
          '</div>' +
        '</div>' +
        '<div class="ed-hero">' +
          '<button type="button" class="badge badge-lg tint-' + esc(s.tint) + '" data-ed="icon" aria-label="' + esc(t('chooseIcon')) + '">' + icon(s.icon) + '</button>' +
          '<button type="button" class="ed-name" data-ed="rename"><span>' + esc(L(s.name)) + '</span>' + icon('pencil') + '</button>' +
          '<span class="ed-meta" id="edMeta">' + countLabel(prevN) + '</span>' +
        '</div>' +
        (actions.length ? '<div class="act-list">' + cards + '</div>' : '<div class="ed-empty">' + esc(t('edEmpty')) + '</div>') +
        '<button type="button" class="add-action" data-ed="add">' + icon('plus') + '<span>' + esc(t('addAction')) + '</span></button>' +
        '<p class="footnote">' + esc(t('footnote')) + '</p>' +
        '<button type="button" class="fab-run" data-ed="run" aria-label="' + esc(t('run')) + '">' + icon('play') + '</button>' +
      '</div>';

    const metaEl = $('#edMeta', main);
    if (prevN !== actions.length && metaEl && window.TapMotion) {
      const nf = $('.nf', metaEl);
      if (nf) TapMotion.nfUpdate(nf, nd(actions.length));
    }
    state.lastEdId = id;
    state.lastEdCount = actions.length;

    const root = $('.editor', main);
    root.addEventListener('click', (e) => {
      const del = e.target.closest('[data-delact]');
      if (del) {
        const before = window.TapMotion ? TapMotion.capture(main, '.act-card', 'data-actid') : null;
        s.actions = s.actions.filter((a) => a.id !== del.getAttribute('data-delact'));
        saveShortcuts();
        renderEditor(main, id);
        if (before) TapMotion.play(main, before, '.act-card', 'data-actid', { enter: false });
        return;
      }
      const pill = e.target.closest('[data-pill]');
      if (pill) {
        const card = pill.closest('[data-actid]');
        const a = s.actions.find((x) => x.id === card.getAttribute('data-actid'));
        if (a) openPillSheet(id, a.id, pill.getAttribute('data-pill'));
        return;
      }
      const ed = e.target.closest('[data-ed]');
      if (!ed) return;
      const what = ed.getAttribute('data-ed');
      if (what === 'back' || what === 'done') { saveShortcuts(); navigate(state.lastTab || 'library'); }
      else if (what === 'icon') openIconSheet(id);
      else if (what === 'rename') openRenameSheet(id);
      else if (what === 'add') openAddActionSheet(id);
      else if (what === 'enable') {
        s.enabled = s.enabled === false;
        saveShortcuts();
        ed.classList.toggle('on', s.enabled !== false);
        ed.setAttribute('aria-checked', s.enabled !== false ? 'true' : 'false');
        if (window.TapMotion) TapMotion.animate(ed, [{ transform: 'scale(.88)' }, { transform: 'scale(1)' }], { duration: 440, easing: TapMotion.EASE.bounce });
        try { if (navigator.vibrate) navigator.vibrate(6); } catch (err) { /* noop */ }
      }
      else if (what === 'run') {
        if (ed.getAttribute('data-busy') === '1') return;
        if (s.enabled === false) { toast(t('shortcutOff')); return; }
        ed.setAttribute('data-busy', '1');
        ed.classList.add('is-loading');
        const done = () => {
          ed.classList.remove('is-loading');
          ed.classList.add('is-success');
          setTimeout(() => { ed.classList.remove('is-success'); ed.removeAttribute('data-busy'); }, 560);
        };
        runShortcut(s).then(done, done);
      }
    });
    initActSort(root, main, s, id);
  }

  /* dnd-kit style pointer sortable: cards glide aside while dragging, then FLIP home */
  function initActSort(root, main, s, id) {
    const list = $('.act-list', main);
    if (!list || !window.TapMotion) return;
    let drag = null;
    const cardsOf = () => $all('.act-card', list);

    const onPointerDown = (e) => {
      const grip = e.target.closest('[data-drag]');
      if (!grip || !list.contains(grip)) return;
      if (e.pointerType === 'mouse' && e.button !== 0) return;
      const card = grip.closest('.act-card');
      if (!card) return;
      e.preventDefault();
      const cards = cardsOf();
      const rects = cards.map((c) => c.getBoundingClientRect());
      const from = cards.indexOf(card);
      const gap = cards.length > 1 ? Math.max(4, Math.round(rects[1].top - rects[0].bottom)) : 10;
      drag = { card, cards, rects, from, to: from, gap, startY: e.clientY, dy: 0, moved: false, pointerId: e.pointerId, grip, shifts: cards.map(() => 0) };
      try { grip.setPointerCapture(e.pointerId); } catch (err) { /* noop */ }
      grip.addEventListener('pointermove', onPointerMove);
      grip.addEventListener('pointerup', onPointerUp);
      grip.addEventListener('pointercancel', onPointerUp);
    };

    const onPointerMove = (e) => {
      if (!drag || e.pointerId !== drag.pointerId) return;
      const dy = e.clientY - drag.startY;
      if (!drag.moved) {
        if (Math.abs(dy) < 5) return;
        drag.moved = true;
        list.classList.add('is-sorting');
        drag.card.classList.add('is-dragging');
        document.body.classList.add('dnd-active');
      }
      e.preventDefault();
      drag.dy = dy;
      const r = drag.rects[drag.from];
      const center = r.top + r.height / 2 + dy;
      let k = 0;
      for (let i = 0; i < drag.rects.length; i++) {
        if (i === drag.from) continue;
        const c = drag.rects[i].top + drag.rects[i].height / 2;
        if (c < center) k++;
      }
      drag.to = k;
      const shiftAmt = r.height + drag.gap;
      for (let i = 0; i < drag.cards.length; i++) {
        if (i === drag.from) continue;
        let sh = 0;
        if (k > drag.from && i > drag.from && i <= k) sh = -shiftAmt;
        else if (k < drag.from && i >= k && i < drag.from) sh = shiftAmt;
        drag.shifts[i] = sh;
        drag.cards[i].style.transform = sh ? 'translateY(' + sh + 'px)' : '';
      }
      drag.card.style.transform = 'translateY(' + dy + 'px) scale(1.02)';
    };

    const finish = (commit) => {
      if (!drag) return;
      const d = drag;
      drag = null;
      try { d.grip.releasePointerCapture(d.pointerId); } catch (err) { /* noop */ }
      d.grip.removeEventListener('pointermove', onPointerMove);
      d.grip.removeEventListener('pointerup', onPointerUp);
      d.grip.removeEventListener('pointercancel', onPointerUp);
      list.classList.remove('is-sorting');
      document.body.classList.remove('dnd-active');
      if (!d.moved || !commit || d.to === d.from) {
        d.cards.forEach((c, i) => {
          const tf = c.style.transform || 'none';
          c.style.transform = '';
          c.classList.remove('is-dragging');
          if (i === d.from && d.moved) TapMotion.animate(c, [{ transform: tf }, { transform: 'translateY(0) scale(1)' }], { duration: 420 });
        });
        return;
      }
      const visual = d.rects.map((r, i) => r.top + (i === d.from ? d.dy : d.shifts[i]));
      const order = [];
      for (let i = 0; i < d.cards.length; i++) if (i !== d.from) order.push(i);
      order.splice(d.to, 0, d.from);
      const oldActions = s.actions || [];
      s.actions = order.map((i) => oldActions[i]);
      saveShortcuts();
      d.cards.forEach((c) => { c.style.transform = ''; c.classList.remove('is-dragging'); });
      order.forEach((i) => list.appendChild(d.cards[i]));
      const finalTops = order.map((i) => d.cards[i].getBoundingClientRect().top);
      order.forEach((origIdx, pos) => {
        const el = d.cards[origIdx];
        const delta = visual[origIdx] - finalTops[pos];
        TapMotion.animate(el, [
          { transform: 'translateY(' + delta.toFixed(2) + 'px)' + (origIdx === d.from ? ' scale(1.02)' : '') },
          { transform: 'translateY(0px) scale(1)' }
        ], { duration: 520, easing: TapMotion.EASE.spring, fill: 'backwards' });
      });
      try { if (navigator.vibrate) navigator.vibrate(4); } catch (err) { /* noop */ }
    };

    const onPointerUp = (e) => {
      if (!drag || e.pointerId !== drag.pointerId) return;
      finish(e.type === 'pointerup');
    };

    root.addEventListener('pointerdown', onPointerDown);

    root.addEventListener('keydown', (e) => {
      const grip = e.target.closest('[data-drag]');
      if (!grip) return;
      if (e.key !== 'ArrowUp' && e.key !== 'ArrowDown') return;
      e.preventDefault();
      const cards = cardsOf();
      const card = grip.closest('.act-card');
      const i = cards.indexOf(card);
      const j = e.key === 'ArrowUp' ? i - 1 : i + 1;
      if (i < 0 || j < 0 || j >= cards.length) return;
      const visual = cards.map((c) => c.getBoundingClientRect().top);
      const tmp = s.actions[i]; s.actions[i] = s.actions[j]; s.actions[j] = tmp;
      saveShortcuts();
      if (e.key === 'ArrowUp') list.insertBefore(cards[i], cards[j]);
      else list.insertBefore(cards[i], cards[j].nextSibling);
      const finalTops = cards.map((c) => c.getBoundingClientRect().top);
      cards.forEach((c, idx) => {
        const delta = visual[idx] - finalTops[idx];
        if (Math.abs(delta) > 0.5) TapMotion.animate(c, [{ transform: 'translateY(' + delta + 'px)' }, { transform: 'none' }], { duration: 440 });
      });
      grip.focus();
    });
  }

  function openRenameSheet(id) {
    const s = getShortcut(id); if (!s) return;
    const html = sheetHead(t('rename'), t('renameHint')) +
      '<input class="field" id="renameInput" type="text" maxlength="40" placeholder="' + esc(t('namePlaceholder')) + '" value="' + esc(L(s.name)) + '">' +
      '<div class="btn-row"><button type="button" class="btn btn-ghost" data-close>' + esc(t('cancel')) + '</button><button type="button" class="btn btn-primary" id="renameSave">' + esc(t('save')) + '</button></div>';
    const overlay = openSheet(html, (ov) => {
      const input = $('#renameInput', ov);
      const btn = $('#renameSave', ov);
      const submit = () => {
        const v = input.value.trim();
        if (!v) { input.focus(); return; }
        if (btn.getAttribute('data-busy') === '1') return;
        const apply = () => { s.name = { fa: v, en: v }; saveShortcuts(); closeSheet(); toast(t('saved')); render(); };
        if (window.TapMotion) TapMotion.buttonFlow(btn, { loadingMs: 240, successMs: 280 }).then(apply);
        else apply();
      };
      setTimeout(() => { input.focus(); input.select(); }, 80);
      btn.addEventListener('click', submit);
      input.addEventListener('keydown', (e) => { if (e.key === 'Enter') submit(); });
    });
  }

  function openIconSheet(id) {
    const s = getShortcut(id); if (!s) return;
    const html = sheetHead(t('chooseIcon')) +
      '<div class="icon-grid">' + GLYPH_CHOICES.map((g) =>
        '<button type="button" class="icon-opt" data-pickicon="' + g + '" aria-selected="' + (s.icon === g ? 'true' : 'false') + '" aria-label="' + g + '">' + icon(g) + '</button>'
      ).join('') + '</div>' +
      '<div class="tint-row">' + TINTS.map((tn) =>
        '<button type="button" class="tint-opt" data-picktint="' + tn + '" aria-selected="' + (s.tint === tn ? 'true' : 'false') + '">' +
          '<span class="tint-dot tint-' + tn + '"></span>' + esc(t('tint_' + tn)) + '</button>'
      ).join('') + '</div>';
    const overlay = openSheet(html);
    overlay.addEventListener('click', (e) => {
      const gi = e.target.closest('[data-pickicon]');
      const ti = e.target.closest('[data-picktint]');
      if (gi) { s.icon = gi.getAttribute('data-pickicon'); saveShortcuts(); closeSheet(); render(); }
      else if (ti) { s.tint = ti.getAttribute('data-picktint'); saveShortcuts(); closeSheet(); render(); }
    });
  }

  function openPillSheet(shortcutId, actionId, slot) {
    const s = getShortcut(shortcutId); if (!s) return;
    const action = (s.actions || []).find((a) => a.id === actionId); if (!action) return;
    const spec = slotSpec(action, slot); if (!spec) return;
    const cur = pv((action.params || {})[slot]);
    let body = '';
    if (spec.kind === 'choice') {
      body = '<div class="opt-list">' + spec.options.map((o) => {
        const label = o[state.lang] != null ? o[state.lang] : o.fa;
        return '<button type="button" class="opt-row" data-optval="' + esc(o.v) + '" aria-selected="' + (String(cur) === String(o.v) ? 'true' : 'false') + '">' +
          '<span class="opt-main"><span class="opt-title">' + esc(label) + '</span></span>' + icon('check', 'opt-check') + '</button>';
      }).join('') + '</div>';
    } else if (spec.kind === 'time') {
      body = '<label class="field-label" for="pillInput">' + esc(spec.label) + '</label>' +
        '<input class="field" id="pillInput" type="time" value="' + esc(/^\d{2}:\d{2}$/.test(cur) ? cur : '07:00') + '">' +
        '<div class="btn-row"><button type="button" class="btn btn-primary btn-block" id="pillSave">' + esc(t('save')) + '</button></div>';
    } else {
      body = '<label class="field-label" for="pillInput">' + esc(spec.label) + '</label>' +
        '<input class="field" id="pillInput" type="text" maxlength="120" autocomplete="off" placeholder="' + esc(spec.label) + '" value="' + esc(cur) + '">' +
        '<div class="btn-row"><button type="button" class="btn btn-primary btn-block" id="pillSave">' + esc(t('save')) + '</button></div>';
    }
    const html = sheetHead(t('chooseValue', { label: spec.label }), truncate(plainSentence(action), 70)) + body;
    const overlay = openSheet(html, (ov) => {
      if (spec.kind === 'choice') return;
      const input = $('#pillInput', ov);
      setTimeout(() => { input.focus(); if (input.select && spec.kind !== 'time') input.select(); }, 80);
      const btn = $('#pillSave', ov);
      const submit = () => {
        if (btn.getAttribute('data-busy') === '1') return;
        const v = input.value.trim();
        const apply = () => {
          action.params = action.params || {};
          action.params[slot] = v || action.params[slot] || '';
          saveShortcuts(); closeSheet(); render();
        };
        if (window.TapMotion) TapMotion.buttonFlow(btn, { loadingMs: 220, successMs: 260 }).then(apply);
        else apply();
      };
      btn.addEventListener('click', submit);
      input.addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); submit(); } });
    });
    if (spec.kind === 'choice') {
      overlay.addEventListener('click', (e) => {
        const o = e.target.closest('[data-optval]');
        if (!o) return;
        action.params = action.params || {};
        action.params[slot] = o.getAttribute('data-optval');
        saveShortcuts(); closeSheet(); render();
      });
    }
  }

  function openAddActionSheet(shortcutId) {
    const s = getShortcut(shortcutId); if (!s) return;
    let cat = 'all';
    let q = '';
    const html = sheetHead(t('addActionTitle')) +
      '<div class="search-box" style="margin-bottom:10px">' + icon('search') + '<input id="addSearch" type="search" autocomplete="off" placeholder="' + esc(t('searchActions')) + '" aria-label="' + esc(t('searchActions')) + '"></div>' +
      '<div class="chips" id="addCats">' +
        ['all'].concat(ACTION_CATS).map((c) => '<button type="button" class="chip" data-cat="' + c + '" aria-pressed="' + (c === 'all' ? 'true' : 'false') + '">' + esc(c === 'all' ? t('catAll') : t('cat_' + c)) + '</button>').join('') +
      '</div>' +
      '<div class="opt-list" id="addList"></div>';

    const overlay = openSheet(html, (ov) => {
      const list = $('#addList', ov);
      const paint = () => {
        const prev = window.TapMotion ? TapMotion.capture(list, '.opt-row[data-flip]', 'data-flip') : null;
        const needle = q.trim().toLowerCase();
        const types = Object.keys(ACTIONS).filter((type) => {
          const spec = ACTIONS[type];
          if (cat !== 'all' && spec.cat !== cat) return false;
          if (!needle) return true;
          return (spec.name.fa + ' ' + spec.name.en + ' ' + type).toLowerCase().indexOf(needle) !== -1;
        });
        list.innerHTML = types.length ? types.map((type) => {
          const spec = ACTIONS[type];
          const demo = { type: type, params: defaultParams(type) };
          return '<button type="button" class="opt-row" data-flip="' + type + '" data-addtype="' + type + '">' +
            badgeHTML(spec.glyph, spec.tint, 'badge-sm') +
            '<span class="opt-main"><span class="opt-title">' + esc(L(spec.name)) + '</span><span class="opt-desc">' + esc(plainSentence(demo)) + '</span></span>' +
            icon('plus') +
          '</button>';
        }).join('') : '<div class="empty-note">' + esc(t('noResults')) + '</div>';
        if (prev) TapMotion.play(list, prev, '.opt-row[data-flip]', 'data-flip', { stagger: 0.016, enter: true, duration: 380 });
      };
      paint();
      $('#addSearch', ov).addEventListener('input', (e) => { q = e.target.value; paint(); });
      $('#addCats', ov).addEventListener('click', (e) => {
        const chip = e.target.closest('[data-cat]');
        if (!chip) return;
        cat = chip.getAttribute('data-cat');
        $all('.chip', $('#addCats', ov)).forEach((c) => c.setAttribute('aria-pressed', c === chip ? 'true' : 'false'));
        paint();
      });
      list.addEventListener('click', (e) => {
        const row = e.target.closest('[data-addtype]');
        if (!row) return;
        const type = row.getAttribute('data-addtype');
        s.actions = s.actions || [];
        s.actions.push({ id: uid('a'), type: type, params: defaultParams(type) });
        saveShortcuts();
        closeSheet();
        render();
        toast(t('saved'));
      });
    });
  }

  /* ------------------------------------------------------------
     11. Gallery view
     ------------------------------------------------------------ */
  function renderGallery(main) {
    const rows = GALLERY_CATS.map((cat) => {
      const items = GALLERY.filter((g) => g.cat === cat);
      if (!items.length) return '';
      return '<section class="g-row">' +
        '<div class="g-row-head"><h2 class="g-row-title">' + esc(t('cat_' + cat)) + '</h2><span class="section-count">' + nfHTML(items.length) + '</span></div>' +
        '<div class="g-scroll">' + items.map((g) =>
          '<button type="button" class="g-card" data-gid="' + g.gid + '">' +
            badgeHTML(g.icon, g.tint) +
            '<div class="g-card-title">' + esc(L(g.name)) + '</div>' +
            '<div class="g-card-desc">' + esc(L(g.desc)) + '</div>' +
          '</button>'
        ).join('') + '</div>' +
      '</section>';
    }).join('');
    main.innerHTML =
      '<div class="page-head"><h1 class="page-title">' + revealHTML(t('gallery')) + '</h1><p class="page-sub">' + esc(t('gallerySub')) + '</p></div>' + rows;
    main.addEventListener('click', (e) => {
      const card = e.target.closest('[data-gid]');
      if (card) openGalleryDetail(card.getAttribute('data-gid'));
    });
  }
  function openGalleryDetail(gid) {
    const g = GALLERY.find((x) => x.gid === gid); if (!g) return;
    const preview = g.actions.map((a) => {
      const spec = ACTIONS[a.type];
      const demo = { type: a.type, params: a.params };
      return '<div class="preview-row">' + badgeHTML(spec.glyph, spec.tint, 'badge-sm') + '<span>' + esc(plainSentence(demo)) + '</span></div>';
    }).join('');
    const html = sheetHead(L(g.name), L(g.desc)) +
      '<div style="display:flex;align-items:center;gap:14px;margin-top:8px">' +
        badgeHTML(g.icon, g.tint, 'badge-xl') +
        '<span class="section-count">' + esc(t('actionsCount', { n: nd(g.actions.length) })) + '</span>' +
      '</div>' +
      '<div class="preview-list">' + preview + '</div>' +
      '<div class="btn-row"><button type="button" class="btn btn-primary btn-block" id="galleryAdd">' + icon('plus') + esc(t('addToLibrary')) + '</button></div>';
    const overlay = openSheet(html, (ov) => {
      const btn = $('#galleryAdd', ov);
      btn.addEventListener('click', () => {
        if (btn.getAttribute('data-busy') === '1') return;
        const apply = () => {
          const fresh = clone(g);
          const s = { id: uid('sc'), galleryId: g.gid, icon: fresh.icon, tint: fresh.tint, name: { fa: fresh.name.fa, en: fresh.name.en }, actions: fresh.actions.map((a) => { a.id = uid('a'); return a; }) };
          shortcuts.unshift(s);
          saveShortcuts();
          closeSheet();
          toast(t('added'));
        };
        if (window.TapMotion) TapMotion.buttonFlow(btn, { loadingMs: 320, successMs: 340 }).then(apply);
        else apply();
      });
    });
  }

  /* ------------------------------------------------------------
     12. Friends & shared view
     ------------------------------------------------------------ */
  const AV_TINTS = ['', 'avatar-steel', 'avatar-sky'];
  function avatarHTML(acc, cls) {
    const ch = (acc.displayName || acc.username || '?').trim().charAt(0).toUpperCase();
    const tint = AV_TINTS[(acc.username || '').length % AV_TINTS.length];
    return '<span class="avatar ' + (cls || '') + ' ' + tint + '">' + esc(ch) + '</span>';
  }
  function errMsg(code) {
    const map = { username_taken: 'usernameTaken', invalid_username: 'needUsername', invalid_name: 'needName', not_found: 'noAccount', invalid_code: 'friendNotFound', already_friend: 'alreadyFriend', self: 'cannotAddSelf', unknown_account: 'needFriend' };
    return t(map[code] || 'noAccount');
  }
  function renderFriends(main) {
    const me = social.session;
    let html = '<div class="page-head"><h1 class="page-title">' + revealHTML(t('friends')) + '</h1><p class="page-sub">' + esc(t('friendsSub')) + '</p></div>';

    /* --- account --- */
    if (!me) {
      html += '<div class="card acct-card">' +
        '<div class="acct-row">' + badgeHTML('user', 'violet', 'badge-lg') +
          '<div class="acct-info"><div class="acct-name">' + esc(t('signedOutTitle')) + '</div></div>' +
        '</div>' +
        '<p class="acct-desc">' + esc(t('signedOutDesc')) + '</p>' +
        '<div class="btn-row" style="margin-top:2px">' +
          '<button type="button" class="btn btn-primary" data-auth="signup">' + esc(t('createAccount')) + '</button>' +
          '<button type="button" class="btn btn-ghost" data-auth="signin">' + esc(t('signIn')) + '</button>' +
        '</div>' +
      '</div>';
    } else {
      html += '<div class="card acct-card">' +
        '<div class="acct-row">' + avatarHTML(me) +
          '<div class="acct-info"><div class="acct-name">' + esc(me.displayName) + '</div><div class="acct-user">@' + esc(me.username) + '</div></div>' +
          '<button type="button" class="icon-btn" data-auth="account" aria-label="' + esc(t('yourAccount')) + '">' + icon('pencil') + '</button>' +
        '</div>' +
        '<div class="acct-code-row">' +
          '<div><div class="acct-code-label">' + esc(t('yourCode')) + '</div><div class="code-big" dir="ltr">' + esc(me.code) + '</div></div>' +
          '<button type="button" class="copy-chip" data-copy="' + esc(me.code) + '">' + icon('copy') + '<span>' + esc(t('copyCode')) + '</span></button>' +
        '</div>' +
      '</div>';
    }

    /* --- add friend + suggestions --- */
    if (me) {
      html += '<div class="section-head"><h2 class="section-title">' + esc(t('addFriend')) + '</h2></div>' +
        '<div class="card">' +
          '<form class="friend-form" id="friendForm" novalidate style="margin-top:0">' +
            '<input class="field" id="friendCodeInput" type="text" autocomplete="off" autocapitalize="characters" spellcheck="false" maxlength="10" placeholder="' + esc(t('addFriendPlaceholder')) + '" aria-label="' + esc(t('addFriend')) + '">' +
            '<button type="submit" class="btn btn-primary">' + esc(t('add')) + '</button>' +
          '</form>' +
          '<div class="form-error" id="friendErr" hidden></div>';
      if (social.suggestions.length) {
        html += '<div class="acct-code-label" style="margin-top:16px">' + esc(t('suggested')) + '</div><div class="suggest-row">' +
          social.suggestions.map((a) => suggestCardHTML(a)).join('') + '</div>';
      }
      html += '</div>';
    } else if (social.suggestions.length) {
      html += '<div class="section-head"><h2 class="section-title">' + esc(t('suggested')) + '</h2></div>' +
        '<div class="suggest-row" style="margin-top:0">' + social.suggestions.map((a) => suggestCardHTML(a)).join('') + '</div>';
    }

    /* --- friends list --- */
    if (me) {
      html += '<div class="section-head"><h2 class="section-title">' + esc(t('myFriends')) + '</h2><span class="section-count">' + nfHTML(social.friends.length) + '</span></div>';
      if (!social.friends.length) {
        html += '<div class="empty-box">' + esc(t('noFriends')) + '</div>';
      } else {
        html += '<div class="card" style="padding:4px 14px">' + social.friends.map((f) =>
          '<div class="friend-row">' + avatarHTML(f, 'avatar-sm') +
            '<div class="acct-info"><div class="acct-name" style="font-size:14.5px">' + esc(f.displayName) + '</div><div class="acct-user" style="font-size:12px">@' + esc(f.username) + ' · <span class="friend-code">' + esc(f.code) + '</span></div></div>' +
            '<button type="button" class="friend-remove" data-friend-remove="' + esc(f.id) + '" aria-label="' + esc(t('removeFriend')) + '">' + icon('x') + '</button>' +
          '</div>'
        ).join('') + '</div>';
      }

      /* --- shared --- */
      html += '<div class="section-head"><h2 class="section-title">' + esc(t('shared')) + '</h2></div>' +
        '<div class="shared-actions" style="margin-bottom:10px">' +
          '<button type="button" class="btn btn-ghost btn-sm" data-newtask="1">' + icon('plus') + esc(t('newTask')) + '</button>' +
          '<button type="button" class="btn btn-ghost btn-sm" data-sharesheet="1">' + icon('share') + esc(t('shareShortcutBtn')) + '</button>' +
        '</div>';
      if (!social.shared.length) {
        html += '<div class="empty-box">' + esc(t('sharedEmpty')) + '</div>';
      } else {
        html += '<div class="shared-list">' + social.shared.map(sharedCardHTML).join('') + '</div>' +
          '<p class="footnote">' + esc(t('sharedByHint')) + '</p>';
      }
    }

    html += '<p class="footnote">' + esc(t('footnote')) + '</p>';
    main.innerHTML = html;

    /* --- events --- */
    main.addEventListener('click', (e) => {
      const auth = e.target.closest('[data-auth]');
      if (auth) {
        const mode = auth.getAttribute('data-auth');
        if (mode === 'account') openAccountSheet(); else openAuthSheet(mode);
        return;
      }
      const cp = e.target.closest('[data-copy]');
      if (cp) { copyText(cp.getAttribute('data-copy')).then((ok) => { if (ok) { copyFeedback(cp); toast(t('copied')); } }); return; }
      const sug = e.target.closest('[data-suggest-add]');
      if (sug) { tryAddFriend(sug.getAttribute('data-suggest-add')); return; }
      const fr = e.target.closest('[data-friend-remove]');
      if (fr) {
        TapAPI.removeFriend(fr.getAttribute('data-friend-remove')).then(async () => { await afterSocialChange(); });
        return;
      }
      const st = e.target.closest('[data-shared-toggle]');
      if (st) { TapAPI.toggleShared(st.getAttribute('data-shared-toggle')).then(async () => { await afterSocialChange(); }); return; }
      const sd = e.target.closest('[data-shared-del]');
      if (sd) { TapAPI.deleteShared(sd.getAttribute('data-shared-del')).then(async () => { await afterSocialChange(); toast(t('deleted')); }); return; }
      const sr = e.target.closest('[data-shared-run]');
      if (sr) {
        const item = social.shared.find((x) => x.id === sr.getAttribute('data-shared-run'));
        if (item && item.shortcut) runShortcut(item.shortcut);
        return;
      }
      const nt = e.target.closest('[data-newtask]');
      if (nt) { openNewTaskSheet(); return; }
      const ss = e.target.closest('[data-sharesheet]');
      if (ss) { openSharePickerSheet(); return; }
    });

    const form = $('#friendForm', main);
    if (form) {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        const input = $('#friendCodeInput', main);
        tryAddFriend(input.value);
      });
    }
  }
  function suggestCardHTML(a) {
    return '<div class="suggest-card">' + avatarHTML(a, 'avatar-sm') +
      '<div class="acct-info"><div class="acct-name">' + esc(a.displayName) + '</div><div class="acct-user">@' + esc(a.username) + ' · <span class="friend-code">' + esc(a.code) + '</span></div></div>' +
      '<button type="button" class="mini-add" data-suggest-add="' + esc(a.code) + '">' + esc(t('add')) + '</button>' +
    '</div>';
  }
  function sharedCardHTML(item) {
    const partnerName = item.partner ? item.partner.displayName : '';
    const meta = [t(item.kind), t('withFriend', { name: partnerName }), item.mine ? t('byYou') : t('byThem', { name: partnerName })].join(' · ');
    if (item.kind === 'task') {
      return '<div class="shared-card task-card' + (item.done ? ' done' : '') + '">' +
        '<button type="button" class="check-btn" role="checkbox" aria-checked="' + (item.done ? 'true' : 'false') + '" data-shared-toggle="' + esc(item.id) + '" aria-label="' + esc(item.title) + '">' + icon('check') + '</button>' +
        '<div class="shared-main"><div class="shared-title">' + esc(item.title) + '</div><div class="shared-meta">' + esc(meta) + '</div></div>' +
        '<button type="button" class="icon-del" data-shared-del="' + esc(item.id) + '" aria-label="' + esc(t('delete')) + '">' + icon('x') + '</button>' +
      '</div>';
    }
    const sc = item.shortcut || { icon: 'bolt', tint: 'sky' };
    return '<div class="shared-card shortcut-card' + (item.done ? ' done' : '') + '" data-shared-run="' + esc(item.id) + '" role="button" tabindex="0">' +
      badgeHTML(sc.icon, sc.tint, 'badge-sm') +
      '<div class="shared-main"><div class="shared-title">' + esc(L(sc.name)) + '</div><div class="shared-meta">' + esc(meta) + ' · ' + esc(t('actionsCount', { n: nd((sc.actions || []).length) })) + '</div></div>' +
      '<div class="row-end">' +
        '<button type="button" class="mini-add" data-shared-run="' + esc(item.id) + '">' + esc(t('run')) + '</button>' +
        '<button type="button" class="icon-del" data-shared-del="' + esc(item.id) + '" aria-label="' + esc(t('delete')) + '">' + icon('x') + '</button>' +
      '</div>' +
    '</div>';
  }

  function showErr(sel, msg) {
    const el = $(sel);
    if (!el) return;
    if (!msg) { el.hidden = true; el.textContent = ''; }
    else { el.hidden = false; el.textContent = msg; }
  }
  async function tryAddFriend(code) {
    const raw = String(code || '').trim().toUpperCase();
    if (!raw) {
      if (!social.session) { openAuthSheet('signup'); return; }
      showErr('#friendErr', t('friendNotFound')); return;
    }
    if (!social.session) { pendingFriendCode = raw; openAuthSheet('signup'); return; }
    try {
      const acc = await TapAPI.addFriend(raw);
      pendingFriendCode = null;
      await afterSocialChange();
      toast(t('friendAdded', { name: acc.displayName }));
    } catch (e) {
      if (e && e.code === 'not_found') { pendingFriendCode = raw; openAuthSheet('signup'); return; }
      showErr('#friendErr', errMsg(e && e.code));
    }
  }

  /* --- auth sheets --- */
  let authTab = 'signup';
  function openAuthSheet(tab, after) {
    authTab = tab || 'signup';
    if (after) pendingAfterAuth = after;
    const html = sheetHead(t('authSub')) +
      '<div class="seg" id="authSeg">' +
        '<button type="button" data-authtab="signup" aria-selected="' + (authTab === 'signup' ? 'true' : 'false') + '">' + esc(t('signupTab')) + '</button>' +
        '<button type="button" data-authtab="signin" aria-selected="' + (authTab === 'signin' ? 'true' : 'false') + '">' + esc(t('signinTab')) + '</button>' +
      '</div>' +
      '<div id="authBody"></div>';
    const overlay = openSheet(html, (ov) => {
      const paint = () => {
        const segEl = $('#authSeg', ov);
        if (segEl) segEl.dataset.active = authTab;
        $all('[data-authtab]', ov).forEach((b) => b.setAttribute('aria-selected', b.getAttribute('data-authtab') === authTab ? 'true' : 'false'));
        const body = $('#authBody', ov);
        if (authTab === 'signup') {
          body.innerHTML =
            (pendingFriendCode ? '<p class="sheet-sub">' + esc(t('pendingFriend', { code: pendingFriendCode })) + '</p>' : '') +
            '<label class="field-label" for="suName">' + esc(t('displayName')) + '</label>' +
            '<input class="field" id="suName" type="text" maxlength="32" autocomplete="nickname" placeholder="' + esc(t('displayName')) + '" value="' + esc((ov.getAttribute('data-last-name') || '')) + '">' +
            '<label class="field-label" for="suUsername">' + esc(t('username')) + '</label>' +
            '<div class="field-wrap has-prefix"><span class="field-prefix">@</span><input class="field" id="suUsername" type="text" maxlength="16" autocomplete="off" autocapitalize="none" spellcheck="false" placeholder="alireza" dir="ltr" style="text-align:start"></div>' +
            '<div class="acct-code-label" style="margin-top:6px">' + esc(t('usernameHint')) + '</div>' +
            '<div class="form-error" id="authErr" hidden></div>' +
            '<div class="btn-row"><button type="button" class="btn btn-primary btn-block" id="suSubmit">' + esc(t('createAccount')) + '</button></div>';
          const suBtn = $('#suSubmit', body);
          const submit = () => {
            if (!suBtn || suBtn.getAttribute('data-busy') === '1') return;
            const run = async () => {
              const nameEl = $('#suName', body), userEl = $('#suUsername', body);
              showErr('#authErr', '');
              try {
                const acc = await TapAPI.signUp({ displayName: nameEl.value, username: userEl.value });
                await finishAuth(acc);
              } catch (e) { showErr('#authErr', errMsg(e && e.code)); }
            };
            if (window.TapMotion) TapMotion.buttonFlow(suBtn, { loadingMs: 280, successMs: 240 }).then(run);
            else run();
          };
          suBtn.addEventListener('click', submit);
          $all('input', body).forEach((inp) => inp.addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); submit(); } }));
          setTimeout(() => { const n = $('#suName', body); if (n) n.focus(); }, 90);
        } else {
          TapAPI.listAccounts().then((accs) => {
            body.innerHTML =
              '<div class="acct-code-label" style="margin-top:12px">' + esc(t('existingAccounts')) + '</div>' +
              '<div class="opt-list">' + accs.map((a) =>
                '<button type="button" class="opt-row" data-signin-id="' + esc(a.id) + '">' + avatarHTML(a, 'avatar-sm') +
                  '<span class="opt-main"><span class="opt-title">' + esc(a.displayName) + ' <span class="acct-user" style="font-size:12px;font-weight:500">@' + esc(a.username) + '</span></span><span class="opt-desc"><span class="friend-code">' + esc(a.code) + '</span></span></span>' +
                '</button>'
              ).join('') + '</div>' +
              '<label class="field-label" for="siQuery">' + esc(t('signInHint')) + '</label>' +
              '<input class="field" id="siQuery" type="text" autocomplete="off" autocapitalize="none" spellcheck="false" placeholder="' + esc(t('signInHint')) + '" dir="ltr" style="text-align:start">' +
              '<div class="form-error" id="authErr" hidden></div>' +
              '<div class="btn-row"><button type="button" class="btn btn-ghost btn-block" id="siSubmit">' + esc(t('signIn')) + '</button></div>';
            body.addEventListener('click', async (e) => {
              const row = e.target.closest('[data-signin-id]');
              if (!row) return;
              try { const acc = await TapAPI.signIn(row.getAttribute('data-signin-id')); await finishAuth(acc); }
              catch (err) { showErr('#authErr', errMsg(err && err.code)); }
            });
            const submit = async () => {
              showErr('#authErr', '');
              try { const acc = await TapAPI.signInWith($('#siQuery', body).value); await finishAuth(acc); }
              catch (err) { showErr('#authErr', errMsg(err && err.code)); }
            };
            $('#siSubmit', body).addEventListener('click', submit);
            $('#siQuery', body).addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); submit(); } });
          });
        }
      };
      paint();
      ov.addEventListener('click', (e) => {
        const tabBtn = e.target.closest('[data-authtab]');
        if (tabBtn) { authTab = tabBtn.getAttribute('data-authtab'); paint(); }
      });
    });
  }
  let pendingAfterAuth = null;
  async function finishAuth(acc) {
    closeSheet();
    let added = null;
    if (pendingFriendCode) {
      try { added = await TapAPI.addFriend(pendingFriendCode); } catch (e) { /* ignore */ }
      pendingFriendCode = null;
    }
    await afterSocialChange();
    if (added) toast(t('friendAdded', { name: added.displayName }));
    else toast(authTab === 'signup' ? t('accountCreated') : t('signedIn'));
    if (pendingAfterAuth) { const fn = pendingAfterAuth; pendingAfterAuth = null; fn(acc); }
  }
  function openAccountSheet() {
    const me = social.session; if (!me) { openAuthSheet('signup'); return; }
    const html = sheetHead(t('yourAccount')) +
      '<div style="display:flex;align-items:center;gap:14px;margin:6px 0 14px">' + avatarHTML(me) +
        '<div class="acct-info"><div class="acct-name">' + esc(me.displayName) + '</div><div class="acct-user">@' + esc(me.username) + '</div></div>' +
      '</div>' +
      '<div class="acct-code-row" style="margin-bottom:6px">' +
        '<div><div class="acct-code-label">' + esc(t('yourCode')) + '</div><div class="code-big" dir="ltr">' + esc(me.code) + '</div></div>' +
        '<button type="button" class="copy-chip" data-copy="' + esc(me.code) + '">' + icon('copy') + '<span>' + esc(t('copyCode')) + '</span></button>' +
      '</div>' +
      '<div class="btn-row"><button type="button" class="btn btn-ghost" data-acct="switch">' + icon('swap', 'dir-icon') + esc(t('switchAccount')) + '</button>' +
      '<button type="button" class="btn btn-ghost" data-acct="signout">' + icon('logout', 'dir-icon') + esc(t('signOut')) + '</button></div>';
    const overlay = openSheet(html, (ov) => {
      ov.addEventListener('click', async (e) => {
        const cp = e.target.closest('[data-copy]');
        if (cp) { copyText(cp.getAttribute('data-copy')).then((ok) => { if (ok) { copyFeedback(cp); toast(t('copied')); } }); return; }
        const b = e.target.closest('[data-acct]');
        if (!b) return;
        const act = b.getAttribute('data-acct');
        if (act === 'switch') { openAuthSheet('signin'); }
        else if (act === 'signout') { closeSheet(); await TapAPI.signOut(); await afterSocialChange(); toast(t('signedOut')); }
      });
    });
  }

  /* --- shared task creation --- */
  function friendPickHTML(friends, selectedId, name) {
    return friends.map((f) =>
      '<label class="pick-row"><input type="radio" name="' + name + '" value="' + esc(f.id) + '"' + (f.id === selectedId ? ' checked' : '') + '>' + avatarHTML(f, 'avatar-sm') +
      '<span class="pick-main"><span class="acct-name" style="font-size:14.5px">' + esc(f.displayName) + '</span><span class="friend-code">@' + esc(f.username) + '</span></span></label>'
    ).join('');
  }
  function openNewTaskSheet() {
    if (!social.friends.length) { toast(t('needFriend')); return; }
    if (!social.session) { openAuthSheet('signup'); return; }
    const html = sheetHead(t('newTaskTitle')) +
      '<label class="field-label" for="taskTitle">' + esc(t('task')) + '</label>' +
      '<input class="field" id="taskTitle" type="text" maxlength="80" placeholder="' + esc(t('taskTitlePlaceholder')) + '">' +
      '<label class="field-label">' + esc(t('pickFriend')) + '</label>' +
      '<div class="pick-list">' + friendPickHTML(social.friends, social.friends[0].id, 'taskFriend') + '</div>' +
      '<div class="form-error" id="taskErr" hidden></div>' +
      '<div class="btn-row"><button type="button" class="btn btn-primary btn-block" id="taskCreate">' + esc(t('create')) + '</button></div>';
    const overlay = openSheet(html, (ov) => {
      setTimeout(() => { const el = $('#taskTitle', ov); if (el) el.focus(); }, 90);
      const createBtn = $('#taskCreate', ov);
      const submit = () => {
        if (createBtn.getAttribute('data-busy') === '1') return;
        const title = $('#taskTitle', ov).value.trim();
        const radio = $('input[name="taskFriend"]:checked', ov);
        if (!title) { showErr('#taskErr', t('needTitle')); return; }
        const run = async () => {
          try {
            await TapAPI.createSharedTask({ withId: radio ? radio.value : social.friends[0].id, title: title });
            closeSheet(); await afterSocialChange(); toast(t('sharedCreated'));
          } catch (e) { showErr('#taskErr', errMsg(e && e.code)); }
        };
        if (window.TapMotion) TapMotion.buttonFlow(createBtn, { loadingMs: 260, successMs: 300 }).then(run);
        else run();
      };
      createBtn.addEventListener('click', submit);
      $('#taskTitle', ov).addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); submit(); } });
    });
  }
  function openSharePickerSheet(preId) {
    if (!social.session) { openAuthSheet('signup'); return; }
    if (!social.friends.length) { toast(t('needFriend')); return; }
    let chosenShortcut = preId || null;
    const html = sheetHead(t('shareShortcutTitle')) +
      '<label class="field-label">' + esc(t('pickFriend')) + '</label>' +
      '<div class="pick-list">' + friendPickHTML(social.friends, social.friends[0].id, 'shareFriend') + '</div>' +
      '<label class="field-label">' + esc(t('pickShortcut')) + '</label>' +
      (shortcuts.length
        ? '<div class="opt-list" id="shareShortcutList">' + shortcuts.map((s) =>
            '<button type="button" class="opt-row" data-pickshare="' + esc(s.id) + '" aria-selected="' + (chosenShortcut === s.id ? 'true' : 'false') + '">' + badgeHTML(s.icon, s.tint, 'badge-sm') +
            '<span class="opt-main"><span class="opt-title">' + esc(L(s.name)) + '</span><span class="opt-desc">' + esc(t('actionsCount', { n: nd((s.actions || []).length) })) + '</span></span>' + icon('check', 'opt-check') + '</button>'
          ).join('') + '</div>'
        : '<div class="empty-box">' + esc(t('noShortcutsToShare')) + '</div>') +
      '<div class="form-error" id="shareErr" hidden></div>' +
      '<div class="btn-row"><button type="button" class="btn btn-primary btn-block" id="shareCreate"' + (shortcuts.length ? '' : ' disabled') + '>' + esc(t('create')) + '</button></div>';
    const overlay = openSheet(html, (ov) => {
      ov.addEventListener('click', (e) => {
        const row = e.target.closest('[data-pickshare]');
        if (!row) return;
        chosenShortcut = row.getAttribute('data-pickshare');
        $all('[data-pickshare]', ov).forEach((r) => r.setAttribute('aria-selected', r === row ? 'true' : 'false'));
      });
      const shareBtn = $('#shareCreate', ov);
      shareBtn.addEventListener('click', async () => {
        if (shareBtn.getAttribute('data-busy') === '1') return;
        if (!chosenShortcut) { showErr('#shareErr', t('pickShortcut')); return; }
        const radio = $('input[name="shareFriend"]:checked', ov);
        const s = getShortcut(chosenShortcut);
        if (!s) return;
        if (window.TapMotion) await TapMotion.buttonFlow(shareBtn, { loadingMs: 260, successMs: 280 });
        try {
          await TapAPI.shareShortcut({ withId: radio ? radio.value : social.friends[0].id, shortcut: s });
          closeSheet(); await afterSocialChange(); toast(t('sharedCreated'));
        } catch (e) { showErr('#shareErr', errMsg(e && e.code)); }
      });
    });
  }

  /* ------------------------------------------------------------
     13. Router + boot
     ------------------------------------------------------------ */
  function parseHash() {
    const h = location.hash.replace(/^#\/?/, '');
    const parts = h.split('/');
    if (parts[0] === 'editor' && parts[1]) return { view: 'editor', id: decodeURIComponent(parts[1]) };
    if (parts[0] === 'gallery' || parts[0] === 'friends' || parts[0] === 'library') return { view: 'tabs', tab: parts[0] };
    return { view: 'tabs', tab: 'library' };
  }
  function render() {
    const r = parseHash();
    const prevView = state.view;
    if (r.view === 'editor') {
      if (prevView === 'tabs') state.lastTab = state.tab;
    } else {
      state.tab = r.tab;
    }
    state.view = r.view;
    document.body.classList.toggle('in-editor', r.view === 'editor');
    applyPrefs();
    renderTopbar();
    renderTabs();
    // Replace <main> with a clean clone on every render so view-level
    // listeners registered inside renderGallery / renderFriends never stack.
    let main = document.getElementById('main');
    const fresh = main.cloneNode(false);
    main.replaceWith(fresh);
    main = fresh;
    const viewKey = r.view + ':' + (r.id || state.tab);
    if (render._key !== viewKey && window.TapMotion && !TapMotion.reduced()) {
      fresh.classList.add('v-enter');
      setTimeout(() => fresh.classList.remove('v-enter'), 480);
    }
    render._key = viewKey;
    if (r.view === 'editor') {
      renderEditor(main, r.id);
    } else if (state.tab === 'gallery') {
      renderGallery(main);
    } else if (state.tab === 'friends') {
      renderFriends(main);
    } else {
      renderLibrary(main);
    }
    window.scrollTo(0, 0);
  }
  async function refreshSocial() {
    social.session = await TapAPI.getSession();
    if (social.session) {
      social.friends = await TapAPI.friends();
      social.suggestions = await TapAPI.suggestions();
      social.shared = await TapAPI.shared();
    } else {
      social.friends = [];
      social.shared = [];
      social.suggestions = await TapAPI.suggestions();
    }
  }
  async function afterSocialChange() {
    await refreshSocial();
    render();
  }

  function init() {
    loadPrefs();
    loadShortcuts();
    initHud();

    /* topbar */
    $('#langSeg').addEventListener('click', (e) => {
      const b = e.target.closest('[data-lang]');
      if (!b) return;
      const nl = b.getAttribute('data-lang');
      if (nl === state.lang) return;
      const mutate = () => { state.lang = nl; savePrefs(); render(); };
      if (window.TapMotion) TapMotion.transition(mutate, { mode: 'lang' });
      else mutate();
    });
    $('#themeBtn').addEventListener('click', (e) => {
      const rect = e.currentTarget.getBoundingClientRect();
      const mutate = () => { state.theme = state.theme === 'dark' ? 'light' : 'dark'; savePrefs(); render(); };
      if (window.TapMotion) TapMotion.transition(mutate, { mode: 'theme', x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 });
      else mutate();
    });

    /* tactile press feedback (mouse + touch) */
    const pressSel = '.tile, .g-card, .btn, .icon-btn, .tab-btn, .chip, .mini-add, .add-action, .fab-run, .ed-done, .switch, .copy-chip, .shared-card, .opt-row, .sheet-close, .tint-opt, .icon-opt';
    let pressedEl = null;
    document.addEventListener('pointerdown', (e) => {
      const el = e.target.closest(pressSel);
      if (!el) return;
      if (pressedEl && pressedEl !== el) pressedEl.classList.remove('pressing');
      el.classList.add('pressing');
      pressedEl = el;
    }, { passive: true });
    const clearPress = () => { if (pressedEl) { pressedEl.classList.remove('pressing'); pressedEl = null; } };
    document.addEventListener('pointerup', clearPress, true);
    document.addEventListener('pointercancel', clearPress, true);
    window.addEventListener('blur', clearPress);
    $('#accountBtn').addEventListener('click', () => {
      if (social.session) openAccountSheet(); else openAuthSheet('signup');
    });
    document.getElementById('tabbar').addEventListener('click', (e) => {
      const b = e.target.closest('[data-tab]');
      if (b) navigate(b.getAttribute('data-tab'));
    });
    /* close buttons inside sheets */
    document.getElementById('sheetRoot').addEventListener('click', (e) => {
      if (e.target.closest('[data-close]')) closeSheet();
    });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && sheetOpen) closeSheet(); });

    window.addEventListener('hashchange', () => { closeSheet(); render(); });

    if (!location.hash) { history.replaceState(null, '', '#/library'); }

    refreshSocial().then(render);
    if (!window.__TAPCARD_NO_SW__ && 'serviceWorker' in navigator) {
      window.addEventListener('load', () => { navigator.serviceWorker.register('./sw.js').catch(() => {}); });
    }
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
