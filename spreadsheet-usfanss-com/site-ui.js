(() => {
  const languages = window.catalogLanguages;
  const params = new URLSearchParams(location.search);
  const requested = params.get('lang') || localStorage.getItem('usfans-guide-language') || 'en';
  const code = Object.hasOwn(languages, requested.toUpperCase()) ? requested.toUpperCase() : 'EN';
  const locale = languages[code];
  const lang = locale.code.toLowerCase();
  const route = (path, query = {}) => path + '?' + new URLSearchParams({lang, ...query});
  const escape = value => String(value).replace(/[&<>"']/g, char =>
    ({'&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', '"':'&#39;'})[char]);

  document.documentElement.lang = locale.code;
  document.documentElement.dir = locale.dir;
  localStorage.setItem('usfans-guide-language', lang);

  const languageNames = Object.entries(languages).map(([key, option]) => {
    const destination = new URL(location.href);
    destination.searchParams.set('lang', option.code.toLowerCase());
    return `<a href="${escape(destination.pathname + destination.search + destination.hash)}" lang="${option.code}" dir="auto"${key === code ? ' aria-current="true"' : ''}>${escape(option.name)}</a>`;
  }).join('');
  document.querySelector('.header-actions').innerHTML = `
    <details class="header-picker"><summary aria-label="${escape(locale.language)}: ${escape(locale.name)}"><span>${code}</span></summary>
      <div class="langs">${languageNames}</div>
    </details>${window.usfansCatalog.picker(code)}`;

  const articles = {
    EN:'Articles', DE:'Artikel', FR:'Articles', ES:'Artículos', IT:'Articoli', PT:'Artigos',
    NL:'Artikelen', PL:'Artykuły', SV:'Artiklar', RU:'Статьи', UK:'Статті', TR:'Makaleler',
    AR:'المقالات', HE:'מאמרים', JA:'記事', KO:'글', VI:'Bài viết', TH:'บทความ',
    ID:'Artikel', MS:'Artikel', HI:'लेख', 'ZH-CN':'文章',
  };
  const labels = {
    '/': locale.home, '/product-catalog': locale.categories, '/image-search': locale.image[0],
    '/buying-guide': window.usfansBuyingGuide.title(code), '/seo-articles/': articles[code], '/faq/': locale.faq,
  };
  document.querySelectorAll('.site-nav a').forEach(link => {
    const path = link.dataset.route;
    link.textContent = labels[path];
    if (location.pathname === path) link.setAttribute('aria-current', 'page');
  });
  document.querySelectorAll('[data-route]').forEach(link => { link.href = route(link.dataset.route); });

  const form = document.querySelector('#search');
  if (form) {
    const field = form.querySelector('input[name=q]');
    field.placeholder = locale.searchHint || locale.placeholder;
    field.setAttribute('aria-label', locale.search);
    form.querySelector('button').textContent = locale.search;
    form.querySelector('input[name=lang]').value = lang;
  }

  window.usfansTranslateEditorial({code, locale, siteLabels:labels, route, escape});

  const source = 'https://findspreadsheet.com';
  document.querySelectorAll('main a[href], .home-product-rail a[href]').forEach(link => {
    const url = new URL(link.href);
    if (url.origin !== source) return;
    const product = url.pathname.match(/-(\d+)\.html$/)?.[1];
    if (product) {
      link.href = route('/product', {id:product});
    } else if (url.pathname === '/search.html') {
      link.href = route('/product-catalog', {q:url.searchParams.get('keywords') || ''});
    } else if (/^\/(shoes|jackets|t-shirts|hoodies-sweaters|pants-shorts|headwear|accessories|electronics|jersey|other-stuff|ShortSets)\/$/.test(url.pathname)) {
      link.href = route('/product-catalog', {category:url.pathname.split('/')[1]});
    }
  });

  const guide = document.querySelector('[data-buying-guide]');
  if (guide) {
    guide.innerHTML = window.usfansBuyingGuide(code, locale);
    document.title = window.usfansBuyingGuide.title(code) + ' | USFans Spreadsheet';
  }
  const guideEntry = document.querySelector('#home-guide-link');
  if (guideEntry) guideEntry.textContent = labels['/buying-guide'];
  const imageEntry = document.querySelector('#home-image-link');
  if (imageEntry) imageEntry.textContent = labels['/image-search'];
  window.usfansCatalog.init(code);
})();
