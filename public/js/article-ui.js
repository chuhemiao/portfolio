(function () {
  var LOCALES = ['zh-CN', 'en', 'ja'];
  var NAMES = { 'zh-CN': '中文', en: 'English', ja: '日本語' };
  var BROWSE = { 'zh-CN': '浏览文章', en: 'Browse articles', ja: '記事一覧' };
  var locale = document.documentElement.getAttribute('lang') || 'en';
  if (LOCALES.indexOf(locale) === -1) locale = 'en';

  var select = document.querySelector('select[data-article-lang]');
  if (select) {
    var translations = {};
    for (var i = 0; i < LOCALES.length; i++) {
      var code = LOCALES[i];
      var alt = document.querySelector('link[rel="alternate"][hreflang="' + code + '"]');
      if (alt && alt.href) {
        try {
          translations[code] = new URL(alt.href).pathname;
        } catch {}
      }
    }
    var opts = select.options;
    for (var j = 0; j < opts.length; j++) {
      var opt = opts[j];
      var val = opt.value;
      if (val !== locale && !translations[val] && NAMES[val]) {
        opt.textContent = NAMES[val] + ' (' + (BROWSE[locale] || BROWSE.en) + ')';
      }
    }
    select.value = locale;
    select.addEventListener('change', function (ev) {
      var next = ev.target.value;
      var target = translations[next] || '/' + next + '/blog';
      window.location.assign(target + window.location.search + window.location.hash);
    });
  }

  var themeBtn = document.querySelector('[data-article-theme-toggle]');
  function currentTheme() {
    return document.documentElement.classList.contains('dark') ? 'dark' : 'light';
  }
  function syncThemeLabel() {
    if (!themeBtn) return;
    var isDark = currentTheme() === 'dark';
    var labels = isDark
      ? { en: 'Switch to light theme', 'zh-CN': '切换浅色主题', ja: 'ライトテーマに切り替え' }
      : { en: 'Switch to dark theme', 'zh-CN': '切换深色主题', ja: 'ダークテーマに切り替え' };
    themeBtn.setAttribute('aria-label', labels[locale] || labels.en);
  }
  syncThemeLabel();

  function renderMermaid() {
    var nodes = document.querySelectorAll('pre.mermaid');
    if (!nodes.length) return;
    import('https://cdn.jsdelivr.net/npm/mermaid@11/dist/mermaid.esm.min.mjs')
      .then(function (mod) {
        var mermaid = mod.default;
        nodes.forEach(function (n) {
          if (!n.dataset.mermaidSrc) n.dataset.mermaidSrc = n.textContent || '';
          n.removeAttribute('data-processed');
          n.textContent = n.dataset.mermaidSrc;
        });
        mermaid.initialize({
          startOnLoad: false,
          theme: currentTheme() === 'dark' ? 'dark' : 'default'
        });
        mermaid.run({ nodes: nodes });
      })
      .catch(function () {});
  }

  if (themeBtn) {
    themeBtn.addEventListener('click', function () {
      var next = currentTheme() === 'dark' ? 'light' : 'dark';
      var root = document.documentElement;
      root.classList.remove('light', 'dark');
      root.classList.add(next);
      root.style.colorScheme = next;
      try {
        localStorage.setItem('theme', next);
      } catch {}
      syncThemeLabel();
      renderMermaid();
    });
  }

  var tocLinks = document.querySelectorAll('[data-article-toc] a[href^="#"]');
  if (tocLinks.length) {
    var linkById = {};
    tocLinks.forEach(function (a) {
      var id = a.getAttribute('href').slice(1);
      linkById[id] = a;
      a.addEventListener('click', function (ev) {
        ev.preventDefault();
        var el = document.getElementById(id);
        if (el) {
          var top = el.getBoundingClientRect().top + window.scrollY - 80;
          window.scrollTo({ top: top, behavior: 'smooth' });
        }
      });
    });

    var activeId = '';
    function setActive(id) {
      if (!id || id === activeId) return;
      if (activeId && linkById[activeId]) {
        linkById[activeId].classList.remove('text-foreground', 'font-medium');
        linkById[activeId].classList.add('text-muted-foreground');
      }
      activeId = id;
      if (linkById[id]) {
        linkById[id].classList.remove('text-muted-foreground');
        linkById[id].classList.add('text-foreground', 'font-medium');
      }
    }

    if ('IntersectionObserver' in window) {
      var obs = new IntersectionObserver(
        function (entries) {
          for (var k = 0; k < entries.length; k++) {
            if (entries[k].isIntersecting) setActive(entries[k].target.id);
          }
        },
        { rootMargin: '-80px 0px -80% 0px', threshold: 0 }
      );
      document
        .querySelectorAll('article h1, article h2, article h3, article h4, article h5, article h6')
        .forEach(function (h) {
          if (h.id) obs.observe(h);
        });
    }
  }

  var topBtn = document.querySelector('[data-article-scroll-top]');
  if (topBtn) {
    function syncTopBtn() {
      if (window.scrollY > 300) {
        topBtn.classList.remove('hidden');
      } else {
        topBtn.classList.add('hidden');
      }
    }
    syncTopBtn();
    window.addEventListener('scroll', syncTopBtn, { passive: true });
    topBtn.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  renderMermaid();

  window.addEventListener('error', function (ev) {
    if (ev.message && (ev.message.indexOf('gtag') !== -1 || ev.message.indexOf('googletagmanager') !== -1)) {
      ev.preventDefault();
    }
  });
  var safeReferrer;
  try {
    if (document.referrer) {
      var refUrl = new URL(document.referrer);
      if (refUrl.origin === location.origin && /^\/(?:(?:zh-CN|en|ja)\/)?library(?:\/|$)/.test(refUrl.pathname)) {
        safeReferrer = '';
      }
    }
  } catch {}
  var ga = document.createElement('script');
  ga.async = true;
  ga.src = 'https://www.googletagmanager.com/gtag/js?id=G-3VBJPZ1BBY';
  document.head.appendChild(ga);
  window.dataLayer = window.dataLayer || [];
  function gtag() {
    window.dataLayer.push(arguments);
  }
  gtag('js', new Date());
  var cfg = { debug_mode: false };
  if (safeReferrer !== undefined) cfg.page_referrer = safeReferrer;
  gtag('config', 'G-3VBJPZ1BBY', cfg);
})();
