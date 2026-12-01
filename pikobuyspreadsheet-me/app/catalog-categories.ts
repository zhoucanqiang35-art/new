import type { Language } from './catalog-language';

export const catalogCategoryKeys = [
  '', 'shoes', 'sneakers', 't-shirts', 'hoodies-sweaters', 'sweaters', 'jackets',
  'pants-shorts', 'shorts', 'bags', 'accessories', 'jewelry', 'watches',
  'headwear', 'jersey', 'ShortSets', 'electronics', 'other-stuff',
] as const;

const translations: Record<Language, string> = {
  en: 'All|Shoes|Sneakers|Shirts|Hoodies & Sweaters|Sweaters|Jackets|Pants & Shorts|Shorts|Bags|Accessories|Jewelry|Watches|Headwear|Jerseys|Short Sets|Electronics|Other',
  de: 'Alle|Schuhe|Sneaker|Shirts|Hoodies & Pullover|Pullover|Jacken|Hosen & Shorts|Shorts|Taschen|Accessoires|Schmuck|Uhren|Kopfbedeckungen|Trikots|Shorts-Sets|Elektronik|Sonstiges',
  fr: 'Tout|Chaussures|Baskets|T-shirts|Sweats et pulls|Pulls|Vestes|Pantalons et shorts|Shorts|Sacs|Accessoires|Bijoux|Montres|Couvre-chefs|Maillots|Ensembles shorts|Électronique|Autres',
  es: 'Todo|Zapatos|Zapatillas|Camisetas|Sudaderas y jerséis|Jerséis|Chaquetas|Pantalones y shorts|Shorts|Bolsos|Accesorios|Joyería|Relojes|Gorras y sombreros|Camisetas deportivas|Conjuntos cortos|Electrónica|Otros',
  it: 'Tutti|Scarpe|Sneaker|Magliette|Felpe e maglioni|Maglioni|Giacche|Pantaloni e shorts|Shorts|Borse|Accessori|Gioielli|Orologi|Cappelli|Maglie sportive|Completi corti|Elettronica|Altro',
  pt: 'Todos|Sapatos|Ténis|Camisolas|Sweatshirts e camisolas|Camisolas de malha|Casacos|Calças e calções|Calções|Malas|Acessórios|Joias|Relógios|Chapéus|Camisolas desportivas|Conjuntos de calções|Eletrónica|Outros',
  nl: 'Alles|Schoenen|Sneakers|Shirts|Hoodies en truien|Truien|Jassen|Broeken en shorts|Shorts|Tassen|Accessoires|Sieraden|Horloges|Hoofddeksels|Sportshirts|Shortsets|Elektronica|Overig',
  pl: 'Wszystko|Buty|Sneakersy|Koszulki|Bluzy i swetry|Swetry|Kurtki|Spodnie i szorty|Szorty|Torby|Akcesoria|Biżuteria|Zegarki|Nakrycia głowy|Koszulki sportowe|Zestawy z szortami|Elektronika|Inne',
  zh: '全部|鞋履|运动鞋|T 恤|卫衣与毛衣|毛衣|外套|裤子与短裤|短裤|包袋|配饰|首饰|手表|帽饰|球衣|短裤套装|电子产品|其他',
  ja: 'すべて|シューズ|スニーカー|Tシャツ|パーカーとセーター|セーター|ジャケット|パンツとショーツ|ショーツ|バッグ|アクセサリー|ジュエリー|腕時計|帽子|ユニフォーム|ショートセット|電子機器|その他',
  ko: '전체|신발|운동화|티셔츠|후드티와 스웨터|스웨터|재킷|바지와 반바지|반바지|가방|액세서리|주얼리|시계|모자|유니폼|반바지 세트|전자제품|기타',
  ar: 'الكل|أحذية|أحذية رياضية|قمصان|هودي وكنزات|كنزات|معاطف|سراويل طويلة وقصيرة|شورتات|حقائب|إكسسوارات|مجوهرات|ساعات|قبعات|قمصان رياضية|أطقم شورت|إلكترونيات|أخرى',
  ru: 'Все|Обувь|Кроссовки|Футболки|Худи и свитеры|Свитеры|Куртки|Брюки и шорты|Шорты|Сумки|Аксессуары|Украшения|Часы|Головные уборы|Игровые майки|Комплекты с шортами|Электроника|Другое',
  tr: 'Tümü|Ayakkabı|Spor ayakkabı|Tişört|Kapüşonlular ve kazaklar|Kazak|Ceket|Pantolon ve şort|Şort|Çanta|Aksesuar|Takı|Saat|Şapka|Forma|Şortlu takımlar|Elektronik|Diğer',
  sv: 'Alla|Skor|Sneakers|T-shirts|Huvtröjor och tröjor|Tröjor|Jackor|Byxor och shorts|Shorts|Väskor|Accessoarer|Smycken|Klockor|Huvudbonader|Matchtröjor|Shortsset|Elektronik|Övrigt',
  da: 'Alle|Sko|Sneakers|T-shirts|Hættetrøjer og sweatre|Sweatre|Jakker|Bukser og shorts|Shorts|Tasker|Tilbehør|Smykker|Ure|Hovedbeklædning|Sportstrøjer|Shortssæt|Elektronik|Andet',
  no: 'Alle|Sko|Joggesko|T-skjorter|Hettegensere og gensere|Gensere|Jakker|Bukser og shorts|Shorts|Vesker|Tilbehør|Smykker|Klokker|Hodeplagg|Drakter|Shortssett|Elektronikk|Annet',
  fi: 'Kaikki|Kengät|Lenkkarit|T-paidat|Hupparit ja neuleet|Neuleet|Takit|Housut ja shortsit|Shortsit|Laukut|Asusteet|Korut|Kellot|Päähineet|Pelipaidat|Shortsisetit|Elektroniikka|Muut',
  cs: 'Vše|Obuv|Tenisky|Trička|Mikiny a svetry|Svetry|Bundy|Kalhoty a šortky|Šortky|Tašky|Doplňky|Šperky|Hodinky|Pokrývky hlavy|Dresy|Soupravy se šortkami|Elektronika|Ostatní',
  ro: 'Toate|Încălțăminte|Adidași|Tricouri|Hanorace și pulovere|Pulovere|Jachete|Pantaloni și șorturi|Șorturi|Genți|Accesorii|Bijuterii|Ceasuri|Șepci și pălării|Echipamente sportive|Seturi cu șort|Electronice|Altele',
  hu: 'Összes|Cipők|Sportcipők|Pólók|Kapucnis felsők és pulóverek|Pulóverek|Dzsekik|Nadrágok és rövidnadrágok|Rövidnadrágok|Táskák|Kiegészítők|Ékszerek|Órák|Fejfedők|Mezek|Rövidnadrágos szettek|Elektronika|Egyéb',
  el: 'Όλα|Παπούτσια|Αθλητικά παπούτσια|Μπλουζάκια|Φούτερ και πουλόβερ|Πουλόβερ|Μπουφάν|Παντελόνια και σορτς|Σορτς|Τσάντες|Αξεσουάρ|Κοσμήματα|Ρολόγια|Καπέλα|Αθλητικές φανέλες|Σετ με σορτς|Ηλεκτρονικά|Άλλα',
};

export function catalogCategories(lang: Language) {
  const names = translations[lang].split('|');
  return catalogCategoryKeys.map((id, index) => ({id, name: names[index]}));
}
