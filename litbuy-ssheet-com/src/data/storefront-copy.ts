const labels = [
  'Home', 'Product categories', 'SEO articles', 'Product finds', 'QC guide', 'FAQ',
  'Image Search', 'Language', 'Choose language', 'Currency', 'Register', 'Search',
  'Try sneakers, hoodie, or 7866623967', 'Buy with LitBuy', 'Other shopping agents',
  'Product photos', 'QC photos', 'Choose an image', 'Reference price', 'All products',
  'Product page →', 'View detail →',
];

const translations = {
  de: 'Startseite|Produktkategorien|SEO-Artikel|Produktfunde|QC-Leitfaden|FAQ|Bildersuche|Sprache|Sprache wählen|Währung|Registrieren|Suchen|Sneaker, Hoodie oder 7866623967|Bei LitBuy kaufen|Weitere Einkaufsagenten|Produktfotos|QC-Fotos|Bild auswählen|Richtpreis|Alle Produkte|Produktseite →|Details ansehen →',
  fr: 'Accueil|Catégories de produits|Articles SEO|Découvertes produits|Guide QC|FAQ|Recherche par image|Langue|Choisir la langue|Devise|S’inscrire|Rechercher|Baskets, sweat ou 7866623967|Acheter via LitBuy|Autres agents d’achat|Photos du produit|Photos QC|Choisir une image|Prix indicatif|Tous les produits|Page du produit →|Voir le détail →',
  es: 'Inicio|Categorías de productos|Artículos SEO|Productos encontrados|Guía QC|Preguntas frecuentes|Búsqueda por imagen|Idioma|Elegir idioma|Moneda|Registrarse|Buscar|Zapatillas, sudadera o 7866623967|Comprar con LitBuy|Otros agentes de compra|Fotos del producto|Fotos QC|Elegir una imagen|Precio de referencia|Todos los productos|Página del producto →|Ver detalles →',
  it: 'Home|Categorie prodotti|Articoli SEO|Prodotti trovati|Guida QC|FAQ|Ricerca per immagine|Lingua|Scegli la lingua|Valuta|Registrati|Cerca|Sneakers, felpa o 7866623967|Acquista con LitBuy|Altri agenti di acquisto|Foto del prodotto|Foto QC|Scegli un’immagine|Prezzo indicativo|Tutti i prodotti|Pagina prodotto →|Vedi dettagli →',
  pt: 'Início|Categorias de produtos|Artigos SEO|Produtos encontrados|Guia QC|Perguntas frequentes|Busca por imagem|Idioma|Escolher idioma|Moeda|Cadastrar-se|Pesquisar|Tênis, moletom ou 7866623967|Comprar com LitBuy|Outros agentes de compra|Fotos do produto|Fotos QC|Escolher uma imagem|Preço de referência|Todos os produtos|Página do produto →|Ver detalhes →',
  nl: 'Home|Productcategorieën|SEO-artikelen|Productvondsten|QC-gids|Veelgestelde vragen|Zoeken op afbeelding|Taal|Kies taal|Valuta|Registreren|Zoeken|Sneakers, hoodie of 7866623967|Kopen via LitBuy|Andere inkoopagenten|Productfoto’s|QC-foto’s|Kies een afbeelding|Richtprijs|Alle producten|Productpagina →|Bekijk details →',
  pl: 'Strona główna|Kategorie produktów|Artykuły SEO|Znaleziska produktów|Przewodnik QC|FAQ|Wyszukiwanie obrazem|Język|Wybierz język|Waluta|Zarejestruj się|Szukaj|Sneakersy, bluza lub 7866623967|Kup przez LitBuy|Inni pośrednicy zakupowi|Zdjęcia produktu|Zdjęcia QC|Wybierz obraz|Cena orientacyjna|Wszystkie produkty|Strona produktu →|Zobacz szczegóły →',
  ru: 'Главная|Категории товаров|SEO-статьи|Подборки товаров|Руководство QC|Вопросы и ответы|Поиск по фото|Язык|Выберите язык|Валюта|Регистрация|Поиск|Кроссовки, худи или 7866623967|Купить через LitBuy|Другие посредники|Фото товара|Фото QC|Выберите изображение|Ориентировочная цена|Все товары|Страница товара →|Подробнее →',
  sv: 'Startsida|Produktkategorier|SEO-artiklar|Produktfynd|QC-guide|Vanliga frågor|Bildsökning|Språk|Välj språk|Valuta|Registrera dig|Sök|Sneakers, huvtröja eller 7866623967|Köp med LitBuy|Andra inköpsombud|Produktbilder|QC-bilder|Välj en bild|Referenspris|Alla produkter|Produktsida →|Visa detaljer →',
  da: 'Forside|Produktkategorier|SEO-artikler|Produktfund|QC-guide|Ofte stillede spørgsmål|Billedsøgning|Sprog|Vælg sprog|Valuta|Tilmeld dig|Søg|Sneakers, hættetrøje eller 7866623967|Køb med LitBuy|Andre indkøbsagenter|Produktbilleder|QC-billeder|Vælg et billede|Referencepris|Alle produkter|Produktside →|Se detaljer →',
  nb: 'Hjem|Produktkategorier|SEO-artikler|Produktfunn|QC-veiledning|Vanlige spørsmål|Bildesøk|Språk|Velg språk|Valuta|Registrer deg|Søk|Joggesko, hettegenser eller 7866623967|Kjøp med LitBuy|Andre innkjøpsagenter|Produktbilder|QC-bilder|Velg et bilde|Referansepris|Alle produkter|Produktside →|Se detaljer →',
  fi: 'Etusivu|Tuoteryhmät|SEO-artikkelit|Tuotelöydöt|QC-opas|Usein kysytyt kysymykset|Kuvahaku|Kieli|Valitse kieli|Valuutta|Rekisteröidy|Hae|Lenkkarit, huppari tai 7866623967|Osta LitBuyn kautta|Muut ostoagentit|Tuotekuvat|QC-kuvat|Valitse kuva|Viitehinta|Kaikki tuotteet|Tuotesivu →|Katso tiedot →',
  cs: 'Domů|Kategorie produktů|Články SEO|Nalezené produkty|Průvodce QC|Časté dotazy|Vyhledávání obrázkem|Jazyk|Vyberte jazyk|Měna|Registrovat se|Hledat|Tenisky, mikina nebo 7866623967|Koupit přes LitBuy|Další nákupní zprostředkovatelé|Fotky produktu|Fotky QC|Vyberte obrázek|Orientační cena|Všechny produkty|Stránka produktu →|Zobrazit podrobnosti →',
  ro: 'Acasă|Categorii de produse|Articole SEO|Produse găsite|Ghid QC|Întrebări frecvente|Căutare după imagine|Limbă|Alege limba|Monedă|Înregistrează-te|Caută|Adidași, hanorac sau 7866623967|Cumpără prin LitBuy|Alți agenți de cumpărare|Fotografii de produs|Fotografii QC|Alege o imagine|Preț de referință|Toate produsele|Pagina produsului →|Vezi detalii →',
  tr: 'Ana sayfa|Ürün kategorileri|SEO yazıları|Bulunan ürünler|QC rehberi|Sık sorulan sorular|Görselle arama|Dil|Dil seçin|Para birimi|Kayıt ol|Ara|Spor ayakkabı, sweatshirt veya 7866623967|LitBuy ile satın al|Diğer alışveriş aracıları|Ürün fotoğrafları|QC fotoğrafları|Görsel seçin|Referans fiyat|Tüm ürünler|Ürün sayfası →|Ayrıntıları gör →',
  ar: 'الرئيسية|فئات المنتجات|مقالات تحسين البحث|المنتجات المكتشفة|دليل فحص الجودة|الأسئلة الشائعة|البحث بالصورة|اللغة|اختر اللغة|العملة|التسجيل|بحث|حذاء رياضي أو سترة أو 7866623967|اشترِ عبر LitBuy|وكلاء شراء آخرون|صور المنتج|صور فحص الجودة|اختر صورة|السعر المرجعي|كل المنتجات|صفحة المنتج ←|عرض التفاصيل ←',
  ja: 'ホーム|商品カテゴリ|SEO記事|商品一覧|検品ガイド|よくある質問|画像検索|言語|言語を選択|通貨|登録|検索|スニーカー、パーカー、7866623967|LitBuyで購入|その他の購入代行|商品画像|検品画像|画像を選択|参考価格|すべての商品|商品ページ →|詳細を見る →',
  ko: '홈|상품 카테고리|SEO 글|상품 목록|검수 안내|자주 묻는 질문|이미지 검색|언어|언어 선택|통화|가입|검색|운동화, 후드티 또는 7866623967|LitBuy로 구매|다른 구매 대행사|상품 사진|검수 사진|이미지 선택|참고 가격|모든 상품|상품 페이지 →|상세 보기 →',
  id: 'Beranda|Kategori produk|Artikel SEO|Temuan produk|Panduan QC|Pertanyaan umum|Pencarian gambar|Bahasa|Pilih bahasa|Mata uang|Daftar|Cari|Sepatu, hoodie, atau 7866623967|Beli melalui LitBuy|Agen belanja lainnya|Foto produk|Foto QC|Pilih gambar|Harga acuan|Semua produk|Halaman produk →|Lihat detail →',
  th: 'หน้าแรก|หมวดหมู่สินค้า|บทความ SEO|รายการสินค้า|คู่มือตรวจสอบสินค้า|คำถามที่พบบ่อย|ค้นหาด้วยรูปภาพ|ภาษา|เลือกภาษา|สกุลเงิน|สมัครสมาชิก|ค้นหา|รองเท้า เสื้อฮู้ด หรือ 7866623967|ซื้อผ่าน LitBuy|ตัวแทนซื้อสินค้าอื่น|รูปสินค้า|รูปตรวจสอบสินค้า|เลือกรูปภาพ|ราคาอ้างอิง|สินค้าทั้งหมด|หน้าสินค้า →|ดูรายละเอียด →',
  'zh-Hans': '首页|商品分类|SEO 文章|商品目录|验货指南|常见问题|图片搜索|语言|选择语言|币种|注册|搜索|试搜运动鞋、连帽衫或 7866623967|通过 LitBuy 购买|其他代购平台|商品图片|验货照片|选择图片|参考价格|全部商品|商品页面 →|查看详情 →',
};

