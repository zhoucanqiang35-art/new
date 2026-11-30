(() => {
  const shop = window.USFansShop;
  const { escape } = shop;
  const labels = {
    en:['Other buying platforms','Color','Size','Check available options on USFans','View buying platforms for this item'],
    'zh-CN':['其他代购平台','颜色','尺码','请在 USFans 查看可选规格','查看此商品的代购入口'],
    es:['Otras plataformas de compra','Color','Talla','Consulta las opciones en USFans','Ver plataformas de compra'],
    fr:['Autres plateformes d’achat','Couleur','Taille','Vérifier les options sur USFans','Voir les plateformes d’achat'],
    de:['Weitere Einkaufsplattformen','Farbe','Größe','Verfügbare Optionen auf USFans prüfen','Einkaufsplattformen ansehen'],
    it:['Altre piattaforme di acquisto','Colore','Taglia','Controlla le opzioni su USFans','Vedi piattaforme di acquisto'],
    pt:['Outras plataformas de compra','Cor','Tamanho','Veja as opções na USFans','Ver plataformas de compra'],
    nl:['Andere aankoopplatforms','Kleur','Maat','Bekijk de opties op USFans','Bekijk aankoopplatforms'],
    pl:['Inne platformy zakupowe','Kolor','Rozmiar','Sprawdź opcje na USFans','Zobacz platformy zakupowe'],
    ru:['Другие платформы закупок','Цвет','Размер','Проверьте варианты на USFans','Посмотреть платформы закупок'],
    uk:['Інші платформи закупівель','Колір','Розмір','Перевірте варіанти на USFans','Переглянути платформи закупівель'],
    tr:['Diğer alışveriş platformları','Renk','Beden','Seçenekleri USFans’ta kontrol edin','Alışveriş platformlarını görüntüle'],
    ar:['منصات شراء أخرى','اللون','المقاس','تحقق من الخيارات على USFans','عرض منصات الشراء'],
    he:['פלטפורמות קנייה נוספות','צבע','מידה','בדקו את האפשרויות ב-USFans','הצגת פלטפורמות קנייה'],
    ja:['その他の購入代行サービス','色','サイズ','USFansで選択肢を確認','購入代行サービスを見る'],
    ko:['다른 구매대행 플랫폼','색상','사이즈','USFans에서 옵션 확인','구매대행 플랫폼 보기'],
    vi:['Nền tảng mua hộ khác','Màu sắc','Kích cỡ','Xem tùy chọn trên USFans','Xem nền tảng mua hộ'],
    th:['แพลตฟอร์มสั่งซื้ออื่น','สี','ขนาด','ดูตัวเลือกบน USFans','ดูแพลตฟอร์มสั่งซื้อ'],
    id:['Platform pembelian lain','Warna','Ukuran','Periksa pilihan di USFans','Lihat platform pembelian'],
    ms:['Platform pembelian lain','Warna','Saiz','Semak pilihan di USFans','Lihat platform pembelian'],
    hi:['अन्य खरीदारी प्लेटफ़ॉर्म','रंग','आकार','USFans पर विकल्प देखें','खरीदारी प्लेटफ़ॉर्म देखें'],
    sv:['Andra inköpsplattformar','Färg','Storlek','Kontrollera alternativ på USFans','Visa inköpsplattformar'],
  };
  const official = 'https://www.usfans.com';
  const pending = new Map();
  const chosen = new Map();

  function productMatch(item) {
    try {
      const url = new URL(item.buy);
      return ['usfans.com','www.usfans.com'].includes(url.hostname) && url.protocol === 'https:'
        ? url.pathname.match(/^\/product\/(\d{1,2})\/(\d{6,16})\/?$/)?.slice(1) : null;
    } catch { return null; }
  }

  function imageUrl(value) {
    if (!value) return '';
    try {
      const url = new URL(value.startsWith('//') ? 'https:' + value : value);
      return url.protocol === 'https:' && !url.username && !url.password ? url.href : '';
    } catch { return ''; }
  }

  async function getOptions(channel, id) {
    const query = new URLSearchParams({channel, goodsId:id});
    const iso = window.usfansActiveLocale === 'zh-CN' ? 'zh' : 'en';
    let data;
    try {
      const res = await fetch(official + '/api/goods/info?' + query, {
        headers: { Language:iso, Currency:'USD' }, credentials:'omit', signal:AbortSignal.timeout(7000),
      });
      if (!res.ok) throw new Error('Options unavailable');
      const body = await res.json();
      if (body.code === 200) data = body.data;
    } catch {}
    if (!data || String(data.goodsId) !== id || (data.channel != null && String(data.channel) !== channel)) return null;
    return data;
  }

  shop.otherPlatforms = item => {
    const locale = window.usfansActiveLocale;
    const [heading, , , , original] = labels[locale] || labels.en;
    const match = productMatch(item);
    const source = 'https://findspreadsheet.com' + item.source;
    const links = match?.[0] === '3'
      ? window.usfansPurchaseAgents.map(agent => `<a href="${escape(agent.template.replaceAll('{productId}', match[1]))}" target="_blank" rel="nofollow noopener"><img src="${escape(agent.logo)}" width="24" height="24" alt="">${escape(agent.name)}</a>`).join('')
      : `<a href="${escape(source)}" target="_blank" rel="noopener">${escape(original)}</a>`;
    return shop.picker('agents', heading, heading, links);
  };

  shop.renderProductOptions = async item => {
    const panel = document.querySelector('[data-usfans-options]');
    if (!panel) return;
    const match = productMatch(item);
    if (!match) return;
    const [channel,id] = match;
    const locale = window.usfansActiveLocale;
    const [,color,size,unavailable] = labels[locale] || labels.en;
    const key = channel + ':' + id;
    if (!pending.has(key)) pending.set(key, getOptions(channel, id));
    const data = await pending.get(key);
    if (!panel.isConnected) return;
    const groups = (data?.properties || []).filter(group => group.valuesList?.length);
    const gallery = Array.isArray(data?.images) ? [...new Set(data.images.map(imageUrl).filter(Boolean))] : [];
    if (gallery.length && !item.usd) shop.refreshPurchaseGallery(item, gallery);
    if (!groups.length) {
      panel.innerHTML = `<p class="variant-status">${escape(unavailable)}</p>`;
      return;
    }
    const valueName = value => locale === 'zh-CN' ? (value.valueName || value.valueNameEn) : (value.valueNameEn || value.valueName);
    panel.innerHTML = groups.map((group, position) => {
      const name = group.propNameEn || group.propName;
      const label = /^(color|colour|颜色)$/i.test(name) ? color : /^(size|尺码)$/i.test(name) ? size : (locale === 'zh-CN' ? group.propName || name : name);
      const groupKey = key + ':' + position;
      const buttons = group.valuesList.map((value,index) => {
        const name = valueName(value);
        const photo = imageUrl(value.picUrl);
        return `<button type="button" data-variant-index="${index}" title="${escape(name)}" aria-label="${escape(name)}" aria-pressed="${chosen.get(groupKey) === index}">${photo ? `<img src="${escape(photo)}" width="58" height="58" alt="" decoding="async">` : escape(name)}</button>`;
      }).join('');
      return `<fieldset class="shop-variant" data-variant-group="${position}"><legend>${escape(label)} <span data-choice>${escape(valueName(group.valuesList[chosen.get(groupKey)] || {}))}</span></legend><div>${buttons}</div></fieldset>`;
    }).join('');
    panel.onclick = event => {
      const button = event.target.closest('[data-variant-index]');
      if (!button) return;
      const field = button.closest('[data-variant-group]');
      const position = Number(field.dataset.variantGroup);
      const index = Number(button.dataset.variantIndex);
      const value = groups[position].valuesList[index];
      chosen.set(key + ':' + position, index);
      field.querySelector('[data-choice]').textContent = valueName(value);
      for (const option of field.querySelectorAll('button')) option.setAttribute('aria-pressed', String(option === button));
      const img = document.querySelector('[data-main-photo]');
      const photo = imageUrl(value.picUrl);
      if (img && photo) img.src = photo;
    };
  };
})();
