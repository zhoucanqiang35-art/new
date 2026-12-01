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
      const saved = localStorage.getItem('usfans-sheett-currency');
      if (currencies.includes(saved)) return saved;
    } catch {}
    return 'USD';
  };
  let currency = selectedCurrency();
  let exchange = {USD:1};
  let locale;
  let extras;
  const categories = [
    ['','browseAll'], ['shoes','shoes'], ['hoodies-sweaters','hoodies'], ['t-shirts','shirts'],
    ['jackets','jackets'], ['pants-shorts','pants'], ['headwear','headwear'], ['accessories','accessories'],
    ['bags','bags'], ['watches','watches'], ['jersey','jerseys'], ['ShortSets','shortSets'],
    ['electronics','electronics'], ['other-stuff','other'],
  ];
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
    return `<form class="search catalog-search" action="/product-catalog" method="get"><input name="q" value="${escape(value)}" type="search" maxlength="140" placeholder="${escape(locale.searchHint || locale.placeholder)}" aria-label="${escape(locale.search)}">${category ? `<input type="hidden" name="category" value="${escape(category)}">` : ''}<input type="hidden" name="lang" value="${locale.code.toUpperCase()}"><button>${escape(locale.search)}</button></form>`;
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

  function cards(products) {
    return `<div class="live-product-grid">${products.map(item => `<a class="live-product-card" href="${productLink(item.id)}">${item.image ? `<img src="${escape(item.image)}" alt="" referrerpolicy="no-referrer" loading="lazy" width="220" height="220">` : '<div class="no-thumb"></div>'}<span>${escape(item.title)}</span>${money(item)}</a>`).join('')}</div>`;
  }

  function categoryLabel(key) {
    return extras[key] || locale[key];
  }

  async function renderCatalog(root) {
    const params = new URLSearchParams(location.search);
    const q = params.get('q') || '';
    const category = params.get('category') || '';
    const page = params.get('page') || '1';
    const filters = categories.map(([key,label]) => {
      const href = catalogLink({...(q && {q}), ...(key && {category:key})});
      return `<a href="${escape(href)}" ${key === category ? 'aria-current="page"' : ''}>${escape(categoryLabel(label))}</a>`;
    }).join('');
    root.innerHTML = `${searchForm(q,category)}<div class="catalog-toolbar"><span class="catalog-count" data-count aria-live="polite"></span>
      <nav class="catalog-category-strip" aria-label="${escape(locale.categories)}">${filters}</nav></div>
      <div class="catalog-results" aria-busy="true"><p role="status">${escape(locale.loading)}</p></div>`;
    const results = root.querySelector('.catalog-results');
    const currentFilter = root.querySelector('.catalog-category-strip [aria-current]');
    if (currentFilter) {
      const active = currentFilter.getBoundingClientRect();
      const strip = currentFilter.parentElement.getBoundingClientRect();
      if (active.left < strip.left || active.right > strip.right) {
        currentFilter.scrollIntoView({block:'nearest', inline:'nearest'});
      }
    }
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
        const products = matches.map(([id, , title, , image, cny]) => ({
          id, title, image: image ? new URL(image, 'https://findspreadsheet.com').href : '', cny,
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

  function galleryMarkup(images) {
    if (!images.length) return `<div class="missing-photo">${escape(locale.galleryEmpty)}</div>`;
    return `<div class="product-gallery" aria-label="${escape(locale.productPhotos)}">
      <div class="gallery-stage"><a class="gallery-image-link" href="${escape(images[0])}" target="_blank" rel="noopener"><img class="gallery-photo" fetchpriority="high" referrerpolicy="no-referrer" src="${escape(images[0])}" alt="${escape(locale.productPhotos)}"></a>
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
      <div class="variant-grid${group.values.some(value=>value.image) ? ' has-images' : ''}">${group.values.map((option,i) => {
        const name = locale.code === 'zh-CN' ? option.localName || option.name : option.name;
        return `<button type="button" class="${option.image ? 'image-option' : ''}" data-variant="${i}" aria-label="${escape(name)}" title="${escape(name)}" aria-pressed="false" ${option.unavailable ? 'disabled' : ''}>${option.image ? `<img src="${escape(option.image)}" referrerpolicy="no-referrer" width="60" height="60" alt="">` : escape(name)}</button>`;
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

  const qcLabels = {
    en:['The source is still processing the QC photos.','Load more photos','Check again','Close photo'],
    'zh-CN':['来源正在处理验货图。','加载更多验货图','重新查询','关闭图片'],
    de:['Die Prüffotos werden noch verarbeitet.','Mehr Fotos laden','Erneut prüfen','Foto schließen'],
    es:['Las fotos de control aún se están procesando.','Cargar más fotos','Volver a comprobar','Cerrar foto'],
    fr:['Les photos de contrôle sont en cours de traitement.','Charger plus de photos','Vérifier de nouveau','Fermer la photo'],
    it:['Le foto di controllo sono in elaborazione.','Carica altre foto','Controlla di nuovo','Chiudi foto'],
    pt:['As fotos de inspeção estão em processamento.','Carregar mais fotos','Verificar novamente','Fechar foto'],
    nl:['De controlefoto’s worden nog verwerkt.','Meer foto’s laden','Opnieuw controleren','Foto sluiten'],
    pl:['Zdjęcia z kontroli są w trakcie przetwarzania.','Załaduj więcej zdjęć','Sprawdź ponownie','Zamknij zdjęcie'],
    sv:['Kontrollbilderna bearbetas fortfarande.','Ladda fler bilder','Kontrollera igen','Stäng bilden'],
    ru:['Фотографии проверки ещё обрабатываются.','Загрузить ещё фото','Проверить снова','Закрыть фото'],
    uk:['Фото перевірки ще обробляються.','Завантажити більше фото','Перевірити знову','Закрити фото'],
    tr:['Kontrol fotoğrafları işleniyor.','Daha fazla fotoğraf yükle','Yeniden kontrol et','Fotoğrafı kapat'],
    ar:['لا تزال صور الفحص قيد المعالجة.','تحميل المزيد من الصور','تحقق مرة أخرى','إغلاق الصورة'],
    he:['תמונות הבדיקה עדיין בעיבוד.','הצגת תמונות נוספות','בדיקה חוזרת','סגירת התמונה'],
    ja:['検品写真を処理中です。','写真をもっと読み込む','再確認','写真を閉じる'],
    ko:['검수 사진을 처리 중입니다.','사진 더 불러오기','다시 확인','사진 닫기'],
    vi:['Ảnh kiểm tra đang được xử lý.','Tải thêm ảnh','Kiểm tra lại','Đóng ảnh'],
    th:['กำลังประมวลผลภาพตรวจสินค้า','โหลดภาพเพิ่มเติม','ตรวจสอบอีกครั้ง','ปิดภาพ'],
    id:['Foto inspeksi masih diproses.','Muat foto lainnya','Periksa lagi','Tutup foto'],
    ms:['Foto pemeriksaan masih diproses.','Muatkan lebih banyak foto','Semak semula','Tutup foto'],
    hi:['जाँच वाली तस्वीरें अभी तैयार हो रही हैं।','और तस्वीरें लोड करें','दोबारा जाँचें','तस्वीर बंद करें'],
  };

  const qcFilters = {
    en:['All styles and sizes','Unspecified'],
    'zh-CN':['全部款式和尺码','未标注'],
    de:['Alle Varianten und Größen','Ohne Angabe'],
    es:['Todos los estilos y tallas','Sin especificar'],
    fr:['Tous les modèles et tailles','Non précisé'],
    it:['Tutti i modelli e le taglie','Non specificato'],
    pt:['Todos os modelos e tamanhos','Não especificado'],
    nl:['Alle stijlen en maten','Niet opgegeven'],
    pl:['Wszystkie warianty i rozmiary','Nie podano'],
    sv:['Alla varianter och storlekar','Ej angivet'],
    ru:['Все модели и размеры','Не указано'],
    uk:['Усі моделі й розміри','Не вказано'],
    tr:['Tüm modeller ve bedenler','Belirtilmemiş'],
    ar:['جميع الأنماط والمقاسات','غير محدد'],
    he:['כל הדגמים והמידות','לא צוין'],
    ja:['すべてのスタイルとサイズ','未指定'],
    ko:['모든 스타일 및 사이즈','표기 없음'],
    vi:['Tất cả kiểu dáng và kích cỡ','Chưa ghi rõ'],
    th:['ทุกแบบและทุกขนาด','ไม่ระบุ'],
    id:['Semua model dan ukuran','Tidak disebutkan'],
    ms:['Semua gaya dan saiz','Tidak dinyatakan'],
    hi:['सभी स्टाइल और साइज़','निर्दिष्ट नहीं'],
  };

  function renderQc(root, item, reference) {
    const showReference = visible => {
      if (reference) reference.hidden = !visible;
    };
    if (item.channel !== '3' || !item.item) {
      root.textContent = locale.emptyQc;
      showReference(true);
      return;
    }

    const [pending,more,retry,close] = qcLabels[locale.code] || qcLabels.en;
    const [allGroups,unspecified] = qcFilters[locale.code] || qcFilters.en;
    const failed = locale.code === 'zh-CN' ? '部分验货图加载失败，可重新查询。'
      : locale.code === 'en' ? 'Some QC photos could not load. Check again.' : locale.unknownQc;
    const cachedNotice = locale.code === 'zh-CN' ? '原图暂不可用，当前显示已保存的验货缩略图。'
      : locale.code === 'en' ? 'Originals are temporarily unavailable. Saved QC thumbnails are shown.' : locale.unknownQc;
    const batch = window.matchMedia?.('(max-width: 760px)').matches ? 4 : 8;
    const number = new Intl.NumberFormat(locale.code);
    const photoLabel = index => locale.qc + ' ' + number.format(index+1);
    const count = (current,total) => number.format(current) + ' / ' + number.format(total);
    root.innerHTML = `<div class="qc-filter" hidden><select aria-label="${escape(allGroups)}"></select></div>
      <div class="qc-grid"></div>
      <div class="qc-controls"><p role="status" data-qc-status></p>
        <button type="button" data-qc-more hidden>${escape(more)}</button>
        <button type="button" data-qc-retry hidden>${escape(retry)}</button>
      </div>
      <dialog class="qc-viewer" aria-label="${escape(locale.qc)}">
        <header><div><span data-qc-position aria-live="polite"></span> <span data-qc-meta></span></div><form method="dialog"><button aria-label="${escape(close)}">×</button></form></header>
        <figure><img alt="" decoding="async" referrerpolicy="no-referrer">
          <figcaption hidden>${escape(failed)} <button type="button" data-qc-viewer-retry>${escape(retry)}</button></figcaption>
        </figure>
        <footer><button type="button" data-qc-step="-1" aria-label="${escape(locale.prevImage)}">‹</button>
          <button type="button" data-qc-step="1" aria-label="${escape(locale.nextImage)}">›</button></footer>
      </dialog>`;

    const grid = root.querySelector('.qc-grid');
    const filter = root.querySelector('select');
    const status = root.querySelector('[data-qc-status]');
    const moreButton = root.querySelector('[data-qc-more]');
    const retryButton = root.querySelector('[data-qc-retry]');
    const viewer = root.querySelector('.qc-viewer');
    const preview = viewer.querySelector('img');
    const previewError = viewer.querySelector('figcaption');
    let entries = [];
    let photos = [];
    let groups = [];
    let group = null;
    let shown = 0;
    let current = 0;
    let openerId;
    let loading = false;
    let retriedAutomatically = false;
    let usingCachedPhotos = false;

    function appendPhotos(amount = batch) {
      const end = Math.min(shown+amount,photos.length);
      const tiles = photos.slice(shown,end).map((entry,offset) => {
        const index = shown+offset;
        const label = photoLabel(index);
        return `<button type="button" data-qc-index="${index}" aria-label="${escape(label)}"><img
          src="${escape(entry.thumbnail || entry.image)}" alt="" width="180" height="180" loading="${index < 4 ? 'eager' : 'lazy'}" decoding="async" referrerpolicy="no-referrer"
          ${entry.thumbnail ? 'data-qc-thumbnail' : ''}>
          <span aria-hidden="true">${number.format(index+1)}</span></button>`;
      }).join('');
      grid.insertAdjacentHTML('beforeend',tiles);
      shown = end;
      moreButton.hidden = shown >= photos.length;
      status.textContent = count(shown,photos.length) + (usingCachedPhotos ? ' · ' + cachedNotice : '');
    }

    function applyFilter(amount) {
      photos = group === null ? entries : entries.filter(entry => entry.group === group);
      grid.replaceChildren();
      shown = 0;
      appendPhotos(amount);
    }

    function updateGroups() {
      const totals = new Map();
      for (const entry of entries) totals.set(entry.group,(totals.get(entry.group) || 0)+1);
      groups = [...totals.keys()].sort((a,b) => a ? b ? a.localeCompare(b,locale.code) : -1 : 1);
      const selected = groups.indexOf(group);
      if (selected === -1) group = null;
      filter.parentElement.hidden = !groups.some(Boolean);
      filter.replaceChildren(
        new Option(allGroups + ' (' + number.format(entries.length) + ')','all'),
        ...groups.map((key,index) => new Option((key || unspecified) + ' (' + number.format(totals.get(key)) + ')',String(index))),
      );
      filter.value = group === null ? 'all' : String(selected);
    }

    function showPhoto(index) {
      if (!photos.length) return;
      current = (index+photos.length) % photos.length;
      const entry = photos[current];
      previewError.hidden = true;
      preview.alt = photoLabel(current);
      preview.src = entry.image;
      viewer.querySelector('[data-qc-position]').textContent = count(current+1,photos.length);
      viewer.querySelector('[data-qc-meta]').textContent = [entry.group,entry.takenAt].filter(Boolean).join(' · ');
    }

    async function load(refresh = false) {
      if (loading) return;
      loading = true;
      root.setAttribute('aria-busy','true');
      retryButton.disabled = true;
      status.textContent = locale.loading;
      let result;
      try {
        result = await api('/api/qc',{item:item.item,...(refresh ? {refresh:'1'} : {})});
      } catch {
        result = {status:'unavailable'};
      }
      if (!root.isConnected) return;
      loading = false;
      root.removeAttribute('aria-busy');
      retryButton.disabled = false;
      const received = Array.isArray(result.entries) ? result.entries : [];
      if (received.length) {
        showReference(false);
        const currentId = photos[current]?.id;
        entries = received;
        usingCachedPhotos = result.cached === true;
        updateGroups();
        applyFilter(shown || batch);
        retryButton.hidden = !usingCachedPhotos;
        if (viewer.open) showPhoto(Math.max(0,photos.findIndex(entry => entry.id === currentId)));
        return;
      }
      if (result.status !== 'none' && entries.length) {
        status.textContent = failed;
        retryButton.hidden = false;
        return;
      }
      entries = [];
      usingCachedPhotos = false;
      updateGroups();
      applyFilter();
      if (viewer.open) viewer.close();
      retryButton.hidden = result.status === 'none';
      showReference(result.status !== 'pending');
      status.textContent = result.status === 'pending' ? pending
        : result.status === 'none' ? locale.emptyQc : locale.unknownQc;
    }

    function handleImageFailure() {
      if (loading) return;
      if (!retriedAutomatically) {
        retriedAutomatically = true;
        load(true);
        return;
      }
      status.textContent = failed;
      retryButton.hidden = false;
    }

    filter.addEventListener('change',() => {
      group = filter.value === 'all' ? null : groups[Number(filter.value)];
      applyFilter();
    });
    moreButton.addEventListener('click', () => {
      const previous = shown;
      appendPhotos();
      if (moreButton.hidden) grid.querySelector(`[data-qc-index="${previous}"]`)?.focus();
    });
    retryButton.addEventListener('click',() => load(true));
    grid.addEventListener('click',event => {
      const opener = event.target.closest('[data-qc-index]');
      if (!opener) return;
      const index = Number(opener.dataset.qcIndex);
      openerId = photos[index]?.id;
      showPhoto(index);
      viewer.showModal();
    });
    grid.addEventListener('error',event => {
      const image = event.target;
      const tile = image.closest?.('[data-qc-index]');
      if (!tile || !(image instanceof HTMLImageElement) || !image.isConnected) return;
      if (image.hasAttribute('data-qc-thumbnail')) {
        image.removeAttribute('data-qc-thumbnail');
        image.src = photos[Number(tile.dataset.qcIndex)].image;
        return;
      }
      tile.classList.add('qc-tile-unavailable');
      handleImageFailure();
    },true);
    preview.addEventListener('error',() => {
      if (!viewer.open) return;
      previewError.hidden = false;
      handleImageFailure();
    });
    viewer.addEventListener('click',event => {
      const step = event.target.closest('[data-qc-step]');
      if (step) showPhoto(current+Number(step.dataset.qcStep));
      if (event.target.closest('[data-qc-viewer-retry]')) load(true);
      else if (event.target === viewer) viewer.close();
    });
    viewer.addEventListener('keydown',event => {
      if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
      event.preventDefault();
      showPhoto(current+(event.key === 'ArrowLeft' ? -1 : 1));
    });
    viewer.addEventListener('close',() => {
      preview.removeAttribute('src');
      const index = photos.findIndex(entry => entry.id === openerId);
      (grid.querySelector(`[data-qc-index="${index}"]`) || retryButton).focus();
    });
    load();
  }

  function bindDetail(root, item) {
    let index = 0;
    const selections = new Map();
    const image = root.querySelector('.gallery-photo');
    function showPhoto(src, next = -1) {
      if (!src || !image) return;
      if (next >= 0) index = next;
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

  async function enhanceOptions(root, item) {
    if (item.officialOptions || !item.buy || !item.item || !item.channel) return;
    const panel = root.querySelector('[data-options]');
    const path = 'https://www.usfans.com/api/goods/info?' + new URLSearchParams({channel:item.channel, goodsId:item.item});
    try {
      const [res, {parseOfficialOptions}] = await Promise.all([
        fetch(path, {headers:{Language:'en', Currency:'USD'}, credentials:'omit', signal:AbortSignal.timeout(6500)}),
        import('/official-product.js'),
      ]);
      if (!res.ok || panel.querySelector('[aria-pressed="true"]')) return;
      const {data} = await res.json();
      if (String(data?.goodsId) !== item.item || (data.channel != null && String(data.channel) !== item.channel)) return;
      const {options, skus} = parseOfficialOptions(data);
      if (!options.length || !root.isConnected || panel.querySelector('[aria-pressed="true"]')) return;
      item.options = options;
      item.skus = skus;
      panel.innerHTML = variantsMarkup(options);
      const offers = skus.map(sku => sku.usd).filter(Boolean);
      if (offers.length) {
        const amount = root.querySelector('.listing-price [data-money]');
        amount.dataset.usd = Math.min(...offers);
        amount.dataset.range = String(new Set(offers).size > 1);
        formatPrices();
      }
    } catch {}
  }

  async function renderProduct(root) {
    const params = new URLSearchParams(location.search);
    const sourceId = params.get('source')?.match(/-(\d+)\.html$/)?.[1];
    const id = params.get('id') || params.get('item') || sourceId;
    if (!id) { location.replace(catalogLink()); return; }
    root.innerHTML = `<div class="product-content" aria-busy="true"><p role="status">${escape(locale.loading)}</p></div>`;
    const content = root.querySelector('.product-content');
    try {
      const item = await api('/api/product',{id});
      const title = locale.code === 'zh-CN' ? item.originalTitle || item.title : item.title;
      document.title = title + ' | USFans Sheett';
      content.innerHTML = `<a class="return-catalog" href="${catalogLink()}">${escape(locale.browse)}</a>
      <div class="listing-layout">${galleryMarkup(item.gallery)}<section class="listing-info">
        <h1>${escape(title)}</h1><p class="listing-id">${escape(locale.productId)} <bdi>${escape(item.item || item.id)}</bdi></p>
        <div class="listing-price">${money(item)}</div>
        ${item.buy ? `<a class="purchase-button" href="${escape(item.buy)}" target="_blank" rel="noopener nofollow">${escape(locale.buy.replace(/\s*[→↗]$/,''))}</a>` : item.listing ? `<a class="purchase-button" href="${escape(item.listing)}" target="_blank" rel="noopener">${escape(locale.source)}</a>` : ''}
        <div class="listing-actions">${platformsMarkup(item)}<button type="button" data-copy-product>${escape(field[4])}</button></div>
        <div data-options>${variantsMarkup(item.options)}</div>
        <p class="listing-note">${escape(locale.priceNote)}</p>
      </section></div>
      <div class="listing-photos">
        <section class="qc-section" id="qc-photos" aria-labelledby="qc-heading">
          <h2 id="qc-heading">${escape(locale.qc)}</h2>
          <div data-qc><p role="status">${escape(locale.loading)}</p></div>
          ${item.gallery.length ? `<div class="qc-reference" data-qc-reference hidden>
            <h3>${escape(locale.productPhotos)}</h3>${photoTiles(item.gallery.slice(0, 6), locale.productPhotos)}
          </div>` : ''}
        </section>
      </div>`;
      bindDetail(content,item);
      enhanceOptions(content,item);
      formatPrices();
      renderQc(content.querySelector('[data-qc]'), item, content.querySelector('[data-qc-reference]'));
      if (location.hash === '#qc-photos') content.querySelector('#qc-photos').scrollIntoView();
    } catch { error(content); }
    finally { content.removeAttribute('aria-busy'); }
  }

  function recoverImage(event) {
    const image = event.target;
    if (!(image instanceof HTMLImageElement) || !image.closest('.catalog-page') || image.closest('[data-qc]')) return;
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

  function init(code, categoryExtras) {
    extras = categoryExtras;
    document.addEventListener('error', recoverImage, true);
    locale = window.catalogLanguages[code];
    field = fields[code];
    document.querySelectorAll('.header-picker').forEach(picker => picker.addEventListener('toggle', () => {
      if (picker.open) document.querySelectorAll('.header-picker[open]').forEach(other => { if (other !== picker) other.open = false; });
    }));
    document.addEventListener('click', event => {
      if (!event.target.closest('.header-picker')) {
        document.querySelectorAll('.header-picker[open]').forEach(picker => { picker.open = false; });
      }
      const button = event.target.closest('[data-currency]');
      if (!button) return;
      currency = button.dataset.currency;
      try { localStorage.setItem('usfans-sheett-currency', currency); } catch {}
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
    const featured = document.querySelector('[data-sheett-featured]');
    if (featured) featured.innerHTML = cards(window.sheettFeatured);
    if (catalog || product || imageSearch || featured) loadRates();
  }

  window.usfansCatalog = {picker, init};
})();
