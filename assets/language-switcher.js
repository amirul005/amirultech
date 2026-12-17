/* AmirulTech language switcher — whole-page translation via Google Translate.
   Choosing a language opens the same page through Google's translation
   service, so the full page (menu, headings, articles) changes language
   and links stay in that language. English returns to the original site. */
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
  var ORIGIN = 'https://amirultech.vercel.app';
  var PROXY = 'https://amirultech-vercel-app.translate.goog';

  function currentLang() {
    if (location.hostname.indexOf('translate.goog') > -1) {
      var m = location.search.match(/[?&]_x_tr_tl=([^&]+)/);
      return m ? decodeURIComponent(m[1]) : 'en';
    }
    return 'en';
  }

  var style = document.createElement('style');
  style.textContent =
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
  sel.value = currentLang();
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

  sel.addEventListener('change', function () {
    var lang = sel.value;
    var path = location.pathname + location.hash;
    if (lang === 'en') {
      location.href = ORIGIN + path;
    } else {
      location.href = PROXY + path +
        '?_x_tr_sl=en&_x_tr_tl=' + encodeURIComponent(lang) + '&_x_tr_hl=en';
    }
  });
})();
