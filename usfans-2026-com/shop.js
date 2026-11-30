(() => {
  const shop = window.USFansShop;
  const query = new URLSearchParams(location.search);
  const categories = ['shoes','hoodies-sweaters','t-shirts','jackets','pants-shorts','headwear','accessories','jersey','electronics','other-stuff','ShortSets'];
  const labels = ['shoes','hoodies','shirts','jackets','pants','headwear','accessories','jerseys','electronics','other','shortSets'];
  const buyLink = 'https://www.usfans.com/register?ref=T2JMMC';
  const selectedKey = 'usfans-display-currency';
  const analyticsHosts = new Set(['usfans-2026.com', 'www.usfans-2026.com']);
  function track(action) {
    if (!analyticsHosts.has(location.hostname)) return;
    try {
      window.zaraz?.track('usfans_action', { action_type: action })?.catch(() => {});
    } catch {}
  }

  const fallbackCnyPerUsd = shop.rates.CNY;
  let rates = shop.rates;
  let currentView;
  let request;
  let qcRequest;
  let qcAttempted = false;
  const escape = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c]);
  const productLink = source => '/product-detail?' + new URLSearchParams({source: new URL(source, 'https://findspreadsheet.com').pathname});
  const catalogLink = (category, q, page) => {
    const params = new URLSearchParams();
    if (category) params.set('category', category);
    if (q) params.set('q', q);
    if (page > 1) params.set('page', String(page));
    return '/spreadsheet' + (params.size ? '?' + params : '');
  };
  const currentCurrency = () => {
    const saved = localStorage.getItem(selectedKey);
    return Object.hasOwn(rates, saved) ? saved : 'USD';
  };
  const currentLocale = () => shop.languages[window.usfansActiveLocale] || shop.languages.en;
  const copy = () => currentLocale().copy;

  function picker(kind, shown, title, choices) {
    return `<details class="shop-picker" data-picker="${kind}"><summary aria-label="${escape(title)}"><span>${escape(shown)}</span></summary><div class="shop-picker-panel" dir="ltr">${choices}</div></details>`;
  }

  function button(value, label, selected, extra = '') {
    return `<button type="button" data-value="${escape(value)}" aria-pressed="${selected}" ${extra}>${escape(label)}</button>`;
  }

  function controls() {
    const locale = currentLocale();
    const d = locale.copy;
    const langButtons = Object.values(shop.languages).map(l => button(l.code, l.name, l.code === locale.code, `lang="${l.code}" dir="auto"`)).join('');
    const currency = currentCurrency();
    const currencyButtons = Object.keys(shop.rates).map(code => button(code, code, currency === code)).join('');
    return `<div class="shop-controls" data-no-translate>${picker('language', locale.code === 'zh-CN' ? '中文' : locale.code.toUpperCase(), d.language, langButtons)}${picker('currency', currency, d.currency, currencyButtons)}<a class="join-usfans" href="${buyLink}" rel="nofollow sponsored">${escape(d.join)}</a></div>`;
  }

  function formatPrices(root = document) {
    const currency = currentCurrency();
    const locale = currentLocale().code;
    const currencyFormat = new Intl.NumberFormat(locale, { style: 'currency', currency, currencyDisplay: 'code' });
    for (const span of root.querySelectorAll('[data-shop-usd], [data-shop-cny]')) {
      const usd = Number(span.dataset.shopUsd);
      const cny = Number(span.dataset.shopCny);
      const value = usd > 0 ? usd * rates[currency] : cny * rates[currency] / (rates.CNY || fallbackCnyPerUsd);
      span.textContent = value > 0 ? (span.dataset.shopFrom === 'true' ? '≥ ' : '') + currencyFormat.format(value) : copy().priceUnavailable;
    }
  }

  function price(item) {
    return `<span data-shop-usd="${escape(item.usd)}" data-shop-cny="${escape(item.cny)}" data-shop-from="${Boolean(item.from)}" data-no-translate></span>`;
  }

  function card(item) {
    return `<article class="shop-card"><a href="${escape(productLink(item.source))}">
      <div class="shop-card-image">${item.image ? `<img src="${escape(item.image)}" alt="" loading="lazy" decoding="async">` : ''}</div>
      <h2 data-no-translate>${escape(item.title)}</h2>${price(item)}
    </a></article>`;
  }

  function contents(data) {
    if (!data.products.length) return `<p role="status">${escape(copy().noResults)}</p>`;
    const category = query.get('category') || '';
    const q = query.get('q') || '';
    return `<div class="shop-grid">${data.products.map(card).join('')}</div><nav class="shop-pages">
      ${data.page > 1 ? `<a href="${escape(catalogLink(category, q, data.page - 1))}">${escape(copy().previous)}</a>` : ''}
      <span>${data.page}</span>
      ${data.hasNext ? `<a href="${escape(catalogLink(category, q, data.page + 1))}">${escape(copy().next)}</a>` : ''}
    </nav>`;
  }

  function searchForm(value = '') {
    const d = copy();
    return `<form class="canonical-home-search shop-search" action="/spreadsheet" role="search">
      <input type="search" name="q" value="${escape(value)}" aria-label="${escape(d.search)}" placeholder="${escape(d.searchHint)}" aria-describedby="search-example" maxlength="160" required>
      <button>${escape(d.search)}</button></form>
      <p class="canonical-home-hint" id="search-example">${escape(d.example)}</p>`;
  }

  function productGallery(item) {
    const d = copy();
    if (!item.images.length) return `<div class="shop-gallery-empty">${escape(d.galleryEmpty)}</div>`;
    const thumbnails = item.images.length > 1 ? `<div class="shop-thumbs">${item.images.map((src, i) =>
      `<button type="button" data-photo="${i}" aria-label="${escape(d.productPhotos)} ${i + 1}" aria-pressed="${i === 0}"><img src="${escape(src)}" alt="" decoding="async"></button>`).join('')}</div>` : '';
    return `<div class="shop-gallery"><div class="shop-main-photo">
      <img data-main-photo src="${escape(item.images[0])}" alt="${escape(item.title)}" fetchpriority="high">
      ${item.images.length > 1 ? `<button class="shop-arrow shop-previous" type="button" data-step="-1" aria-label="${escape(d.prevImage)}">‹</button><button class="shop-arrow shop-next" type="button" data-step="1" aria-label="${escape(d.nextImage)}">›</button>` : ''}
    </div>${thumbnails}</div>`;
  }

  function refreshPurchaseGallery(item, images) {
    if (images.length === item.images.length && images.every((url, index) => url === item.images[index])) return;
    item.images = images;
    const gallery = document.querySelector('.shop-detail-layout > :first-child');
    if (gallery) gallery.outerHTML = productGallery(item);
    const region = document.querySelector('.shop-qc');
    if (region && !item.qc.length) region.innerHTML = productPhotos(item);
  }

  function productPhotos(item) {
    const d = copy();
    const pictures = item.qc.length ? item.qc : item.images;
    const qcTitle = item.qc.length ? d.qc : d.productPhotos;
    const unknown = !item.qc.length && item.qcUnavailable;
    const qcNote = item.qc.length ? '' : `<p role="status">${escape(qcRequest ? d.loading : unknown ? d.unknownQc : d.emptyQc)}</p>`;
    const retry = unknown && item.itemId && qcAttempted && !qcRequest
      ? `<button class="shop-qc-retry" type="button" data-retry-qc>${escape(d.retryQc)}</button>` : '';
    return `<h2>${escape(qcTitle)}</h2>${qcNote}${retry}
      <div class="shop-qc-grid">${pictures.map((src, i) =>
        `<a href="${escape(src)}" target="_blank" rel="noopener"><img src="${escape(src)}" alt="${escape(qcTitle)} ${i + 1}" decoding="async"></a>`).join('')}</div>`;
  }

  function paintQc(item) {
    const region = document.querySelector('.shop-qc');
    if (region) region.innerHTML = productPhotos(item);
  }

  function refreshQc(item, retry = false) {
    if (qcRequest || (!retry && qcAttempted) || !item.qcUnavailable || item.qc.length || !item.itemId) return;
    qcAttempted = true;
    qcRequest = fetch('/api/product-qc?' + new URLSearchParams({ source:item.source }))
      .then(response => response.ok ? response.json() : null)
      .then(data => {
        if (data?.productId !== item.itemId || !Array.isArray(data.images)) return;
        item.qc = data.images;
        item.qcUnavailable = false;
      }).catch(() => {})
      .finally(() => {
        qcRequest = null;
        paintQc(item);
      });
    paintQc(item);
  }

  function product(item) {
    const d = copy();
    const label = d[labels[categories.indexOf(item.category)]];
    return `<a class="shop-back" href="${escape(catalogLink(item.category))}">${escape(label || d.browse)}</a>
      <div class="shop-detail-layout">${productGallery(item)}
        <div class="shop-detail-info"><h1 data-no-translate>${escape(item.title)}</h1>
        ${item.itemId ? `<p>${escape(d.productId)} <b data-no-translate>${escape(item.itemId)}</b></p>` : ''}
        <p class="shop-detail-price">${price(item)}</p><p class="shop-price-note">${escape(d.priceNote)}</p>
        <div class="shop-purchase-actions">
          <a class="join-usfans shop-buy" href="${escape(item.buy)}" rel="nofollow" ${item.hasBuy ? 'data-usfans-buy' : ''}>${escape(item.hasBuy ? d.buy.replace(/\s*→\s*$/, '') : d.source)}</a>
          ${shop.otherPlatforms?.(item) || ''}
        </div><div data-usfans-options></div></div></div>
      <section class="shop-qc">${productPhotos(item)}</section>`;
  }

  function renderCatalog() {
    const node = document.querySelector('[data-shop-view]');
    if (!node) return;
    const d = copy();
    const category = query.get('category') || '';
    const source = query.get('source');
    const value = query.get('q') || '';
    const detail = node.dataset.shopView === 'product';
    const heading = d[labels[categories.indexOf(category)]] || d.browse;
    const filters = [[d.browseAll, ''], ...categories.map((slug, i) => [d[labels[i]], slug])];
    if (!detail) node.innerHTML = `<div class="shop-catalog-head"><h1>${escape(heading)}</h1>${searchForm(value)}
      <nav class="shop-filters">${filters.map(([name, slug]) => `<a href="${escape(catalogLink(slug))}" ${category === slug && !value ? 'aria-current="page"' : ''}>${escape(name)}</a>`).join('')}</nav></div><div data-shop-results></div>`;
    const target = detail ? node : node.querySelector('[data-shop-results]');
    if (!currentView) {
      target.innerHTML = `<p role="status">${escape(d.loading)}</p>`;
      if (!request) {
        const params = detail ? new URLSearchParams({source: source || ''}) : query;
        request = fetch('/api/' + (detail ? 'product' : 'catalog') + '?' + params)
          .then(response => {
            if (!response.ok) throw new Error(String(response.status));
            return response.json();
          })
          .then(data => {
            currentView = data;
            if (!detail && value.trim() && Array.isArray(data.products)) track('text_search');
          }, () => { currentView = {failed: true}; })
          .then(renderCatalog);
      }
      return;
    }
    target.innerHTML = currentView.failed ? `<p role="status">${escape(d.unavailable)}</p><a class="shop-back" href="/spreadsheet">${escape(d.browse)}</a>`
      : detail ? product(currentView) : contents(currentView);
    if (detail && !currentView.failed) {
      document.title = currentView.title + ' | USFans Spreadsheet 2026';
      shop.renderProductOptions?.(currentView);
      refreshQc(currentView);
    }
    formatPrices(target);
  }

  function openPhoto(trigger) {
    const images = currentView.images;
    const root = trigger.closest('.shop-gallery');
    const selected = Number(root.dataset.selected || 0);
    const index = trigger.dataset.photo === undefined
      ? (selected + Number(trigger.dataset.step) + images.length) % images.length
      : Number(trigger.dataset.photo);
    root.dataset.selected = index;
    root.querySelector('[data-main-photo]').src = images[index];
    for (const thumb of root.querySelectorAll('[data-photo]')) thumb.setAttribute('aria-pressed', String(Number(thumb.dataset.photo) === index));
  }

  document.addEventListener('click', event => {
    if (event.target.closest('.shop-controls .join-usfans')) track('join_click');
    if (event.target.closest('[data-usfans-buy]')) track('buy_click');
    if (event.target.closest('[data-picker="agents"] a')) track('agent_click');
    if (currentView && event.target.closest('[data-retry-qc]')) {
      track('qc_retry');
      refreshQc(currentView, true);
    }
    const photo = event.target.closest('[data-photo], [data-step]');
    if (photo) openPhoto(photo);
    const option = event.target.closest('.shop-picker [data-value]');
    const box = event.target.closest('.shop-picker');
    for (const other of document.querySelectorAll('.shop-picker[open]')) if (other !== box) other.open = false;
    if (!option) return;
    const value = option.dataset.value;
    box.open = false;
    if (box.dataset.picker === 'language') {
      localStorage.setItem('usfans-lang', value);
      window.usfansRender(value);
      document.querySelector('[data-picker="language"] summary')?.focus();
    } else {
      localStorage.setItem(selectedKey, value);
      box.querySelector('summary span').textContent = value;
      for (const choice of box.querySelectorAll('[data-value]')) choice.setAttribute('aria-pressed', String(choice === option));
      formatPrices();
      box.querySelector('summary').focus();
    }
  });

  document.addEventListener('keydown', event => {
    const picker = event.target.closest('.shop-picker[open]');
    if (picker && event.key === 'Escape') {
      picker.open = false;
      picker.querySelector('summary').focus();
    }
  });

  fetch('https://open.er-api.com/v6/latest/USD', { signal: AbortSignal.timeout(5000) })
    .then(response => {
      if (!response.ok) throw new Error('Rates unavailable');
      return response.json();
    }).then(data => {
      if (data.result !== 'success' || data.base_code !== 'USD') return;
      rates = Object.fromEntries(Object.entries(shop.rates).map(([code, saved]) => [code, Number(data.rates?.[code]) || saved]));
      formatPrices();
    }).catch(() => {});

  Object.assign(shop, { card, escape, picker, controls, track, refreshPurchaseGallery, catalogLink, productLink, formatPrices, searchForm, renderCatalog, categoryLabels: l => labels.map(key => shop.languages[l].copy[key]) });
})();
