export const spreadsheetNames = {
  "en": "Spreadsheet",
  "de": "Produkttabelle",
  "fr": "Tableur",
  "es": "Hoja de cálculo",
  "it": "Foglio prodotti",
  "pt": "Folha de cálculo",
  "nl": "Spreadsheet",
  "pl": "Arkusz produktów",
  "zh": "电子表格",
  "ja": "商品スプレッドシート",
  "ko": "스프레드시트",
  "ar": "جدول المنتجات",
  "ru": "Таблица товаров",
  "tr": "Ürün tablosu",
  "sv": "Kalkylblad",
  "da": "Regneark",
  "no": "Regneark",
  "fi": "Tuotetaulukko",
  "cs": "Tabulka produktů",
  "ro": "Foaie de calcul",
  "hu": "Terméktáblázat",
  "el": "Φύλλο προϊόντων"
};

const keys = ["", "shoes", "t-shirts", "hoodies-sweaters", "jackets", "pants-shorts", "bags", "accessories", "watches", "headwear", "jersey", "ShortSets", "electronics", "other-stuff", "underwear"];
const names = {
  "en": "All|Shoes|T-Shirts|Hoodies & Sweaters|Jackets|Pants & Shorts|Bags|Accessories|Watches|Headwear|Jersey|Sets|Electronics|Other|Underwear",
  "de": "Alle|Schuhe|Shirts|Hoodies & Pullover|Jacken|Hosen & Shorts|Taschen|Accessoires|Uhren|Kopfbedeckungen|Trikots|Shorts-Sets|Elektronik|Sonstiges|Unterwäsche",
  "fr": "Tout|Chaussures|T-shirts|Sweats et pulls|Vestes|Pantalons et shorts|Sacs|Accessoires|Montres|Couvre-chefs|Maillots|Ensembles shorts|Électronique|Autres|Sous-vêtements",
  "es": "Todo|Zapatos|Camisetas|Sudaderas y jerséis|Chaquetas|Pantalones y shorts|Bolsos|Accesorios|Relojes|Gorras y sombreros|Camisetas deportivas|Conjuntos cortos|Electrónica|Otros|Ropa interior",
  "it": "Tutti|Scarpe|Magliette|Felpe e maglioni|Giacche|Pantaloni e shorts|Borse|Accessori|Orologi|Cappelli|Maglie sportive|Completi corti|Elettronica|Altro|Intimo",
  "pt": "Todos|Sapatos|Camisolas|Sweatshirts e camisolas|Casacos|Calças e calções|Malas|Acessórios|Relógios|Chapéus|Camisolas desportivas|Conjuntos de calções|Eletrónica|Outros|Roupa interior",
  "nl": "Alles|Schoenen|Shirts|Hoodies en truien|Jassen|Broeken en shorts|Tassen|Accessoires|Horloges|Hoofddeksels|Sportshirts|Shortsets|Elektronica|Overig|Ondergoed",
  "pl": "Wszystko|Buty|Koszulki|Bluzy i swetry|Kurtki|Spodnie i szorty|Torby|Akcesoria|Zegarki|Nakrycia głowy|Koszulki sportowe|Zestawy z szortami|Elektronika|Inne|Bielizna",
  "zh": "全部|鞋履|T 恤|卫衣与毛衣|外套|裤子与短裤|包袋|配饰|手表|帽饰|球衣|短裤套装|电子产品|其他|内衣",
  "ja": "すべて|シューズ|Tシャツ|パーカーとセーター|ジャケット|パンツとショーツ|バッグ|アクセサリー|腕時計|帽子|ユニフォーム|ショートセット|電子機器|その他|下着",
  "ko": "전체|신발|티셔츠|후드티와 스웨터|재킷|바지와 반바지|가방|액세서리|시계|모자|유니폼|반바지 세트|전자제품|기타|속옷",
  "ar": "الكل|أحذية|قمصان|هودي وكنزات|معاطف|سراويل طويلة وقصيرة|حقائب|إكسسوارات|ساعات|قبعات|قمصان رياضية|أطقم شورت|إلكترونيات|أخرى|ملابس داخلية",
  "ru": "Все|Обувь|Футболки|Худи и свитеры|Куртки|Брюки и шорты|Сумки|Аксессуары|Часы|Головные уборы|Игровые майки|Комплекты с шортами|Электроника|Другое|Нижнее бельё",
  "tr": "Tümü|Ayakkabı|Tişört|Kapüşonlular ve kazaklar|Ceket|Pantolon ve şort|Çanta|Aksesuar|Saat|Şapka|Forma|Şortlu takımlar|Elektronik|Diğer|İç giyim",
  "sv": "Alla|Skor|T-shirts|Huvtröjor och tröjor|Jackor|Byxor och shorts|Väskor|Accessoarer|Klockor|Huvudbonader|Matchtröjor|Shortsset|Elektronik|Övrigt|Underkläder",
  "da": "Alle|Sko|T-shirts|Hættetrøjer og sweatre|Jakker|Bukser og shorts|Tasker|Tilbehør|Ure|Hovedbeklædning|Sportstrøjer|Shortssæt|Elektronik|Andet|Undertøj",
  "no": "Alle|Sko|T-skjorter|Hettegensere og gensere|Jakker|Bukser og shorts|Vesker|Tilbehør|Klokker|Hodeplagg|Drakter|Shortssett|Elektronikk|Annet|Undertøy",
  "fi": "Kaikki|Kengät|T-paidat|Hupparit ja neuleet|Takit|Housut ja shortsit|Laukut|Asusteet|Kellot|Päähineet|Pelipaidat|Shortsisetit|Elektroniikka|Muut|Alusvaatteet",
  "cs": "Vše|Obuv|Trička|Mikiny a svetry|Bundy|Kalhoty a šortky|Tašky|Doplňky|Hodinky|Pokrývky hlavy|Dresy|Soupravy se šortkami|Elektronika|Ostatní|Spodní prádlo",
  "ro": "Toate|Încălțăminte|Tricouri|Hanorace și pulovere|Jachete|Pantaloni și șorturi|Genți|Accesorii|Ceasuri|Șepci și pălării|Echipamente sportive|Seturi cu șort|Electronice|Altele|Lenjerie intimă",
  "hu": "Összes|Cipők|Pólók|Kapucnis felsők és pulóverek|Dzsekik|Nadrágok és rövidnadrágok|Táskák|Kiegészítők|Órák|Fejfedők|Mezek|Rövidnadrágos szettek|Elektronika|Egyéb|Fehérnemű",
  "el": "Όλα|Παπούτσια|Μπλουζάκια|Φούτερ και πουλόβερ|Μπουφάν|Παντελόνια και σορτς|Τσάντες|Αξεσουάρ|Ρολόγια|Καπέλα|Αθλητικές φανέλες|Σετ με σορτς|Ηλεκτρονικά|Άλλα|Εσώρουχα"
};

export function catalogCategories(language) {
  return names[language].split('|').map((label, index) => [keys[index], label]);
}
