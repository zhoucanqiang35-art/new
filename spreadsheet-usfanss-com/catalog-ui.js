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
  const categories = [
    ['', 'browseAll'], ['shoes', 'shoes'], ['hoodies-sweaters', 'hoodies'], ['t-shirts', 'shirts'],
    ['jackets', 'jackets'], ['pants-shorts', 'pants'], ['headwear', 'headwear'],
    ['accessories', 'accessories'], ['jersey', 'jerseys'], ['ShortSets', 'shortSets'],
    ['electronics', 'electronics'], ['other-stuff', 'other'],
  ];
  const JOIN = 'https://www.usfans.com/register?ref=T2JMMC';
  const escape = value => String(value ?? '').replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[char]);
  const selectedCurrency = () => {
    try {
      const saved = localStorage.getItem('spreadsheet-usfanss-currency');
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

  function searchForm(value = '', category = '') {
    return `<form class="search catalog-search" action="/product-catalog" method="get"><input name="q" value="${escape(value)}" type="search" maxlength="140" placeholder="${escape(locale.searchHint || locale.placeholder)}" aria-label="${escape(locale.search)}">${category ? `<input type="hidden" name="category" value="${escape(category)}">` : ''}<input type="hidden" name="lang" value="${locale.code.toLowerCase()}"><button>${escape(locale.search)}</button></form>`;
  }

  function catalogLink(params = {}) {
    return '/product-catalog?' + new URLSearchParams({lang: locale.code.toLowerCase(), ...params});
  }

  function productLink(id) {
    return '/product?' + new URLSearchParams({id, lang:locale.code.toLowerCase()});
  }

  function error(root) {
    root.replaceChildren();
    const message = document.createElement('p');
    message.setAttribute('role','status');
    message.textContent = locale.unavailable;
    root.append(message);
  }

  function cards(products) {
    return `<div class="live-product-grid">${products.map(item => `<a class="live-product-card" href="${productLink(item.item || item.id)}">${item.image ? `<img src="${escape(item.image)}" alt="" referrerpolicy="no-referrer" loading="lazy" width="220" height="220">` : '<div class="no-thumb"></div>'}<span>${escape(item.title)}</span>${money(item)}</a>`).join('')}</div>`;
  }

  function categoryLabel(key) {
    return locale[key];
  }

  async function renderCatalog(root) {
    const params = new URLSearchParams(location.search);
    const q = params.get('q') || '';
    const category = params.get('category') || '';
    const page = params.get('page') || '1';
    const filters = categories.map(([key,label]) => {
      const href = catalogLink(key ? {category:key} : {});
      return `<a href="${escape(href)}" ${key === category ? 'aria-current="page"' : ''}>${escape(categoryLabel(label))}</a>`;
    }).join('');
    root.innerHTML = `<h1>${escape(locale.browse)}</h1>${searchForm(q,category)}<div class="catalog-toolbar"><span class="catalog-count" data-count aria-live="polite"></span>
      <nav class="catalog-category-strip" aria-label="${escape(locale.categories)}">${filters}</nav></div>
      <div class="catalog-results" aria-busy="true"><p role="status">${escape(locale.loading)}</p></div>`;
    const results = root.querySelector('.catalog-results');
    try {
      const {products, more, page: current, total} = await api('/api/catalog', {q, category, page});
      root.querySelector('[data-count]').textContent = new Intl.NumberFormat(locale.code).format(total);
      if (!products.length) {
        results.innerHTML = `<p role="status">${escape(locale.noResults)}</p>`;
        return;
      }
      const pageLink = number => escape(catalogLink({...(q && {q}), ...(category && {category}), page:number}));
      results.innerHTML = `${cards(products)}<div class="catalog-pager">${current > 1 ? `<a rel="prev" href="${pageLink(current-1)}">${escape(locale.previous)}</a>` : ''}${more ? `<a rel="next" href="${pageLink(current+1)}">${escape(locale.next)}</a>` : ''}</div>`;
      formatPrices();
    } catch { error(results); }
    finally { results.removeAttribute('aria-busy'); }
  }

  function renderImageSearch(root) {
    const labels = locale.image;
    const allowed = ['image/jpeg','image/png','image/webp','image/avif'];
    root.innerHTML = `<h1>${escape(labels[0])}</h1><p class="image-intro">${escape(labels[1])}</p>
      <label class="image-drop">
        <span class="upload-symbol" aria-hidden="true">↑</span><strong>${escape(labels[2])}</strong>
        <small id="image-formats">${escape(labels[3])}</small>
        <input type="file" accept="${allowed.join(',')}" aria-label="${escape(labels[1])}" aria-describedby="image-formats">
      </label><p class="image-privacy">${escape(labels[4])}</p>
      <div class="image-selection" hidden><img alt="${escape(labels[1])}"><button type="button">${escape(labels[7])}</button></div>
      <p class="image-status" role="status"></p><section class="image-matches" aria-label="${escape(labels[6])}"></section>`;
    const drop = root.querySelector('.image-drop');
    const input = drop.querySelector('input');
    const selection = root.querySelector('.image-selection');
    const thumbnail = selection.querySelector('img');
    const status = root.querySelector('.image-status');
    const results = root.querySelector('.image-matches');
    let objectUrl;
    let job = 0;

    function clear() {
      job++;
      if (objectUrl) URL.revokeObjectURL(objectUrl);
      objectUrl = undefined;
      selection.hidden = true;
      thumbnail.removeAttribute('src');
      status.textContent = '';
      results.replaceChildren();
    }

    async function choose(file) {
      clear();
      if (!file) return;
      if ((file.type && !allowed.includes(file.type)) || !file.size || file.size > 10 * 1024 * 1024) {
        status.textContent = labels[8];
        return;
      }
      const activeJob = job;
      objectUrl = URL.createObjectURL(file);
      selection.hidden = false;
      thumbnail.src = objectUrl;
      status.textContent = labels[5];
      try {
        const image = new Image();
        image.src = objectUrl;
        const [engine] = await Promise.all([import('/image-match.js'), image.decode()]);
        if (image.naturalWidth * image.naturalHeight > 40_000_000) throw new Error('Image dimensions too large');
        if (activeJob !== job) return;
        const {matches} = await engine.searchImage(image);
        if (activeJob !== job) return;
        const products = matches.map(([id, item, title, , image, cny, usd]) => ({
          id, item, title, image: image ? new URL(image, 'https://findspreadsheet.com').href : '', cny, usd,
        }));
        if (!products.length) {
          status.textContent = locale.noResults;
          return;
        }
        results.innerHTML = `<h2>${escape(labels[6])}</h2>${cards(products)}`;
        status.textContent = labels[6];
        formatPrices();
      } catch {
        if (activeJob === job) status.textContent = labels[9];
      }
    }
    input.addEventListener('change', () => {
      const file = input.files[0];
      input.value = '';
      choose(file);
    });
    drop.addEventListener('dragover', event => { event.preventDefault(); drop.classList.add('is-dragging'); });
    drop.addEventListener('dragleave', () => drop.classList.remove('is-dragging'));
    drop.addEventListener('drop', event => {
      event.preventDefault();
      drop.classList.remove('is-dragging');
      choose(event.dataTransfer.files[0]);
    });
    selection.querySelector('button').addEventListener('click', () => { clear(); input.focus(); });
  }

  async function completeProductMedia(item) {
    if (item.liveMedia || !item.item || !item.channel) return item;
    const query = new URLSearchParams({channel:item.channel, goodsId:item.item});
    try {
      const [parser, response] = await Promise.all([
        import('/official-product.js?v=1'),
        fetch('https://www.usfans.com/api/goods/info?' + query, {
          credentials: 'omit', signal: AbortSignal.timeout(5000),
        }),
      ]);
      if (!response.ok) return item;
      const {data} = await response.json();
      if (!parser.matchesListing(data, item.channel, item.item)) return item;
      const gallery = parser.officialGallery(data);
      const {options, skus} = parser.parseOfficialOptions(data);
      const prices = skus.map(sku => sku.usd).filter(Boolean);
      return {
        ...item,
        originalTitle: data.title || item.originalTitle,
        gallery: gallery.length ? gallery : item.gallery,
        options: options.length ? options : item.options,
        skus: options.length ? skus : item.skus,
        usd: prices.length ? Math.min(...prices) : item.usd,
        range: prices.length ? Math.min(...prices) !== Math.max(...prices) : item.range,
      };
    } catch { return item; }
  }

  function galleryMarkup(images) {
    if (!images.length) return `<div class="missing-photo">${escape(locale.galleryEmpty)}</div>`;
    return `<div class="product-gallery${images.length > 1 ? ' has-thumbnails' : ''}" aria-label="${escape(locale.productPhotos)}">
      <div class="gallery-stage"><a class="gallery-image-link" href="${escape(images[0])}" target="_blank" rel="noopener"><img class="gallery-photo" referrerpolicy="no-referrer" src="${escape(images[0])}" alt="${escape(locale.productPhotos)}"></a>
      ${images.length > 1 ? `<button type="button" class="gallery-prev" data-gallery-step="-1" aria-label="${escape(locale.prevImage)}">‹</button><button type="button" class="gallery-next" data-gallery-step="1" aria-label="${escape(locale.nextImage)}">›</button><span class="gallery-count" aria-live="polite">1 / ${images.length}</span>` : ''}</div>
      ${images.length > 1 ? `<div class="gallery-thumbnails" aria-label="${escape(locale.productPhotos)}">${images.map((image,index) => `<button type="button" data-photo-index="${index}" aria-label="${escape(locale.productPhotos)} ${index+1}" aria-pressed="${index === 0}"><img src="${escape(image)}" alt="" referrerpolicy="no-referrer" width="64" height="64"></button>`).join('')}</div>` : ''}
      </div>`;
  }

  function optionLabel(group) {
    const english = (group.name || '').replace(/[.。]$/,'').trim();
    return ({style:field[1], size:field[2], dimension:field[2], dimensions:field[2], color:field[3], colour:field[3]})[english.toLowerCase()]
      || (locale.code === 'zh-CN' ? group.localName : group.name);
  }

  function variantsMarkup(options) {
    return options.map((group,index) => `<fieldset class="detail-variants" data-variant-group="${index}"><legend>${escape(optionLabel(group))} <span data-selection></span></legend>
      <div class="variant-grid${group.values.some(option => option.image) ? ' has-images' : ''}">${group.values.map((option,i) => {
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

  function qcTiles(images, label) {
    return `<div class="qc-photo-grid">${images.map((image,index) => `<a href="${escape(image)}" target="_blank" rel="noopener"><img src="${escape(image)}" referrerpolicy="no-referrer" alt="${escape(label)} ${index+1}" width="180" height="175"${index >= 24 ? ' loading="lazy"' : ''}></a>`).join('')}</div>`;
  }

  function bindDetail(root, item) {
    let index = 0;
    const selections = new Map();
    const image = root.querySelector('.gallery-photo');
    const gallery = image?.closest('.product-gallery');
    const thumbnails = root.querySelectorAll('[data-photo-index]');
    const counter = root.querySelector('.gallery-count');
    function showPhoto(src, next = -1) {
      if (!src || !image) return;
      delete image.dataset.fallbackAttempted;
      image.src = src;
      image.parentElement.href = src;
      thumbnails.forEach((button, position) => button.setAttribute('aria-pressed', String(position === next)));
      if (counter) counter.textContent = next < 0 ? '' : `${next+1} / ${item.gallery.length}`;
    }
    function movePhoto(step) {
      index = (index + step + item.gallery.length) % item.gallery.length;
      showPhoto(item.gallery[index], index);
      thumbnails[index]?.scrollIntoView({block:'nearest', inline:'nearest', container:'nearest'});
    }
    if (gallery && item.gallery.length > 1) {
      let touchStart;
      gallery.querySelector('.gallery-stage').addEventListener('touchstart', event => {
        const {clientX:x, clientY:y} = event.touches[0];
        touchStart = {x, y};
      }, {passive:true});
      gallery.querySelector('.gallery-stage').addEventListener('touchend', event => {
        if (!touchStart) return;
        const dx = event.changedTouches[0].clientX - touchStart.x;
        const dy = event.changedTouches[0].clientY - touchStart.y;
        touchStart = undefined;
        if (Math.abs(dx) > 35 && Math.abs(dx) > Math.abs(dy)) movePhoto(dx < 0 ? 1 : -1);
      }, {passive:true});
      gallery.addEventListener('keydown', event => {
        if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
        event.preventDefault();
        movePhoto(event.key === 'ArrowLeft' ? -1 : 1);
      });
    }
    root.addEventListener('click', async event => {
      const photo = event.target.closest('[data-photo-index],[data-gallery-step]');
      if (photo?.dataset.photoIndex != null) {
        index = Number(photo.dataset.photoIndex);
        showPhoto(item.gallery[index], index);
      } else if (photo) {
        movePhoto(Number(photo.dataset.galleryStep));
      }
      const button = event.target.closest('[data-variant]');
      if (button) {
        const group = button.closest('[data-variant-group]');
        const key = Number(group.dataset.variantGroup);
        const option = item.options[key].values[Number(button.dataset.variant)];
        selections.set(key,option.id);
        group.querySelector('[data-selection]').textContent = button.getAttribute('aria-label');
        group.querySelectorAll('[data-variant]').forEach(other => other.setAttribute('aria-pressed',String(other === button)));
        if (option.image) {
          const match = item.gallery.indexOf(option.image);
          if (match !== -1) index = match;
          showPhoto(option.image, match);
        }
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
          await navigator.clipboard.writeText(new URL(productLink(item.item || item.id), location.origin).href);
          copy.textContent = field[5];
        } catch {
          const input = document.createElement('input');
          input.value = new URL(productLink(item.item || item.id), location.origin).href;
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
      const item = await completeProductMedia(await api('/api/product',{id}));
      const title = locale.code === 'zh-CN' ? item.originalTitle || item.title : item.title;
      document.title = title + ' | USFans Spreadsheet';
      content.innerHTML = `<a class="return-catalog" href="${catalogLink()}">${escape(locale.browse)}</a>
      <div class="listing-layout">${galleryMarkup(item.gallery)}<section class="listing-info">
        <h1>${escape(title)}</h1><p class="listing-id">${escape(locale.productId)} <bdi>${escape(item.item || item.id)}</bdi></p>
        <div class="listing-price">${money(item)}</div>
        ${item.buy ? `<a class="purchase-button" href="${escape(item.buy)}" target="_blank" rel="noopener nofollow">${escape(locale.buy.replace(/\s*[→↗]$/,''))}</a>` : item.listing ? `<a class="purchase-button" href="${escape(item.listing)}" target="_blank" rel="noopener">${escape(locale.source)}</a>` : ''}
        <div class="listing-actions">${platformsMarkup(item)}<button type="button" data-copy-product>${escape(field[4])}</button></div>
        ${variantsMarkup(item.options)}
        <p class="listing-note">${escape(locale.priceNote)}</p>
      </section></div>
      <section class="listing-photos qc-section"><h2>${escape(locale.qc)}</h2><div data-qc><p role="status">${escape(locale.loading)}</p></div></section>`;
      bindDetail(content,item);
      formatPrices();
      const qc = content.querySelector('[data-qc]');
      const showQc = (images, status) => {
        if (images?.length) {
          qc.innerHTML = qcTiles(images, locale.qc);
          return;
        }
        const notice = status === 'unavailable' ? locale.unknownQc : locale.emptyQc;
        const fallbackNotice = item.gallery.length ? ' ' + locale.galleryQcFallback : '';
        qc.innerHTML = `<p>${escape(notice + fallbackNotice)}</p>`
          + (item.gallery.length ? qcTiles(item.gallery, locale.productPhotos) : '');
      };
      if (item.channel === '3') api('/api/qc',{item:item.item,media:'4'}).then(data => showQc(data.images, data.status)).catch(() => showQc([], 'unavailable'));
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
      try { localStorage.setItem('spreadsheet-usfanss-currency', currency); } catch {}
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
    const imageSearch = document.querySelector('[data-image-search]');
    if (imageSearch) renderImageSearch(imageSearch);
    if (catalog || product || imageSearch || document.querySelector('[data-money]')) loadRates();
  }

  window.usfansCatalog = {picker, init};
})();