export const storefrontCopy = Object.fromEntries(Object.entries(translations).map(([locale, row]) =>
  [locale, Object.fromEntries(row.split('|').map((value, index) => [labels[index], value]))],
));

const catalogueLabels = [
  'Find a product record.', 'Search the catalogue', 'Start with the product type you know.',
  'All product records, ready to browse.', 'Open record →', 'Search products',
  'Shoes', 'T-Shirts', 'Hoodies', 'Hoodies & Sweaters', 'Jackets', 'Pants', 'Pants & Shorts',
  'Headwear', 'Short Sets', 'Jerseys', 'Accessories', 'Electronics', 'Other Finds',
];

const extendedCatalogueCopy = {
  sv: 'Hitta en produktpost.|Sök i katalogen|Börja med en produktkategori.|Alla produkter att bläddra bland.|Öppna produkt →|Sök produkter|Skor|T-shirts|Huvtröjor|Huvtröjor och tröjor|Jackor|Byxor|Byxor och shorts|Huvudbonader|Shortsset|Matchtröjor|Tillbehör|Elektronik|Övriga fynd',
  da: 'Find en produktpost.|Søg i kataloget|Start med en produktkategori.|Se alle produktposter.|Åbn produkt →|Søg efter produkter|Sko|T-shirts|Hættetrøjer|Hættetrøjer og trøjer|Jakker|Bukser|Bukser og shorts|Hovedbeklædning|Shortssæt|Sportstrøjer|Tilbehør|Elektronik|Andre fund',
  nb: 'Finn en produktoppføring.|Søk i katalogen|Start med en produktkategori.|Bla gjennom alle produkter.|Åpne produkt →|Søk etter produkter|Sko|T-skjorter|Hettegensere|Hettegensere og gensere|Jakker|Bukser|Bukser og shorts|Hodeplagg|Shortssett|Drakter|Tilbehør|Elektronikk|Andre funn',
  fi: 'Etsi tuote.|Hae luettelosta|Aloita tuoteryhmästä.|Selaa kaikkia tuotteita.|Avaa tuote →|Hae tuotteita|Kengät|T-paidat|Hupparit|Hupparit ja neuleet|Takit|Housut|Housut ja shortsit|Päähineet|Shortsiasut|Pelipaidat|Asusteet|Elektroniikka|Muut löydöt',
  cs: 'Najděte produkt.|Hledat v katalogu|Začněte kategorií produktů.|Prohlédněte si všechny produkty.|Otevřít produkt →|Hledat produkty|Obuv|Trička|Mikiny s kapucí|Mikiny a svetry|Bundy|Kalhoty|Kalhoty a šortky|Pokrývky hlavy|Soupravy s šortkami|Dresy|Doplňky|Elektronika|Další nálezy',
  ro: 'Găsește un produs.|Caută în catalog|Începe cu o categorie de produse.|Răsfoiește toate produsele.|Deschide produsul →|Caută produse|Încălțăminte|Tricouri|Hanorace|Hanorace și pulovere|Jachete|Pantaloni|Pantaloni și șorturi|Accesorii pentru cap|Seturi cu șort|Tricouri sportive|Accesorii|Electronice|Alte descoperiri',
  tr: 'Bir ürün bulun.|Katalogda ara|Bir ürün kategorisiyle başlayın.|Tüm ürünlere göz atın.|Ürünü aç →|Ürün ara|Ayakkabılar|Tişörtler|Kapüşonlular|Kapüşonlular ve kazaklar|Ceketler|Pantolonlar|Pantolonlar ve şortlar|Şapkalar|Şortlu takımlar|Formalar|Aksesuarlar|Elektronik|Diğer ürünler',
  ar: 'اعثر على منتج.|ابحث في الكتالوج|ابدأ بفئة من المنتجات.|تصفّح كل المنتجات.|افتح المنتج ←|ابحث عن المنتجات|الأحذية|القمصان|السترات بغطاء رأس|السترات والكنزات|الجاكيتات|السراويل|السراويل الطويلة والقصيرة|أغطية الرأس|أطقم الشورت|القمصان الرياضية|الإكسسوارات|الإلكترونيات|منتجات أخرى',
  ja: '商品を探す。|カタログを検索|商品カテゴリから探す。|すべての商品を見る。|商品を開く →|商品検索|靴|Tシャツ|パーカー|パーカー・セーター|ジャケット|パンツ|パンツ・ショートパンツ|帽子|ショートパンツセット|ユニフォーム|アクセサリー|電子機器|その他の商品',
  ko: '상품을 찾아보세요.|카탈로그 검색|상품 카테고리에서 시작하세요.|모든 상품을 둘러보세요.|상품 열기 →|상품 검색|신발|티셔츠|후드티|후드티와 스웨터|재킷|바지|바지와 반바지|모자|반바지 세트|유니폼|액세서리|전자제품|기타 상품',
  id: 'Temukan produk.|Cari dalam katalog|Mulai dari kategori produk.|Jelajahi semua produk.|Buka produk →|Cari produk|Sepatu|Kaus|Hoodie|Hoodie dan sweter|Jaket|Celana|Celana dan celana pendek|Penutup kepala|Setelan celana pendek|Jersi|Aksesori|Elektronik|Temuan lainnya',
  th: 'ค้นหาสินค้า|ค้นหาในแค็ตตาล็อก|เริ่มจากหมวดหมู่สินค้า|เรียกดูสินค้าทั้งหมด|เปิดหน้าสินค้า →|ค้นหาสินค้า|รองเท้า|เสื้อยืด|เสื้อฮู้ด|เสื้อฮู้ดและเสื้อไหมพรม|แจ็กเก็ต|กางเกง|กางเกงขายาวและขาสั้น|หมวก|ชุดกางเกงขาสั้น|เสื้อกีฬา|เครื่องประดับ|อุปกรณ์อิเล็กทรอนิกส์|สินค้าอื่น ๆ',
  'zh-Hans': '查找商品。|搜索商品目录|从你熟悉的商品分类开始。|浏览全部商品。|打开商品 →|搜索商品|鞋类|T 恤|连帽衫|连帽衫和毛衣|夹克|长裤|长裤和短裤|帽子|短裤套装|球衣|配饰|电子产品|其他好物',
};

