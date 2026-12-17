/* AmirulTech language switcher — Google Translate, whole-page.
   The Translate script loads only when a visitor picks a language
   (or returns with one saved), so default page speed is unchanged. */
(function () {
  var LANGS = [
    ['en', 'English'], ['bn', 'বাংলা'], ['hi', 'हिन्दी'], ['de', 'Deutsch'],
    ['ar', 'العربية'], ['ur', 'اردو'], ['fr', 'Français'], ['es', 'Español'],
    ['it', 'Italiano'], ['pt', 'Português'], ['nl', 'Nederlands'], ['tr', 'Türkçe'],
    ['ru', 'Русский'], ['zh-CN', '中文'], ['ja', '日本語'], ['ko', '한국어'],
    ['id', 'Indonesia'], ['ms', 'Melayu'], ['th', 'ไทย'], ['vi', 'Tiếng Việt'],
    ['fa', 'فارسی'], ['ps', 'پښتو'], ['ta', 'தமிழ்'], ['te', 'తెలుగు'],
    ['ml', 'മലയാളം'], ['kn', 'ಕನ್ನಡ'], ['mr', 'मराठी'], ['gu', 'ગુજરાતી'],
    ['pa', 'ਪੰਜਾਬੀ'], ['ne', 'नेपाली'], ['si', 'සිංහල']
  ];

  function savedLang() {
    var m = document.cookie.match(/(?:^|;\s*)googtrans=\/en\/([^;]+)/);
    return m ? decodeURIComponent(m[1]) : 'en';
  }
  function setCookie(lang) {
    var v = 'googtrans=/en/' + lang + ';path=/;max-age=31536000';
    document.cookie = v;
    document.cookie = v + ';domain=' + location.hostname;
  }
  function clearCookie() {
    var v = 'googtrans=;path=/;max-age=0';
    document.cookie = v;
    document.cookie = v + ';domain=' + location.hostname;
    document.cookie = v + ';domain=.' + location.hostname;
  }

  var style = document.createElement('style');
  style.textContent =
    '.goog-te-banner-frame,.goog-te-gadget-icon{display:none!important}' +
    'body{top:0!important}' +
    '#at-lang{appearance:none;-webkit-appearance:none;cursor:pointer;' +
    'border:2px solid #16a34a;border-radius:10px;padding:7px 26px 7px 10px;' +
    'font-size:14px;font-weight:600;background:transparent;color:inherit;' +
    'background-image:url("data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 width=%2710%27 height=%276%27%3E%3Cpath d=%27M1 1l4 4 4-4%27 stroke=%27%2316a34a%27 stroke-width=%272%27 fill=%27none%27/%3E%3C/svg%3E");' +
    'background-repeat:no-repeat;background-position:right 9px center}' +
    '#at-lang:focus{outline:2px solid #09f467;outline-offset:2px}' +
    '.dark #at-lang option{color:#0f172a}';
  document.head.appendChild(style);

  var wrap = document.createElement('span');
  wrap.className = 'notranslate';
  wrap.setAttribute('translate', 'no');
  var sel = document.createElement('select');
  sel.id = 'at-lang';
  sel.setAttribute('aria-label', 'Choose language / ভাষা বেছে নিন');
  LANGS.forEach(function (l) {
    var o = document.createElement('option');
    o.value = l[0];
    o.textContent = '🌐 ' + l[1];
    sel.appendChild(o);
  });
  sel.value = savedLang();
  if (sel.selectedIndex < 0) sel.value = 'en';
  wrap.appendChild(sel);

  var themeBtn = document.getElementById('theme-toggle');
  var topbar = document.querySelector('header.topbar .wrap, header.topbar');
  if (themeBtn && themeBtn.parentNode) {
    themeBtn.parentNode.insertBefore(wrap, themeBtn);
  } else if (topbar) {
    wrap.style.cssText = 'float:right;margin-top:2px';
    topbar.appendChild(wrap);
  } else {
    wrap.style.cssText = 'position:fixed;top:76px;right:12px;z-index:9998;background:#fff;border-radius:10px';
    document.body.appendChild(wrap);
  }

  var gtLoaded = false;
  function loadTranslate() {
    if (gtLoaded) return;
    gtLoaded = true;
    var holder = document.createElement('div');
    holder.id = 'google_translate_element';
    holder.style.display = 'none';
    document.body.appendChild(holder);
    window.googleTranslateElementInit = function () {
      new google.translate.TranslateElement({
        pageLanguage: 'en',
        includedLanguages: LANGS.map(function (l) { return l[0]; }).join(','),
        autoDisplay: false
      }, 'google_translate_element');
    };
    var s = document.createElement('script');
    s.src = 'https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit';
    s.async = true;
    document.body.appendChild(s);
  }

  sel.addEventListener('change', function () {
    var lang = sel.value;
    if (lang === 'en') {
      clearCookie();
      location.reload();
      return;
    }
    setCookie(lang);
    if (gtLoaded) {
      var combo = document.querySelector('.goog-te-combo');
      if (combo) {
        combo.value = lang;
        combo.dispatchEvent(new Event('change'));
        return;
      }
    }
    loadTranslate();
  });

  if (savedLang() !== 'en') loadTranslate();
})();
