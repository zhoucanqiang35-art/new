(() => {
  const labels = {
    'ZH-CN': ['热门商品', '选购与比较商品', '查看包裹物流', '在 USFans 的包裹记录里找到物流单号，到承运商页面查看最新扫描。如果状态长时间未更新，记下单号和最新记录，再联系 USFans 客服。', ['一字拖','麻花针织衫','宽松 T 恤','工装夹克','休闲短裤','棒球帽','吊坠项链','国家队球衣','无线耳机','积木套装']],
    RU: ['Популярные товары', 'Выбор и сравнение товаров', 'Отслеживание посылки', 'Откройте посылку в USFans, скопируйте трек-номер и проверьте события на сайте перевозчика. Если статус долго не меняется, отправьте номер и дату последнего события в поддержку USFans.', ['Шлёпанцы','Вязаный свитер','Свободная футболка','Куртка с карманами','Повседневные шорты','Бейсболка','Колье с подвеской','Футболка сборной','Беспроводные наушники','Конструктор']],
    UK: ['Популярні товари', 'Вибір і порівняння товарів', 'Відстеження посилки', 'Відкрийте посилку в USFans, скопіюйте номер відстеження й перевірте події на сайті перевізника. Якщо статус довго не змінюється, передайте номер і дату останньої події службі підтримки.', ['Шльопанці','В’язаний светр','Вільна футболка','Куртка з кишенями','Повсякденні шорти','Бейсболка','Кольє з підвіскою','Футболка збірної','Бездротові навушники','Конструктор']],
    TR: ['Öne çıkan ürünler', 'Ürün bulma ve karşılaştırma', 'Paket takibi', 'USFans paket kaydını açıp takip numarasını kopyalayın ve taşıyıcıda son hareketi kontrol edin. Durum uzun süre değişmezse numarayı ve son kayıt tarihini USFans desteğine iletin.', ['Terlik','Örgü kazak','Bol tişört','Cepli ceket','Günlük şort','Kep','Uçlu kolye','Milli takım forması','Kablosuz kulaklık','Yapı blokları']],
    AR: ['منتجات مميزة', 'العثور على المنتجات ومقارنتها', 'تتبّع الطرد', 'افتح سجل الطرد في USFans وانسخ رقم التتبع ثم راجع أحدث تحديث لدى شركة الشحن. إذا لم يتغيّر الوضع لفترة طويلة، أرسل الرقم وتاريخ آخر تحديث إلى دعم USFans.', ['شبشب','سترة محاكة','قميص واسع','سترة بجيوب','شورت يومي','قبعة بيسبول','قلادة','قميص منتخب','سماعة لاسلكية','مكعبات تركيب']],
    HE: ['מוצרים נבחרים', 'חיפוש והשוואה של מוצרים', 'מעקב אחר החבילה', 'פתחו את פרטי החבילה ב־USFans, העתיקו את מספר המעקב ובדקו את העדכון האחרון אצל המוביל. אם אין עדכון זמן רב, מסרו את המספר ואת תאריך העדכון האחרון לתמיכה של USFans.', ['כפכפים','סוודר סרוג','חולצת טי בגזרה רחבה','מעיל עם כיסים','מכנסיים קצרים','כובע מצחייה','שרשרת עם תליון','חולצת נבחרת','אוזניות אלחוטיות','ערכת קוביות בנייה']],
    JA: ['注目の商品', '商品の探し方と比較方法', '荷物の追跡', 'USFansの荷物詳細から追跡番号をコピーし、配送会社で最新の履歴を確認します。更新が長く止まっている場合は、番号と最後の更新日をUSFansのサポートへ伝えます。', ['スライドサンダル','ケーブルニット','オーバーサイズTシャツ','ユーティリティジャケット','ショートパンツ','キャップ','ペンダント','代表チームユニフォーム','ワイヤレスヘッドセット','組み立てブロック']],
    KO: ['추천 상품', '상품 찾기와 비교', '택배 배송 추적', 'USFans의 배송 내역에서 운송장 번호를 복사하고 배송사의 최신 기록을 확인합니다. 상태가 오래 바뀌지 않으면 번호와 마지막 업데이트 날짜를 USFans 고객지원에 전달합니다.', ['슬라이드 샌들','케이블 니트','오버사이즈 티셔츠','유틸리티 재킷','반바지','야구 모자','펜던트 목걸이','국가대표 유니폼','무선 헤드셋','조립 블록 세트']],
    VI: ['Sản phẩm nổi bật', 'Tìm và so sánh sản phẩm', 'Theo dõi bưu kiện', 'Mở thông tin kiện hàng trên USFans, sao chép mã vận đơn và kiểm tra lượt quét mới nhất của hãng vận chuyển. Nếu lâu không có cập nhật, gửi mã và ngày quét cuối cho bộ phận hỗ trợ USFans.', ['Dép quai ngang','Áo len vặn thừng','Áo phông dáng rộng','Áo khoác nhiều túi','Quần đùi','Mũ lưỡi trai','Dây chuyền mặt treo','Áo đội tuyển','Tai nghe không dây','Bộ khối lắp ráp']],
    TH: ['สินค้าแนะนำ', 'ค้นหาและเปรียบเทียบสินค้า', 'ติดตามพัสดุ', 'เปิดรายการพัสดุใน USFans คัดลอกเลขติดตามแล้วตรวจสถานะล่าสุดกับผู้ขนส่ง หากไม่มีการอัปเดตเป็นเวลานาน ให้แจ้งเลขติดตามและวันที่อัปเดตครั้งล่าสุดแก่ฝ่ายช่วยเหลือ USFans', ['รองเท้าแตะ','เสื้อถักลายเปีย','เสื้อยืดทรงหลวม','เสื้อแจ็กเก็ตหลายกระเป๋า','กางเกงขาสั้น','หมวกแก๊ป','สร้อยคอพร้อมจี้','เสื้อทีมชาติ','หูฟังไร้สาย','ชุดตัวต่อ']],
    ID: ['Produk pilihan', 'Mencari dan membandingkan produk', 'Melacak paket', 'Buka catatan paket di USFans, salin nomor pelacakan, lalu lihat pemindaian terbaru di situs kurir. Jika status lama tidak berubah, kirim nomor dan tanggal pemindaian terakhir ke dukungan USFans.', ['Sandal selop','Sweter rajut','Kaus longgar','Jaket berkantong','Celana pendek','Topi bisbol','Kalung liontin','Jersei tim nasional','Headset nirkabel','Set balok rakitan']],
    MS: ['Produk pilihan', 'Cari dan bandingkan produk', 'Jejak bungkusan', 'Buka rekod bungkusan di USFans, salin nombor penjejakan dan semak imbasan terbaru pada laman kurier. Jika status lama tidak berubah, berikan nombor dan tarikh imbasan terakhir kepada bantuan USFans.', ['Sandal sarung','Baju kait','Kemeja-T longgar','Jaket berpoket','Seluar pendek','Topi besbol','Rantai berloket','Jersi pasukan kebangsaan','Fon kepala tanpa wayar','Set blok binaan']],
    HI: ['चुने हुए उत्पाद', 'उत्पाद खोजें और तुलना करें', 'पार्सल ट्रैक करें', 'USFans में पार्सल का रिकॉर्ड खोलें, ट्रैकिंग नंबर कॉपी करें और वाहक की साइट पर नवीनतम स्कैन देखें। लंबे समय तक अपडेट न आए तो नंबर और अंतिम स्कैन की तारीख USFans सहायता को दें।', ['स्लाइड चप्पल','बुना हुआ स्वेटर','ढीली टी-शर्ट','जेब वाली जैकेट','शॉर्ट्स','बेसबॉल कैप','पेंडेंट हार','राष्ट्रीय टीम की जर्सी','वायरलेस हेडसेट','बिल्डिंग ब्लॉक सेट']],
  };
  const destinations = {
    'ZH-CN':'可配送的目的地', RU:'направлений доставки', UK:'напрямків доставки',
    TR:'gönderim noktası', AR:'وجهة شحن', HE:'יעדי משלוח', JA:'の配送先', KO:'배송 가능 지역',
    VI:'điểm đến giao hàng', TH:'ปลายทางจัดส่ง', ID:'tujuan pengiriman', MS:'destinasi penghantaran',
    HI:'डिलीवरी गंतव्य',
  };
  const categories = ['shoes','hoodies','shirts','jackets','pants','headwear','accessories','jerseys','electronics','other'];
  const categoryPaths = ['shoes','hoodies-sweaters','t-shirts','jackets','pants-shorts','headwear','accessories','jersey','electronics','other-stuff'];
  const articlePaths = ['/seo-articles/usfans-spreadsheet-guide/','/seo-articles/usfans-qc-parcel-guide/','/seo-articles/usfans-tracking-guide/'];

  window.usfansTranslateEditorial = ({code, locale, siteLabels, route, escape}) => {
    if (!Object.hasOwn(labels, code)) return;
    const [featured, compare, tracking, trackingAdvice, products] = labels[code];
    const topics = window.usfansEditorialTopics[code];
    const notes = window.usfansBuyingDetails[code];
    const titles = [compare, topics.guide, tracking];
    const articleCopy = [notes[0], topics.topics[1][1], trackingAdvice];
    const query = (selector, root = document) => root.querySelector(selector);
    const set = (selector, text, root = document) => {
      const element = query(selector, root);
      if (element) element.textContent = text;
    };
    const anchor = (url, text, className = '') =>
      `<a href="${escape(url)}"${className ? ` class="${className}"` : ''}>${escape(text)}</a>`;
    const question = (heading, body, open = false) =>
      `<details${open ? ' open' : ''}><summary>${escape(heading)}</summary><p>${escape(body)}</p></details>`;
    const entries = (list, render) => list.map(render).join('');
    const localizedFooter = query('footer');
    if (localizedFooter) {
      set('[data-t=footerTitle]', 'USFans Spreadsheet', localizedFooter);
      set('[data-t=footerText]', topics.independent, localizedFooter);
      for (const link of localizedFooter.querySelectorAll('a')) {
        link.textContent = locale.browse;
        link.href = route('/product-catalog');
      }
    }

    if (location.pathname === '/') {
      const homeText = {
        eyebrow: locale.independent, heroTitle: locale.hero, heroText: locale.ctaIntro,
        searchNote: locale.searchHint, trustDestinations: destinations[code],
        trustQc: locale.qc, trustPrice: locale.currency, catKicker: locale.categories,
        catTitle: locale.browse, catLead: notes[0], articleKicker: siteLabels['/seo-articles/'],
        articleTitle: topics.guide, articleLead: topics.independent, faqKicker: locale.faq,
        faqTitle: 'USFans ' + locale.faq, faqLead: topics.independent,
      };
      Object.entries(homeText).forEach(([key, value]) => set(`[data-t=${key}]`, value));
      document.querySelectorAll('#categoryGrid .category').forEach(card => {
        const key = new URL(card.href).pathname.split('/')[1];
        const names = {shoes:'shoes','hoodies-sweaters':'hoodies','t-shirts':'shirts',jackets:'jackets','pants-shorts':'pants',headwear:'headwear',accessories:'accessories',jersey:'jerseys',electronics:'electronics','other-stuff':'other'};
        set('strong', locale[names[key]], card);
        query('span', card)?.remove();
      });
      query('#articles .article-grid').innerHTML = entries(titles, (title, index) =>
        `<article class="article-mini"><h3>${anchor(route(articlePaths[index]), title)}</h3><p>${escape(articleCopy[index])}</p></article>`);
      query('#faq .faq').innerHTML = entries(topics.topics, ([heading, body], index) => question(heading, body, index === 0));
      set('.home-product-rail .section-kicker', locale.browse);
      set('.home-product-rail .section-title', featured);
      query('[data-product-rail]').setAttribute('aria-label', featured);
      document.querySelectorAll('[data-rail-category]').forEach((node, index) => { node.textContent = locale[categories[index]]; });
      document.querySelectorAll('.home-product-rail .product-name').forEach((node, index) => {
        node.textContent = products[index];
        query('img', node.closest('.product-card')).alt = products[index];
      });
      document.title = locale.hero + ' | USFans Spreadsheet';
      return;
    }

    const path = location.pathname.replace(/\/$/, '');
    const article = articlePaths.findIndex(url => url.replace(/\/$/, '') === path);
    const known = ['/categories','/product-details','/faq','/seo-articles'];
    if (article < 0 && !known.includes(path)) return;

    const main = query('main');
    main.classList.add('localized-reading');
    const paragraphs = (...items) => entries(items, item => `<p>${escape(item)}</p>`);
    const topic = ([heading, body]) => `<section><h2>${escape(heading)}</h2>${paragraphs(body)}</section>`;
    let heading;
    let content;
    if (path === '/categories') {
      heading = locale.categories;
      content = `${paragraphs(notes[0])}<div class="localized-links">${entries(categories, (key, index) =>
        anchor(route('/product-catalog', {category:categoryPaths[index]}), locale[key], 'localized-card'))}${anchor(route('/product-catalog', {category:'ShortSets'}), locale.shortSets, 'localized-card')}</div>`;
    } else if (path === '/faq') {
      heading = 'USFans ' + locale.faq;
      content = paragraphs(topics.independent) + entries(topics.topics, ([title, body]) => question(title, body)) +
        `<section><h2>${escape(tracking)}</h2>${paragraphs(trackingAdvice)}</section>`;
    } else if (path === '/seo-articles') {
      heading = siteLabels['/seo-articles/'];
      content = `<div class="localized-links">${entries(titles, (title, index) =>
        `<article class="localized-card"><h2>${anchor(route(articlePaths[index]), title)}</h2>${paragraphs(articleCopy[index])}</article>`)}</div>`;
    } else if (article === 2) {
      heading = tracking;
      content = paragraphs(trackingAdvice, notes[6]) + topic(topics.topics[3]);
    } else if (article === 1) {
      heading = topics.guide;
      content = paragraphs(topics.independent) + entries(topics.topics, topic) + paragraphs(notes[5], notes[6]);
    } else {
      heading = compare;
      content = paragraphs(notes[0], notes[1], notes[2]) + topic(topics.topics[0]) + paragraphs(notes[3], notes[4]);
    }
    const guide = window.usfansBuyingGuide.title(code);
    const english = article >= 0 ? ` <a href="${escape(articlePaths[article])}?lang=en" lang="en">English</a>` : '';
    main.innerHTML = `<h1>${escape(heading)}</h1>${content}<p class="localized-actions">${anchor(route('/buying-guide'), guide)}${english}</p>`;
    document.title = heading + ' | USFans Spreadsheet';
  };
})();
