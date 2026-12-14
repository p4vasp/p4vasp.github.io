// Website languages, the same eleven as the p4vasp program.
// index.html holds the English text; every element with data-i18n="key" (or
// data-i18n-content for <meta>) is replaced from i18n/<code>.json. The choice is
// remembered in localStorage; without one, the browser's languages decide.
(function () {
  var LANGS = ['en', 'zh_CN', 'zh_TW', 'es', 'hi', 'ar', 'fr', 'pt', 'ru', 'ja', 'de'];
  var HTML_LANG = { en: 'en', zh_CN: 'zh-CN', zh_TW: 'zh-TW', es: 'es', hi: 'hi', ar: 'ar',
                    fr: 'fr', pt: 'pt', ru: 'ru', ja: 'ja', de: 'de' };
  var root = document.documentElement;

  function saved() {
    var lang = null;
    try { lang = localStorage.getItem('p4v-lang'); } catch (e) {}
    if (lang === 'zh') lang = 'zh_CN';  // value of the old 中文 | English switch
    return LANGS.indexOf(lang) >= 0 ? lang : null;
  }

  function fromBrowser() {
    var prefs = navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language || 'en'];
    for (var i = 0; i < prefs.length; i++) {
      var tag = String(prefs[i]).toLowerCase();
      if (tag.indexOf('zh') === 0) return /(tw|hk|mo|hant)/.test(tag) ? 'zh_TW' : 'zh_CN';
      var base = tag.split('-')[0];
      if (LANGS.indexOf(base) >= 0) return base;
    }
    return 'en';
  }

  var current = saved() || fromBrowser();
  var english = null;
  var cache = {};

  function mark(lang) {
    root.setAttribute('lang', HTML_LANG[lang]);
    root.setAttribute('dir', lang === 'ar' ? 'rtl' : 'ltr');
  }
  mark(current);
  if (current !== 'en') {
    // Hide the English text until the translation is in, at most 1.5 s.
    root.classList.add('i18n-wait');
    setTimeout(function () { root.classList.remove('i18n-wait'); }, 1500);
  }

  function collect() {
    english = {};
    document.querySelectorAll('[data-i18n]').forEach(function (node) {
      var key = node.getAttribute('data-i18n');
      if (!(key in english)) english[key] = node.tagName === 'TITLE' ? node.textContent : node.innerHTML;
    });
    document.querySelectorAll('[data-i18n-content]').forEach(function (node) {
      english[node.getAttribute('data-i18n-content')] = node.getAttribute('content');
    });
  }

  function apply(lang, dict) {
    function text(key) { return (dict && dict[key]) || english[key]; }
    document.querySelectorAll('[data-i18n]').forEach(function (node) {
      var value = text(node.getAttribute('data-i18n'));
      if (node.tagName === 'TITLE') node.textContent = value; else node.innerHTML = value;
    });
    document.querySelectorAll('[data-i18n-content]').forEach(function (node) {
      node.setAttribute('content', text(node.getAttribute('data-i18n-content')));
    });
    mark(lang);
    var select = document.getElementById('lang');
    if (select) select.value = lang;
    root.classList.remove('i18n-wait');
  }

  function load(lang, remember) {
    current = lang;
    if (remember) { try { localStorage.setItem('p4v-lang', lang); } catch (e) {} }
    if (lang === 'en') { apply('en', null); return; }
    if (cache[lang]) { apply(lang, cache[lang]); return; }
    fetch('i18n/' + lang + '.json?v=1')
      .then(function (response) { if (!response.ok) throw new Error(response.status); return response.json(); })
      .then(function (dict) { cache[lang] = dict; if (current === lang) apply(lang, dict); })
      .catch(function () { if (current === lang) apply('en', null); });
  }

  window.P4vI18n = {
    languages: LANGS,
    start: function () {
      collect();
      var select = document.getElementById('lang');
      if (select) {
        select.value = current;
        select.addEventListener('change', function () { load(select.value, true); });
      }
      load(current, false);
    }
  };
})();