for (const [locale, row] of Object.entries(extendedCatalogueCopy)) {
  row.split('|').forEach((value, index) => {
    storefrontCopy[locale][catalogueLabels[index]] = value;
  });
  storefrontCopy[locale]['All Products'] = storefrontCopy[locale]['All products'];
}

const shoppingLabels = ['Shopping guide', 'Product ID', 'Style', 'Size', 'Detail photos', 'Copy product link', 'Product link copied.'];
const shoppingCopy = {
  de: 'Einkaufsanleitung|Produkt-ID|Variante|Größe|Detailfotos|Produktlink kopieren|Produktlink kopiert.',
  fr: 'Guide d’achat|ID du produit|Modèle|Taille|Photos de détail|Copier le lien du produit|Lien du produit copié.',
  es: 'Guía de compra|ID del producto|Estilo|Talla|Fotos de detalle|Copiar enlace del producto|Enlace del producto copiado.',
  it: 'Guida agli acquisti|ID prodotto|Modello|Taglia|Foto di dettaglio|Copia link prodotto|Link del prodotto copiato.',
  pt: 'Guia de compras|ID do produto|Estilo|Tamanho|Fotos de detalhe|Copiar link do produto|Link do produto copiado.',
  nl: 'Koopgids|Product-ID|Uitvoering|Maat|Detailfoto’s|Productlink kopiëren|Productlink gekopieerd.',
  pl: 'Poradnik zakupowy|ID produktu|Wariant|Rozmiar|Zdjęcia szczegółów|Kopiuj link produktu|Skopiowano link produktu.',
  ru: 'Руководство по покупкам|ID товара|Вариант|Размер|Фото деталей|Копировать ссылку на товар|Ссылка на товар скопирована.',
  sv: 'Köpguide|Produkt-ID|Modell|Storlek|Detaljbilder|Kopiera produktlänk|Produktlänken har kopierats.',
  da: 'Indkøbsguide|Produkt-id|Variant|Størrelse|Detaljebilleder|Kopiér produktlink|Produktlink kopieret.',
  nb: 'Kjøpsguide|Produkt-ID|Variant|Størrelse|Detaljbilder|Kopier produktlenke|Produktlenken er kopiert.',
  fi: 'Osto-opas|Tuotetunnus|Malli|Koko|Yksityiskohtakuvat|Kopioi tuotteen linkki|Tuotelinkki kopioitu.',
  cs: 'Průvodce nákupem|ID produktu|Varianta|Velikost|Detailní fotografie|Kopírovat odkaz na produkt|Odkaz na produkt byl zkopírován.',
  ro: 'Ghid de cumpărături|ID produs|Model|Mărime|Fotografii de detaliu|Copiază linkul produsului|Linkul produsului a fost copiat.',
  tr: 'Alışveriş rehberi|Ürün kimliği|Model|Beden|Detay fotoğrafları|Ürün bağlantısını kopyala|Ürün bağlantısı kopyalandı.',
  ar: 'دليل التسوق|معرّف المنتج|الطراز|المقاس|صور التفاصيل|انسخ رابط المنتج|تم نسخ رابط المنتج.',
  ja: '購入ガイド|商品ID|種類|サイズ|詳細写真|商品リンクをコピー|商品リンクをコピーしました。',
  ko: '쇼핑 가이드|상품 ID|스타일|사이즈|상세 사진|상품 링크 복사|상품 링크를 복사했습니다.',
  id: 'Panduan belanja|ID produk|Gaya|Ukuran|Foto detail|Salin tautan produk|Tautan produk disalin.',
  th: 'คู่มือการซื้อสินค้า|รหัสสินค้า|แบบ|ขนาด|ภาพรายละเอียด|คัดลอกลิงก์สินค้า|คัดลอกลิงก์สินค้าแล้ว',
  'zh-Hans': '购物指南|商品编号|款式|尺码|细节照片|复制商品链接|商品链接已复制。',
};

for (const [locale, row] of Object.entries(shoppingCopy)) {
  row.split('|').forEach((value, index) => {
    storefrontCopy[locale][shoppingLabels[index]] = value;
  });
}
