// 观照官网 — 轻量交互
(function () {
  'use strict';

  var doc = document.documentElement;
  var nav = document.getElementById('nav');
  var scrollBar = document.getElementById('scrollBar');
  var themeToggle = document.getElementById('themeToggle');
  var metaTheme = document.querySelector('meta[name="theme-color"]');
  var currentLang = 'zh';

  /* ---------- 滚动进度与导航状态 ---------- */
  var ticking = false;

  function onScroll() {
    if (ticking) return;
    ticking = true;
    window.requestAnimationFrame(function () {
      var top = window.scrollY || window.pageYOffset;
      var max = doc.scrollHeight - window.innerHeight;
      if (scrollBar) {
        scrollBar.style.width = (max > 0 ? (top / max) * 100 : 0) + '%';
      }
      if (nav) {
        nav.classList.toggle('is-scrolled', top > 24);
      }
      ticking = false;
    });
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- 入场动效 ---------- */
  var reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('in');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -6% 0px' }
    );
    reveals.forEach(function (el) {
      observer.observe(el);
    });
  } else {
    reveals.forEach(function (el) {
      el.classList.add('in');
    });
  }

  /* ---------- 夜观模式 ---------- */
  var STORAGE_KEY = 'guanzhao-theme';

  function applyTheme(theme) {
    doc.setAttribute('data-theme', theme);
    if (themeToggle) {
      themeToggle.setAttribute('aria-pressed', theme === 'dark' ? 'true' : 'false');
      if (currentLang === 'en') {
        themeToggle.setAttribute('aria-label', theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode');
      } else {
        themeToggle.setAttribute('aria-label', theme === 'dark' ? '切换浅色模式' : '切换深色模式');
      }
    }
    if (metaTheme) {
      metaTheme.setAttribute('content', theme === 'dark' ? '#141a17' : '#f6f3ea');
    }
  }

  var saved = null;
  try {
    saved = window.localStorage.getItem(STORAGE_KEY);
  } catch (err) {
    saved = null;
  }
  var prefersDark =
    window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  applyTheme(saved === 'dark' || saved === 'light' ? saved : prefersDark ? 'dark' : 'light');

  if (themeToggle) {
    themeToggle.addEventListener('click', function () {
      var next = doc.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      applyTheme(next);
      try {
        window.localStorage.setItem(STORAGE_KEY, next);
      } catch (err) {
        /* 忽略隐私模式下的存储限制 */
      }
    });
  }

  /* ---------- 中英双语 ---------- */
  var LANG_KEY = 'guanzhao-lang';
  var langToggle = document.getElementById('langToggle');
  var langLabel = document.getElementById('langLabel');

  var EN_TEXT = {
    '东方静心应用 · MINDFULNESS & CLASSICS': 'MINDFULNESS APP · EASTERN WISDOM',
    '观照自心 · 安住当下': 'Observe the mind · Abide in the present',
    '在喧嚣与信息之间，留一方安静给自己。冥想引导、自然声场、九部国学经典与修心日记，都在这里。': 'Between the noise and the endless feeds, keep a quiet place for yourself. Guided meditation, natural soundscapes, nine Chinese classics, and a reflective journal — all here.',
    '下载安卓版': 'Download for Android',
    '了解功能': 'Explore features',
    '约 123 MB': 'About 123 MB',
    '免费体验版': 'Free beta',
    'iOS 与 HarmonyOS 版本正在准备中。': 'iOS and HarmonyOS versions are on the way.',

    '十一月廿二 · 星期六': 'Nov 22 · Saturday',
    '早安，旅人': 'Good morning, traveler',
    '连续修行': 'Streak',
    '天': 'days',
    '本月': 'This month',
    '今日智慧 · DAILY WISDOM': 'DAILY WISDOM · TODAY',
    '应无所住，': 'Dwell nowhere,',
    '而生其心。': 'yet let the mind arise.',
    '——《金刚经》第十品': '— Diamond Sutra · Chapter 10',
    '推荐冥想': 'Recommended',
    '查看全部': 'See all',
    '晨间唤醒': 'Morning Awakening',
    '10 分钟 · 引导': '10 min · Guided',
    '睡前放松': 'Sleep Relaxation',
    '15 分钟 · 引导': '15 min · Guided',
    '今日修行': "Today's practice",
    '冥想': 'Meditate',
    '晨间唤醒 · 10 分钟': 'Morning Awakening · 10 min',
    '阅读': 'Read',
    '打开一篇经典读一读': 'Open a classic and read',
    '日记': 'Journal',
    '记录此刻的情绪与念头': "Note this moment's feelings and thoughts",
    '不急于抵达，允许自己慢慢来。': 'No rush. Let yourself take your time.',
    '首页': 'Home',
    '精进': 'Practice',
    '成长': 'Growth',
    '我的': 'Me',
    '今日一偈': 'Verse of the day',
    '心无挂碍，无有恐怖。': 'No hindrance in the mind, no fear.',
    '《心经》': 'Heart Sutra',
    '天连续修行': 'day streak',
    '向下': 'Scroll',

    '理念': 'Philosophy',
    '功能': 'Features',
    '界面': 'Screens',
    '典藏': 'Library',
    '下载': 'Download',
    '问答': 'FAQ',
    '下载体验': 'Get the app',
    '理念 · OUR INTENT': 'PHILOSOPHY · OUR INTENT',
    '不是逃离喧嚣，': 'Not an escape from the noise,',
    '而是学会在其中安住。': 'but learning to abide within it.',
    '「观照」二字，取自佛家“观照自心”。我们不急着让你清空念头，也不承诺一夜之间变得平静，只是陪你坐下来，看见呼吸，看见情绪，看见那些反复出现的念头。': 'The name Guanzhao comes from a Buddhist phrase: observe the mind. We won\'t ask you to empty your thoughts, nor promise calm overnight. We simply sit with you — noticing the breath, the feelings, and the thoughts that keep returning.',
    '看见': 'See',
    '看见念头升起，也看见它散去。不评判，不追逐。': 'Watch a thought arise, and watch it pass. No judging, no chasing.',
    '照亮': 'Illuminate',
    '以经典为镜，照见那些被忽略的内心角落。': 'Use the classics as a mirror and see the corners of the mind you have overlooked.',
    '安住': 'Abide',
    '在每一次呼吸里回到当下，让安静成为日常。': 'Return to the present with every breath, and let stillness become a habit.',
    '“应无所住，而生其心。”': '“Dwell nowhere, and let the mind arise.”',
    '《金刚经》第十品': 'Diamond Sutra · Chapter 10',

    "功能 · WHAT'S INSIDE": "FEATURES · WHAT'S INSIDE",
    '六件小事，': 'Six small things,',
    '把安静放回日常。': 'to bring stillness back to your day.',
    '没有复杂的路径，也没有催促你的红点。打开观照，选择此刻需要的一件事，然后慢慢来。': 'No complicated paths, no red dots urging you on. Open Guanzhao, choose the one thing you need right now, and take your time.',
    '冥想引导': 'Guided Meditation',
    '晨间唤醒、睡前放松、数息观、行禅、四念处。从三分钟开始，跟着声音与呼吸慢慢沉下来。': 'Morning awakening, sleep relaxation, breath counting, walking meditation, the four foundations of mindfulness. Begin with three minutes and settle in with the voice and the breath.',
    '自然声场': 'Natural Soundscapes',
    '深眠棕噪、静心粉噪、专注白噪。支持息屏与后台播放，倍速、循环与断点续听。': 'Deep-sleep brown noise, calming pink noise, focus white noise. Screen-off and background playback, speed control, looping, and resume where you left off.',
    '国学经典': 'Chinese Classics',
    '《道德经》《金刚经》《心经》《了凡四训》《传习录》《菜根谭》等九部经典，分章阅读、字号调节、断点续读。': 'Nine classics — Tao Te Ching, Diamond Sutra, Heart Sutra, Liaofan’s Four Lessons, Instructions for Practical Living, Caigentan, and more. Chapter by chapter, adjustable type size, resume anytime.',
    '每日一偈': 'Daily Verse',
    '每天一句经典偈语，附白话释义与一念觉察。把古老的智慧，落到今天的生活里。': 'One line of classic wisdom each day, with a plain-language note and a moment of reflection. Ancient wisdom brought into today.',
    '修心日记': 'Inner Journal',
    '记录心情与念头，写下此刻的觉察。日子会过去，看见会留下。': 'Record your moods and thoughts, and write down what you notice. Days pass; what you see stays.',
    '修行成长': 'Your Practice',
    '连续天数、七日曲线、三十日热力图与成就徽章。每一次安静，都有迹可循。': 'Streaks, a seven-day curve, a thirty-day heatmap, and achievement badges. Every quiet moment leaves a trace.',

    '界面 · THE EXPERIENCE': 'INTERFACE · THE EXPERIENCE',
    '安静，也可以被看见。': 'Stillness can be seen.',
    '从首页的一句偈语，到睡前的一段声音，再到一页慢慢读完的经典。界面克制，留白充足，让注意力回到内容本身。': 'From a verse on the home screen to a sound before sleep, to a classic read slowly page by page. A restrained interface with room to breathe, so attention returns to the content itself.',
    '引导冥想': 'Guided meditation',
    '数息观': 'Breath Counting',
    '10 分钟 · 跟随呼吸，数息而入': '10 min · Follow the breath, count your way in',
    '支持息屏与后台播放': 'Keeps playing with the screen off',
    '播放': 'Playback',
    '息屏之后，声音继续': 'The sound goes on after the screen dims',
    '经典': 'Classics',
    '金刚经': 'Diamond Sutra',
    '姚秦 · 鸠摩罗什 译': 'Translated by Kumarajiva',
    '第三十二品 · 应化非真分': 'Chapter 32 · Neither Real nor False',
    '“一切有为法，如梦幻泡影，': '“All conditioned things are like a dream, a bubble, a shadow,',
    '如露亦如电，应作如是观。”': 'like dew or a flash of lightning — thus should you see them.”',
    '佛说是经已，长老须菩提，': 'When the Buddha finished speaking, Elder Subhuti,',
    '及诸比丘、比丘尼、优婆塞、': 'with the monks, the nuns, the laymen,',
    '优婆夷，一切世间天人阿修罗，': 'the laywomen, and all beings of the world,',
    '闻佛所说，皆大欢喜。': 'heard his words and rejoiced.',
    '字号': 'Size',
    '已读 68%': '68% read',
    '九部经典，随心展卷': 'Nine classics, always at hand',
    '十一月': 'November',
    '累计': 'Total',
    '小时': 'hours',
    '早起七日': '7 early risings',
    '静心十时': '10 hours of stillness',
    '读经九部': '9 classics read',
    '每一次安静，都有迹可循': 'Every quiet moment leaves a trace',

    '04 · 声音与典藏': '04 · SOUNDS & LIBRARY',
    '声音先安静下来，': 'Let the sound grow quiet first,',
    '文字才沉得进心里。': 'so the words can sink in.',
    '多段引导冥想与自然声场，九部可以反复读的国学经典。所有内容都支持息屏与后台播放，陪你走过通勤、午后与长夜。': 'Guided meditations and natural soundscapes, plus nine classics worth reading again and again. Everything supports screen-off and background playback — for the commute, the afternoon, and the long night.',
    '把观照带在身边': 'Carry Guanzhao with you',
    '声音': 'Sounds',
    '行禅': 'Walking Meditation',
    '四念处': 'Four Foundations',
    '深眠棕噪': 'Deep-sleep Brown Noise',
    '静心粉噪': 'Calming Pink Noise',
    '专注白噪': 'Focus White Noise',
    '道德经': 'Tao Te Ching',
    '心经': 'Heart Sutra',
    '了凡四训': 'Liaofan’s Four Lessons',
    '王阳明心学': 'Wang Yangming’s Philosophy',
    '菜根谭': 'Caigentan',
    '传习录': 'Instructions for Practical Living',
    '六祖坛经': 'Platform Sutra',
    '大学 · 中庸': 'The Great Learning · The Doctrine of the Mean',
    '“心无挂碍，无挂碍故，无有恐怖。”': '“No hindrance in the mind; free of hindrance, free of fear.”',

    '05 · 下载': '05 · DOWNLOAD',
    '把一方安静，': 'A quiet place,',
    '装进口袋。': 'in your pocket.',
    '观照 Android 体验版已准备好。下载安装，从今天的三分钟开始。': 'The Guanzhao Android beta is ready. Download, install, and start with three minutes today.',
    '下载 Android 版': 'Download for Android',
    '当前为 v1.3.5 debug 体验版 · Android 8.0 及以上': 'v1.3.5 debug beta · Android 8.0 and above',
    '下载即表示你已阅读并同意': 'By downloading, you agree to our',
    '《隐私政策》': 'Privacy Policy',
    '与': 'and',
    '《服务条款》': 'Terms of Service',
    '。': '.',
    '版本': 'Version',
    '大小': 'Size',
    '系统': 'System',
    '语言': 'Language',
    '简体中文 / English': 'Chinese / English',
    '下载安装包': 'Download the APK',
    '点击上方按钮，将 APK 保存到手机。': 'Tap the button above to save the APK to your phone.',
    '允许安装': 'Allow installation',
    '如遇提示，请允许浏览器安装未知来源应用。': 'If prompted, allow your browser to install apps from unknown sources.',
    '开始观照': 'Begin',
    '打开应用，完成登录，开始第一次静心。': 'Open the app, sign in, and take your first quiet moment.',
    '安装提示：这是用于体验与测试的 debug 版本，部分手机可能提示“未知来源应用”或“未经安全检测”，请按系统提示选择“仍要安装”。修行记录、日记与阅读进度按账号隔离保存在本机。': 'Note: this is a debug build for early access and testing. Some phones may warn about “unknown sources” or “unverified apps” — choose “Install anyway”. Practice records, journals, and reading progress are stored on your device, separated by account.',

    '06 · 常见问题': '06 · FAQ',
    '你可能': 'What you might',
    '想知道': 'want to know',
    '关于安装、版本与数据，这里有一些回答。使用中的问题，也可以在 App 内「我的 → 意见反馈」告诉我们。': 'Answers about installation, versions, and data. For anything else, reach us in the app under Me → Feedback.',
    '安装时提示“未知来源”怎么办？': 'What if I see an “unknown sources” warning?',
    '这是 Android 对非应用商店安装包的保护。请在系统设置中允许当前浏览器或文件管理器安装应用，返回安装页选择“仍要安装”即可。安装完成后，可以关闭这项权限。': 'This is Android’s protection for apps installed outside an app store. Allow your current browser or file manager to install apps in system settings, then return and choose “Install anyway”. You can turn the permission off afterwards.',
    '这是正式版吗？': 'Is this the official release?',
    '当前提供的是 v1.3.5 debug 体验版，用于提前体验与测试。核心功能与正式版一致，但可能存在少量不稳定，欢迎通过 App 内反馈告诉我们。': 'This is the v1.3.5 debug beta for early access and testing. Core features match the release build, but there may be minor instability — your feedback is welcome in the app.',
    '支持 iPhone 或鸿蒙吗？': 'Does it support iPhone or HarmonyOS?',
    '目前优先提供 Android 版本。iOS 与 HarmonyOS 版本正在准备中，准备好后会在这里公布。': 'Android comes first. iOS and HarmonyOS versions are in preparation and will be announced here.',
    '我的数据会上传吗？': 'Is my data uploaded?',
    '修行记录、日记与阅读进度按账号隔离保存在本机；登录与内容更新需要网络。我们不会把你的日记用于任何公开用途。详见': 'Practice records, journals, and reading progress are stored on your device, separated by account; sign-in and content updates need a network. Your journal is never used publicly. See our',
    '没有网络还能用吗？': 'Can I use it offline?',
    '已下载的音频与内置经典可以离线使用；部分在线内容与账号同步需要网络连接。': 'Downloaded audio and built-in classics work offline; some online content and account sync need a connection.',
    '如何更新到新版本？': 'How do I update?',
    '下载新版本 APK 后直接覆盖安装即可，本地数据会保留。更新前建议确认账号已登录，以便恢复内容与进度。': 'Download the new APK and install it over the old one; local data is kept. We recommend signing in before updating so content and progress can be restored.',

    '隐私政策': 'Privacy Policy',
    '服务条款': 'Terms of Service',
    '本页为产品介绍与 Android 体验版下载页': 'Product overview and Android beta download page',
    '回到顶部 ↑': 'Back to top ↑'
  };

  var EN_ARIA = {
    '观照首页': 'Guanzhao home',
    '主导航': 'Main navigation',
    '向下浏览': 'Scroll down',
    '页脚导航': 'Footer navigation',
    '观照 App 图标': 'Guanzhao app icon'
  };

  var EN_META = {
    title: 'Guanzhao — Observe the Mind, Abide in the Present | A Mindfulness App',
    description: 'Guanzhao blends guided meditation, Chinese classics, and a reflective journal. Download for Android and find stillness amid the noise.',
    ogTitle: 'Guanzhao — Observe the mind, abide in the present',
    ogDescription: 'Guided meditation, natural soundscapes, nine Chinese classics, and an inner journal. A quiet place in your pocket.'
  };

  var textNodes = [];
  var ariaNodes = [];
  var metaOrigin = null;

  function collectI18n() {
    var walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
      acceptNode: function (node) {
        if (!node.nodeValue || !node.nodeValue.trim()) return NodeFilter.FILTER_REJECT;
        var parent = node.parentNode;
        if (!parent) return NodeFilter.FILTER_REJECT;
        if (/^(SCRIPT|STYLE|NOSCRIPT|SVG|TEXTAREA)$/.test(parent.nodeName)) {
          return NodeFilter.FILTER_REJECT;
        }
        return NodeFilter.FILTER_ACCEPT;
      }
    });
    var node;
    while ((node = walker.nextNode())) {
      var key = node.nodeValue.trim();
      if (EN_TEXT[key]) {
        textNodes.push({ node: node, raw: node.nodeValue, key: key });
      }
    }

    document.querySelectorAll('[aria-label], [alt]').forEach(function (el) {
      if (el.id === 'themeToggle' || el.id === 'langToggle') return;
      ['aria-label', 'alt'].forEach(function (attr) {
        var value = el.getAttribute(attr);
        if (value && EN_ARIA[value.trim()]) {
          ariaNodes.push({ el: el, attr: attr, raw: value, key: value.trim() });
        }
      });
    });

    var desc = document.querySelector('meta[name="description"]');
    var ogTitle = document.querySelector('meta[property="og:title"]');
    var ogDesc = document.querySelector('meta[property="og:description"]');
    metaOrigin = {
      title: document.title,
      description: desc ? desc.getAttribute('content') : '',
      ogTitle: ogTitle ? ogTitle.getAttribute('content') : '',
      ogDescription: ogDesc ? ogDesc.getAttribute('content') : ''
    };
  }

  function setMeta(selector, value) {
    if (!value) return;
    var el = document.querySelector(selector);
    if (el) el.setAttribute('content', value);
  }

  function applyLang(lang) {
    currentLang = lang === 'en' ? 'en' : 'zh';
    var isEn = currentLang === 'en';

    textNodes.forEach(function (item) {
      if (isEn) {
        var lead = item.raw.match(/^\s*/)[0];
        var trail = item.raw.match(/\s*$/)[0];
        item.node.nodeValue = lead + EN_TEXT[item.key] + trail;
      } else {
        item.node.nodeValue = item.raw;
      }
    });

    ariaNodes.forEach(function (item) {
      item.el.setAttribute(item.attr, isEn ? EN_ARIA[item.key] : item.raw);
    });

    document.title = isEn ? EN_META.title : metaOrigin.title;
    setMeta('meta[name="description"]', isEn ? EN_META.description : metaOrigin.description);
    setMeta('meta[property="og:title"]', isEn ? EN_META.ogTitle : metaOrigin.ogTitle);
    setMeta('meta[property="og:description"]', isEn ? EN_META.ogDescription : metaOrigin.ogDescription);
    doc.setAttribute('lang', isEn ? 'en' : 'zh-CN');

    if (langLabel) langLabel.textContent = isEn ? '中文' : 'EN';
    if (langToggle) {
      langToggle.setAttribute('aria-pressed', isEn ? 'true' : 'false');
      langToggle.setAttribute('aria-label', isEn ? '切换为中文' : 'Switch to English');
    }
    if (themeToggle) applyTheme(doc.getAttribute('data-theme') || 'light');

    try {
      window.localStorage.setItem(LANG_KEY, currentLang);
    } catch (err) {
      /* 忽略隐私模式下的存储限制 */
    }
  }

  collectI18n();

  var savedLang = null;
  try {
    savedLang = window.localStorage.getItem(LANG_KEY);
  } catch (err) {
    savedLang = null;
  }
  var urlLang = null;
  try {
    urlLang = new URLSearchParams(window.location.search).get('lang');
  } catch (err) {
    urlLang = null;
  }
  var fromPh = false;
  try {
    fromPh = /producthunt\.com/.test(document.referrer || '');
  } catch (err) {
    fromPh = false;
  }
  if (urlLang === 'en' || urlLang === 'zh') {
    applyLang(urlLang);
  } else {
    applyLang(savedLang === 'en' || fromPh ? 'en' : 'zh');
  }

  if (langToggle) {
    langToggle.addEventListener('click', function () {
      applyLang(currentLang === 'en' ? 'zh' : 'en');
    });
  }

  /* ---------- FAQ：一次只展开一项 ---------- */
  document.querySelectorAll('.faq__list details').forEach(function (item) {
    item.addEventListener('toggle', function () {
      if (!item.open) return;
      document.querySelectorAll('.faq__list details[open]').forEach(function (other) {
        if (other !== item) other.open = false;
      });
    });
  });
})();
