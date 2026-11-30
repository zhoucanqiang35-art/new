(() => {
  const currencies = ['USD','EUR','GBP','CAD','AUD','CNY','JPY','KRW','PLN','SEK','NOK','DKK','CHF','NZD','BRL','MXN','TRY','ILS','INR','THB','IDR','MYR'];
  const fields = {
    EN:['Other buying platforms','Style','Size','Color','Copy product link','Link copied','Detail photos'],
    DE:['Weitere Einkaufsplattformen','Stil','Größe','Farbe','Produktlink kopieren','Link kopiert','Detailfotos'],
    FR:['Autres plateformes d’achat','Modèle','Taille','Couleur','Copier le lien du produit','Lien copié','Photos de détail'],
    ES:['Otras plataformas de compra','Modelo','Talla','Color','Copiar enlace del producto','Enlace copiado','Fotos de detalle'],
    IT:['Altre piattaforme di acquisto','Modello','Taglia','Colore','Copia link del prodotto','Link copiato','Foto di dettaglio'],
    PT:['Outras plataformas de compra','Modelo','Tamanho','Cor','Copiar link do produto','Link copiado','Fotos de detalhe'],
    NL:['Andere aankoopplatforms','Model','Maat','Kleur','Productlink kopiëren','Link gekopieerd','Detailfoto’s'],
    PL:['Inne platformy zakupowe','Wariant','Rozmiar','Kolor','Kopiuj link do produktu','Link skopiowany','Zdjęcia szczegółów'],
    RU:['Другие площадки','Модель','Размер','Цвет','Скопировать ссылку на товар','Ссылка скопирована','Фото деталей'],
    UK:['Інші платформи','Модель','Розмір','Колір','Скопіювати посилання на товар','Посилання скопійовано','Фото деталей'],
    TR:['Diğer alışveriş platformları','Model','Beden','Renk','Ürün bağlantısını kopyala','Bağlantı kopyalandı','Detay fotoğrafları'],
    AR:['منصات شراء أخرى','النمط','المقاس','اللون','نسخ رابط المنتج','تم نسخ الرابط','صور التفاصيل'],
    HE:['פלטפורמות קנייה נוספות','דגם','מידה','צבע','העתקת קישור למוצר','הקישור הועתק','תמונות תקריב'],
    JA:['その他の購入代行サービス','デザイン','サイズ','色','商品リンクをコピー','リンクをコピーしました','詳細写真'],
    KO:['다른 구매대행 플랫폼','스타일','사이즈','색상','상품 링크 복사','링크가 복사되었습니다','상세 사진'],
    VI:['Nền tảng mua hộ khác','Kiểu dáng','Kích cỡ','Màu sắc','Sao chép liên kết sản phẩm','Đã sao chép liên kết','Ảnh chi tiết'],
    TH:['แพลตฟอร์มสั่งซื้ออื่น','รูปแบบ','ขนาด','สี','คัดลอกลิงก์สินค้า','คัดลอกลิงก์แล้ว','ภาพรายละเอียด'],
    ID:['Platform pembelian lain','Model','Ukuran','Warna','Salin tautan produk','Tautan disalin','Foto detail'],
    MS:['Platform pembelian lain','Gaya','Saiz','Warna','Salin pautan produk','Pautan disalin','Foto perincian'],
    HI:['अन्य खरीदारी प्लेटफ़ॉर्म','स्टाइल','आकार','रंग','उत्पाद लिंक कॉपी करें','लिंक कॉपी हो गया','विस्तृत तस्वीरें'],
    SV:['Andra inköpsplattformar','Modell','Storlek','Färg','Kopiera produktlänk','Länken kopierades','Detaljbilder'],
    'ZH-CN':['其他代购平台','款式','尺码','颜色','复制商品链接','已复制链接','细节照片'],
  };
  const JOIN = 'https://www.usfans.com/register?ref=T2JMMC';
  const escape = value => String(value ?? '').replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[char]);
  const selectedCurrency = () => {
    try {
      const saved = localStorage.getItem('usfanssss-currency');
      if (currencies.includes(saved)) return saved;
    } catch {}
    return 'USD';
  };
  let currency = selectedCurrency();
  let exchange = {USD:1};
  let locale;
  let field;
  let rateRequest;
  const api = (path, params = {}) => fetch(path + '?' + new URLSearchParams(params), {signal: AbortSignal.timeout(12000)}).then(response => {
    if (!response.ok) throw new Error('Request failed');
    return response.json();
  });

  function picker(code) {
    const copy = window.catalogLanguages[code];
    return `<details class="lang header-picker"><summary aria-label="${escape(copy.currency)}"><span>${currency}</span></summary><div class="langs currency-options" aria-label="${escape(copy.currency)}">${currencies.map(value => `<button type="button" data-currency="${value}" aria-pressed="${value === currency}">${value}</button>`).join('')}</div></details><a class="join-usfans" href="${JOIN}" target="_blank" rel="sponsored noopener">${escape(copy.join)}</a>`;
  }

  function formatPrices() {
    document.querySelectorAll('[data-money]').forEach(el => {
      const usd = Number(el.dataset.usd);
      const cny = Number(el.dataset.cny);
      const base = usd || (cny && exchange.CNY ? cny / exchange.CNY : 0);
      if (!base || !exchange[currency]) {
        el.textContent = locale.priceUnavailable;
        return;
      }
      const amount = new Intl.NumberFormat(locale.code, {style:'currency', currency, currencyDisplay:'code'}).format(base * exchange[currency]);
      el.textContent = (el.dataset.range === 'true' || !usd ? '≈ ' : '') + amount;
    });
  }

  function money({usd, cny, range}) {
    return `<strong data-money data-usd="${Number(usd) || ''}" data-cny="${Number(cny) || ''}" data-range="${Boolean(range)}"></strong>`;
  }

  function loadRates() {
    rateRequest ??= api('/api/rates')
      .catch(() => fetch('/data/usd-rates.json').then(res => res.json()))
      .then(result => { exchange = {...result.rates, USD:1}; formatPrices(); })
      .catch(() => { rateRequest = undefined; });
    return rateRequest;
  }

  function searchForm(value = '') {
    return `<form class="search catalog-search" action="/product-catalog" method="get"><input name="q" value="${escape(value)}" type="search" maxlength="140" placeholder="${escape(locale.searchHint || locale.placeholder)}" aria-label="${escape(locale.search)}"><input type="hidden" name="lang" value="${locale.code.toUpperCase()}"><button>${escape(locale.search)}</button></form>`;
  }

  function catalogLink(params = {}) {
    return '/product-catalog?' + new URLSearchParams({lang: locale.code.toUpperCase(), ...params});
  }

  function productLink(id) {
    return '/product?' + new URLSearchParams({id, lang:locale.code.toUpperCase()});
  }

  function error(root) {
    root.replaceChildren();
    const message = document.createElement('p');
    message.setAttribute('role','status');
    message.textContent = locale.unavailable;
    root.append(message);
  }

  async function renderCatalog(root) {
    const params = new URLSearchParams(location.search);
    const q = params.get('q') || '';
    const category = params.get('category') || '';
    const page = params.get('page') || '1';
    root.innerHTML = `${searchForm(q)}<div class="catalog-results" aria-busy="true"><p role="status">${escape(locale.loading)}</p></div>`;
    const results = root.querySelector('.catalog-results');
    try {
      const {products, more, page: current, total} = await api('/api/catalog', {q, category, page});
      if (!products.length) {
        results.innerHTML = `<p role="status">${escape(locale.noResults)}</p>`;
        return;
      }
      const pageLink = number => catalogLink({...(q && {q}), ...(category && {category}), page:number});
      const categoryLabel = params.get('label') || ({
        shoes:locale.shoes, jackets:locale.jackets, 't-shirts':locale.shirts, 'hoodies-sweaters':locale.hoodies,
        'pants-shorts':locale.pants, headwear:locale.headwear, accessories:locale.accessories, electronics:locale.electronics,
      })[category];
      results.innerHTML = `<div class="catalog-count">${q || categoryLabel ? escape(q || categoryLabel) + ' · ' : ''}${new Intl.NumberFormat(locale.code).format(total)}</div>
        <div class="live-product-grid">${products.map(item => `<a class="live-product-card" href="${productLink(item.id)}">${item.image ? `<img src="${escape(item.image)}" alt="" referrerpolicy="no-referrer" loading="lazy" width="220" height="220">` : '<div class="no-thumb"></div>'}<span>${escape(item.title)}</span>${money(item)}</a>`).join('')}</div>
        <div class="catalog-pager">${current > 1 ? `<a rel="prev" href="${pageLink(current-1)}">${escape(locale.previous)}</a>` : ''}${more ? `<a rel="next" href="${pageLink(current+1)}">${escape(locale.next)}</a>` : ''}</div>`;
      formatPrices();
    } catch { error(results); }
    finally { results.removeAttribute('aria-busy'); }
  }

  function galleryMarkup(images) {
    if (!images.length) return `<div class="missing-photo">${escape(locale.galleryEmpty)}</div>`;
    return `<div class="product-gallery" aria-label="${escape(locale.productPhotos)}">
      <div class="gallery-stage"><a class="gallery-image-link" href="${escape(images[0])}" target="_blank" rel="noopener"><img class="gallery-photo" referrerpolicy="no-referrer" src="${escape(images[0])}" alt="${escape(locale.productPhotos)}"></a>
      ${images.length > 1 ? `<button type="button" class="gallery-prev" data-gallery-step="-1" aria-label="${escape(locale.prevImage)}">‹</button><button type="button" class="gallery-next" data-gallery-step="1" aria-label="${escape(locale.nextImage)}">›</button><span class="gallery-count" aria-live="polite">1 / ${images.length}</span>` : ''}</div>
      ${images.length > 1 ? `<div class="gallery-thumbnails">${images.map((image,index) => `<button type="button" data-photo-index="${index}" aria-label="${escape(locale.productPhotos)} ${index+1}" aria-pressed="${index === 0}"><img src="${escape(image)}" alt="" referrerpolicy="no-referrer" width="64" height="64"></button>`).join('')}</div>` : ''}
      </div>`;
  }

  function optionLabel(group) {
    const english = (group.name || '').replace(/[.。]$/,'').trim();
    return ({style:field[1], size:field[2], color:field[3], colour:field[3]})[english.toLowerCase()]
      || (locale.code === 'zh-CN' ? group.localName : group.name);
  }

  function variantsMarkup(options) {
    return options.map((group,index) => `<fieldset class="detail-variants" data-variant-group="${index}"><legend>${escape(optionLabel(group))} <span data-selection></span></legend>
      <div class="variant-grid">${group.values.map((option,i) => {
        const name = locale.code === 'zh-CN' ? option.localName || option.name : option.name;
        return `<button type="button" class="${option.image ? 'image-option' : ''}" data-variant="${i}" aria-label="${escape(name)}" title="${escape(name)}" aria-pressed="false">${option.image ? `<img src="${escape(option.image)}" referrerpolicy="no-referrer" width="60" height="60" alt="">` : escape(name)}</button>`;
      }).join('')}</div></fieldset>`).join('');
  }

  function platformsMarkup(item) {
    if (!item.item || item.channel !== '3') return '';
    const agents = window.usfansPurchaseAgents;
    return `<details class="platform-picker"><summary>${escape(field[0])}</summary><div class="platform-grid">
      ${agents.map(agent => {
        const link = new URL(agent.template.replaceAll('{productId}',item.item));
        ['inviteCode','invite_code','ref','partnercode','inviter','memberId','tracking'].forEach(key => link.searchParams.delete(key));
        const href = link.href.replace(/([?&])memberId=\d+$/, '');
        return `<a href="${escape(href)}" target="_blank" rel="noopener nofollow"><img src="${escape(agent.logo)}" alt="" width="22" height="22">${escape(agent.name)}</a>`;
      }).join('')}</div></details>`;
  }

  function photoTiles(images, title) {
    return `<div class="detail-photo-grid">${images.map((image,index) => `<a href="${escape(image)}" target="_blank" rel="noopener"><img src="${escape(image)}" referrerpolicy="no-referrer" alt="${escape(title)} ${index+1}" width="180" height="175"></a>`).join('')}</div>`;
  }

  function bindDetail(root, item) {
    let index = 0;
    const selections = new Map();
    const image = root.querySelector('.gallery-photo');
    function showPhoto(src, next = -1) {
      if (!src || !image) return;
      delete image.dataset.fallbackAttempted;
      image.src = src;
      image.parentElement.href = src;
      root.querySelectorAll('[data-photo-index]').forEach(button => button.setAttribute('aria-pressed', String(Number(button.dataset.photoIndex) === next)));
      const counter = root.querySelector('.gallery-count');
      if (counter) counter.textContent = next < 0 ? '' : `${next+1} / ${item.gallery.length}`;
    }
    root.addEventListener('click', async event => {
      const photo = event.target.closest('[data-photo-index],[data-gallery-step]');
      if (photo) {
        index = photo.dataset.photoIndex != null ? Number(photo.dataset.photoIndex) : (index + Number(photo.dataset.galleryStep) + item.gallery.length) % item.gallery.length;
        showPhoto(item.gallery[index], index);
      }
      const button = event.target.closest('[data-variant]');
      if (button) {
        const group = button.closest('[data-variant-group]');
        const key = Number(group.dataset.variantGroup);
        const option = item.options[key].values[Number(button.dataset.variant)];
        selections.set(key,option.id);
        group.querySelector('[data-selection]').textContent = button.getAttribute('aria-label');
        group.querySelectorAll('[data-variant]').forEach(other => other.setAttribute('aria-pressed',String(other === button)));
        if (option.image) showPhoto(option.image,item.gallery.indexOf(option.image));
        if (item.skus.length) {
          const matched = item.skus.filter(sku => [...selections.values()].every(id => sku.values.includes(id)));
          const usd = matched.map(sku => sku.usd).filter(Boolean);
          const cny = matched.map(sku => sku.cny).filter(Boolean);
          const el = root.querySelector('.listing-price [data-money]');
          el.dataset.usd = usd.length ? Math.min(...usd) : '';
          el.dataset.cny = cny.length ? Math.min(...cny) : '';
          el.dataset.range = String(new Set(usd.length ? usd : cny).size > 1);
          formatPrices();
        }
      }
      const copy = event.target.closest('[data-copy-product]');
      if (copy) {
        try {
          await navigator.clipboard.writeText(new URL(productLink(item.id), location.origin).href);
          copy.textContent = field[5];
        } catch {
          const input = document.createElement('input');
          input.value = new URL(productLink(item.id), location.origin).href;
          input.readOnly = true;
          input.setAttribute('aria-label', field[4]);
          copy.replaceWith(input);
          input.select();
        }
      }
    });
  }

  async function renderProduct(root) {
    const params = new URLSearchParams(location.search);
    const sourceId = params.get('source')?.match(/-(\d+)\.html$/)?.[1];
    const id = params.get('id') || params.get('item') || sourceId;
    if (!id) { location.replace(catalogLink()); return; }
    root.innerHTML = `${searchForm()}<div class="product-content" aria-busy="true"><p role="status">${escape(locale.loading)}</p></div>`;
    const content = root.querySelector('.product-content');
    try {
      const item = await api('/api/product',{id});
      const title = locale.code === 'zh-CN' ? item.originalTitle || item.title : item.title;
      document.title = title + ' | USFANSSS';
      content.innerHTML = `<a class="return-catalog" href="${catalogLink()}">${escape(locale.browse)}</a>
      <div class="listing-layout">${galleryMarkup(item.gallery)}<section class="listing-info">
        <h1>${escape(title)}</h1><p class="listing-id">${escape(locale.productId)} <bdi>${escape(item.item || item.id)}</bdi></p>
        <div class="listing-price">${money(item)}</div>
        ${item.buy ? `<a class="purchase-button" href="${escape(item.buy)}" target="_blank" rel="noopener nofollow">${escape(locale.buy.replace(/\s*[→↗]$/,''))}</a>` : item.listing ? `<a class="purchase-button" href="${escape(item.listing)}" target="_blank" rel="noopener">${escape(locale.source)}</a>` : ''}
        <div class="listing-actions">${platformsMarkup(item)}<button type="button" data-copy-product>${escape(field[4])}</button></div>
        ${variantsMarkup(item.options)}
        <p class="listing-note">${escape(locale.priceNote)}</p>
      </section></div>
      <section class="listing-photos">${item.detail.length ? `<h2>${escape(field[6])}</h2>${photoTiles(item.detail,field[6])}` : ''}
      <div class="qc-section"><h2>${escape(locale.qc)}</h2><div data-qc><p role="status">${escape(locale.loading)}</p></div></div></section>`;
      bindDetail(content,item);
      formatPrices();
      const qc = content.querySelector('[data-qc]');
      const showQc = (images,status) => {
        qc.innerHTML = images.length ? photoTiles(images,locale.qc) : `<p>${escape(status === 'unavailable' ? locale.unknownQc : locale.emptyQc)}</p>`;
      };
      if (item.channel === '3') api('/api/qc',{item:item.item}).then(data => showQc(data.images, data.status)).catch(() => showQc([], 'unavailable'));
      else showQc([],'empty');
    } catch { error(content); }
    finally { content.removeAttribute('aria-busy'); }
  }

  function recoverImage(event) {
    const image = event.target;
    if (!(image instanceof HTMLImageElement) || !image.closest('.catalog-page')) return;
    const failed = new URL(image.src);
    const isProductAsset = ['si.geilicdn.com', 'img.alicdn.com', 'cbu01.alicdn.com', 'findspreadsheet.com'].includes(failed.hostname);
    if (!image.dataset.fallbackAttempted && isProductAsset) {
      image.dataset.fallbackAttempted = 'true';
      image.src = '/api/photo?' + new URLSearchParams({url:failed.href});
      return;
    }
    const variant = image.closest('button.image-option');
    if (variant) {
      variant.textContent = variant.getAttribute('aria-label');
      variant.classList.remove('image-option');
    }
  }

  function init(code) {
    document.addEventListener('error', recoverImage, true);
    locale = window.catalogLanguages[code];
    field = fields[code];
    document.querySelectorAll('.header-picker').forEach(picker => picker.addEventListener('toggle', () => {
      if (picker.open) document.querySelectorAll('.header-picker[open]').forEach(other => { if (other !== picker) other.open = false; });
    }));
    document.addEventListener('click', event => {
      const button = event.target.closest('[data-currency]');
      if (!button) return;
      currency = button.dataset.currency;
      try { localStorage.setItem('usfanssss-currency', currency); } catch {}
      button.closest('details').querySelector('summary span').textContent = currency;
      button.closest('details').open = false;
      document.querySelectorAll('[data-currency]').forEach(option => option.setAttribute('aria-pressed', String(option.dataset.currency === currency)));
      formatPrices();
      loadRates();
    });
    document.addEventListener('keydown', event => {
      if (event.key !== 'Escape') return;
      const menu = document.querySelector('.header-picker[open]');
      if (menu) { menu.open = false; menu.querySelector('summary').focus(); }
    });
    const catalog = document.querySelector('[data-live-catalog]');
    const product = document.querySelector('[data-live-product]');
    if (catalog) renderCatalog(catalog);
    if (product) renderProduct(product);
    if (catalog || product) loadRates();
  }

  window.usfansCatalog = {picker, init};
})();
