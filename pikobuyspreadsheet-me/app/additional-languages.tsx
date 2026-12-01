import { labels, prefix, type Language } from './catalog-language';
import HomeSearch from './home-search';
import CategoryCards from './category-cards';
import { Camera, CheckCircle2, Truck } from 'lucide-react';
import BuyingSteps from './buying-steps';
import SeoArticlesView from './seo-articles-view';
import ProductDetailsView from './product-details-view';
import { SiteFooter, SiteHeader } from './site-chrome';
import { EnglishFallbackArticle, isEnglishArticle } from './english-fallback-articles';

export const editorialRoutes = {
  'product-details': 'details', 'how-pikobuy-works': 'works', 'shipping-guide': 'shipping',
  'buyer-checklist': 'checklist', faq: 'faq', 'seo-articles': 'articles', 'qc-guide': 'qc',
} as const;

export const englishEditorial = [
  'how-to-use-pikobuy-spreadsheet','pikobuy-return-policy','pikobuy-product-links','pikobuy-shipping-calculator',
  'pikobuy-payment-methods','pikobuy-forwarding-guide','pikobuy-tracking','pikobuy-customs','pikobuy-packaging',
  'pikobuy-warehouse','pikobuy-order-status','pikobuy-parcel-submission','pikobuy-shipping-times',
  'pikobuy-parcel-consolidation','pikobuy-shipping-insurance','pikobuy-prohibited-items',
];

const summaries: Partial<Record<Language, string>> = {
  zh: '搜索商品、微店链接或编号，比较商品图片、款式和尺码。|选好商品后，在 Pikobuy 提交购买。入库后查看验货图，再选择国际运输。|提交包裹前确认收件国家、包裹重量、尺寸和路线限制。|下单前核对原始链接、库存、尺码、单价和照片。|搜索支持商品关键词和微店编号。验货图取决于仓库是否已提供图片。|查看完整的 Pikobuy 指南和文章。|查看仓库实拍的颜色、标签、缝线和尺码标记。',
  ja: '商品名やWeidianのリンク・IDで検索し、写真、スタイル、サイズを比較できます。|商品を選び、Pikobuyで注文します。倉庫で検品写真を確認し、国際配送を選びます。|発送前に配送先、梱包後の重量と寸法、配送ルートの制限を確認します。|注文前に元の商品ページ、在庫、サイズ、価格、写真を確認しましょう。|商品名やWeidian IDで検索できます。検品写真は倉庫から提供された場合に表示されます。|Pikobuyの詳しいガイドと記事を見る。|倉庫の写真で色、ラベル、縫い目、サイズ表記を確認します。',
  ko: '상품명, Weidian 링크 또는 ID로 검색하고 사진, 스타일, 사이즈를 비교하세요.|상품을 골라 Pikobuy에서 주문하세요. 창고 검수 사진을 확인한 후 국제 배송을 선택하세요.|발송 전에 목적지, 포장 후 무게와 크기, 배송 노선 제한을 확인하세요.|주문 전에 원본 링크, 재고, 치수, 가격과 사진을 확인하세요.|상품명과 Weidian ID를 검색할 수 있습니다. 검수 사진은 창고에서 제공할 때 표시됩니다.|Pikobuy 상세 가이드와 글을 확인하세요.|창고 사진으로 색상, 라벨, 봉제와 사이즈 표기를 확인하세요.',
  ar: 'ابحث باسم المنتج أو رابط Weidian أو رقمه وقارن الصور والطراز والمقاسات.|اختر المنتج واطلبه على Pikobuy. راجع صور الفحص في المستودع ثم اختر الشحن الدولي.|تحقق من بلد الوجهة والوزن والأبعاد بعد التغليف وقيود الشحن قبل إرسال الطرد.|راجع الرابط الأصلي والمخزون والمقاسات والسعر والصور قبل الطلب.|يمكنك البحث باسم المنتج أو رقم Weidian. تظهر صور الفحص حين يوفرها المستودع.|اطلع على الأدلة والمقالات الكاملة حول Pikobuy.|افحص اللون والملصقات والخياطة وعلامات المقاس في صور المستودع.',
  ru: 'Ищите по названию, ссылке Weidian или номеру товара и сравнивайте фотографии, модели и размеры.|Выберите товар и оформите заказ на Pikobuy. Проверьте складские фото и выберите международную доставку.|До отправки проверьте страну назначения, вес и размеры упаковки и ограничения маршрута.|Перед заказом проверьте исходную ссылку, наличие, размеры, цену и фотографии.|Поиск работает по названию или номеру Weidian. Фото проверки видны, когда склад их предоставляет.|Откройте полные руководства и статьи о Pikobuy.|Сверьте цвет, ярлыки, швы и маркировку размера по складским фото.',
  tr: 'Ürün adı, Weidian bağlantısı veya kimliğiyle arayın. Fotoğrafları, modelleri ve bedenleri karşılaştırın.|Ürün seçip Pikobuy üzerinden sipariş verin. Depo kontrol fotoğraflarını inceleyip uluslararası kargoyu seçin.|Göndermeden önce varış ülkesini, paketin ağırlığını ve ölçülerini, güzergâh kısıtlarını kontrol edin.|Sipariş öncesinde özgün bağlantıyı, stoku, ölçüleri, fiyatı ve fotoğrafları kontrol edin.|Ürün adı veya Weidian kimliğiyle arayabilirsiniz. Kontrol fotoğrafları depo sağladığında görünür.|Pikobuy hakkında ayrıntılı kılavuzları ve yazıları okuyun.|Depo fotoğraflarında renk, etiket, dikiş ve beden işaretini kontrol edin.',
  sv: 'Sök med produktnamn, Weidian-länk eller produkt-ID och jämför bilder, modeller och storlekar.|Välj en produkt och beställ på Pikobuy. Granska lagerbilder och välj sedan internationell frakt.|Kontrollera destinationsland, vikt, mått med emballage och fraktbegränsningar före avsändning.|Kontrollera originallänken, lagersaldo, mått, pris och bilder innan du beställer.|Sök efter produktnamn eller Weidian-ID. Kontrollbilder visas när lagret har tillhandahållit dem.|Läs de fullständiga guiderna och artiklarna om Pikobuy.|Kontrollera färg, etiketter, sömmar och storleksmärkning på lagerbilderna.',
  da: 'Søg efter produktnavn, Weidian-link eller produkt-id, og sammenlign billeder, modeller og størrelser.|Vælg et produkt og bestil på Pikobuy. Gennemgå lagerets kontrolbilleder, og vælg international fragt.|Kontrollér destinationsland, pakkens vægt og mål samt rutens begrænsninger inden afsendelse.|Kontrollér det originale link, lagerstatus, mål, pris og billeder inden bestilling.|Du kan søge på produktnavn eller Weidian-id. Kontrolbilleder vises, når lageret leverer dem.|Læs de fulde guider og artikler om Pikobuy.|Tjek farve, mærker, syninger og størrelsesmærkning på lagerbillederne.',
  no: 'Søk med produktnavn, Weidian-lenke eller produkt-ID, og sammenlign bilder, modeller og størrelser.|Velg et produkt og bestill hos Pikobuy. Se lagerets kontrollbilder og velg internasjonal frakt.|Kontroller mottakerland, pakkens vekt og mål samt rutevilkår før sending.|Kontroller original lenke, lagerstatus, mål, pris og bilder før bestilling.|Søk med produktnavn eller Weidian-ID. Kontrollbildene vises når lageret har gjort dem tilgjengelige.|Les de komplette guidene og artiklene om Pikobuy.|Kontroller farge, etiketter, sømmer og størrelsesmerking i lagerbildene.',
  fi: 'Hae tuotteen nimellä, Weidian-linkillä tai tuotetunnuksella ja vertaile kuvia, malleja ja kokoja.|Valitse tuote ja tilaa Pikobuysta. Tarkista varaston kuvat ja valitse kansainvälinen toimitus.|Tarkista kohdemaa, pakatun lähetyksen paino ja mitat sekä reitin rajoitukset ennen lähettämistä.|Tarkista alkuperäinen linkki, saatavuus, mitat, hinta ja kuvat ennen tilausta.|Hae tuotteen nimellä tai Weidian-tunnuksella. Tarkastuskuvat näkyvät, kun varasto on toimittanut ne.|Lue täydet Pikobuy-oppaat ja artikkelit.|Tarkista varaston kuvista väri, etiketit, saumat ja kokomerkinnät.',
  cs: 'Hledejte podle názvu, odkazu na Weidian nebo ID a porovnejte fotky, varianty a velikosti.|Vyberte produkt a objednejte jej přes Pikobuy. Zkontrolujte skladové fotky a vyberte mezinárodní dopravu.|Před odesláním ověřte cílovou zemi, hmotnost a rozměry balíku a omezení trasy.|Před objednáním zkontrolujte původní odkaz, dostupnost, rozměry, cenu a fotky.|Vyhledávat lze podle názvu nebo ID Weidian. Kontrolní fotky se zobrazí, pokud je sklad poskytne.|Přečtěte si úplné průvodce a články o Pikobuy.|Na skladových fotkách ověřte barvu, štítky, švy a označení velikosti.',
  ro: 'Caută după nume, link Weidian sau ID și compară fotografiile, modelele și mărimile.|Alege un produs și comandă pe Pikobuy. Verifică pozele din depozit și alege transportul internațional.|Verifică destinația, greutatea și dimensiunile coletului și restricțiile rutei înainte de expediere.|Verifică linkul original, stocul, măsurătorile, prețul și fotografiile înainte de a comanda.|Poți căuta după nume sau ID Weidian. Fotografiile QC apar când sunt furnizate de depozit.|Citește ghidurile și articolele complete despre Pikobuy.|Verifică culoarea, etichetele, cusăturile și marcajele de mărime în pozele de la depozit.',
  hu: 'Keress név, Weidian-link vagy termékazonosító alapján, és hasonlítsd össze a fotókat, modelleket és méreteket.|Válassz terméket és rendelj a Pikobuyon. Ellenőrizd a raktári fotókat, majd válassz nemzetközi szállítást.|Feladás előtt ellenőrizd a célországot, a csomag súlyát és méretét, valamint az útvonal korlátozásait.|Rendelés előtt ellenőrizd az eredeti linket, készletet, méreteket, árat és fotókat.|Terméknévre és Weidian-azonosítóra kereshetsz. A raktári fotók akkor jelennek meg, ha rendelkezésre állnak.|Olvasd el a Pikobuy teljes útmutatóit és cikkeit.|A raktári fotókon ellenőrizd a színt, címkéket, varrásokat és méretjelöléseket.',
  el: 'Αναζητήστε με όνομα, σύνδεσμο Weidian ή κωδικό και συγκρίνετε φωτογραφίες, σχέδια και μεγέθη.|Επιλέξτε προϊόν και παραγγείλτε στο Pikobuy. Ελέγξτε τις φωτογραφίες αποθήκης και επιλέξτε διεθνή αποστολή.|Ελέγξτε τη χώρα προορισμού, το βάρος και τις διαστάσεις του πακέτου και τους περιορισμούς αποστολής.|Ελέγξτε τον αρχικό σύνδεσμο, το απόθεμα, τις διαστάσεις, την τιμή και τις φωτογραφίες πριν παραγγείλετε.|Μπορείτε να ψάξετε με όνομα ή κωδικό Weidian. Οι φωτογραφίες ελέγχου εμφανίζονται όταν τις παρέχει η αποθήκη.|Διαβάστε τους πλήρεις οδηγούς και άρθρα για το Pikobuy.|Ελέγξτε χρώμα, ετικέτες, ραφές και σήμανση μεγέθους στις φωτογραφίες αποθήκης.',
};

const categoryKeys = ['shoes','t-shirts','hoodies-sweaters','jackets','pants-shorts','bags','accessories','electronics'];
const categoryNames: Partial<Record<Language, string>> = {
  zh:'鞋履|T 恤|卫衣与毛衣|外套|裤子与短裤|包袋|配饰|电子产品',
  ja:'シューズ|Tシャツ|パーカーとセーター|ジャケット|パンツとショーツ|バッグ|アクセサリー|電子機器',
  ko:'신발|티셔츠|후드티와 스웨터|재킷|바지와 반바지|가방|액세서리|전자제품',
  ar:'أحذية|قمصان|سترات وكنزات|معاطف|سراويل|حقائب|إكسسوارات|إلكترونيات',
  ru:'Обувь|Футболки|Худи и свитеры|Куртки|Брюки и шорты|Сумки|Аксессуары|Электроника',
  tr:'Ayakkabı|Tişört|Kapüşonlular ve kazaklar|Ceket|Pantolon ve şort|Çanta|Aksesuar|Elektronik',
  sv:'Skor|T-shirts|Huvtröjor och tröjor|Jackor|Byxor och shorts|Väskor|Accessoarer|Elektronik',
  da:'Sko|T-shirts|Hættetrøjer og sweatre|Jakker|Bukser og shorts|Tasker|Tilbehør|Elektronik',
  no:'Sko|T-skjorter|Hettegensere og gensere|Jakker|Bukser og shorts|Vesker|Tilbehør|Elektronikk',
  fi:'Kengät|T-paidat|Hupparit ja neuleet|Takit|Housut ja shortsit|Laukut|Asusteet|Elektroniikka',
  cs:'Obuv|Trička|Mikiny a svetry|Bundy|Kalhoty a šortky|Tašky|Doplňky|Elektronika',
  ro:'Încălțăminte|Tricouri|Hanorace și pulovere|Jachete|Pantaloni și șorturi|Genți|Accesorii|Electronice',
  hu:'Cipők|Pólók|Kapucnis felsők és pulóverek|Dzsekik|Nadrágok és rövidnadrágok|Táskák|Kiegészítők|Elektronika',
  el:'Παπούτσια|Μπλουζάκια|Φούτερ και πουλόβερ|Μπουφάν|Παντελόνια και σορτς|Τσάντες|Αξεσουάρ|Ηλεκτρονικά',
};

export const isAdditionalLanguage = (lang: Language) => Boolean(summaries[lang]);

export function additionalCategory(lang: Language, slug: string) {
  return categoryNames[lang]?.split('|')[categoryKeys.indexOf(slug)];
}

export function AdditionalHome({ lang, panels }: {lang: Language; panels?: React.ReactNode}) {
  const t = labels(lang);
  const p = prefix(lang);
  const [lead, , , , scope] = summaries[lang]?.split('|') || [];
  return <main className="piko-home" lang={lang} dir={lang === "ar" ? "rtl" : undefined}>
    <SiteHeader lang={lang}/>
    <HomeSearch lang={lang} lead={lead || t.hint}>
      <div className="trust-row">
        <span><CheckCircle2 size={17}/>{t.id}</span>
        <span><Camera size={17}/>{t.qc}</span>
        <span><Truck size={17}/>{t.shipping}</span>
      </div>
    </HomeSearch>
    <section className="section" id="categories">
      <div className="section-heading"><h2>{t.categories}</h2></div>
      <CategoryCards lang={lang}/>
      <div className="piko-locale-links"><a className="piko-button" href={p+'/categories/electronics'}>{additionalCategory(lang,'electronics')}</a></div>
    </section>
    <BuyingSteps lang={lang} home/>
    <section className="source-note"><h2>{t.qc}</h2><p>{scope}</p></section>
    <section className="section"><div className="piko-locale-links">
      <a className="piko-button" href={p+'/product-details'}>{t.details}</a>
      <a className="piko-button" href={p+'/faq'}>{t.faq}</a>
      <a className="piko-button" href={p+'/seo-articles'}>{t.articles}</a>
    </div></section>
    {panels}
    <SiteFooter lang={lang}/>
  </main>;
}

export function AdditionalEditorial({lang, page, embedded}: {lang: Language; page: string; embedded?: boolean}) {
  const index = Object.keys(editorialRoutes).indexOf(page);
  const intro = summaries[lang]?.split('|')[index < 0 ? 5 : index];
  if (isEnglishArticle(page)) return <EnglishFallbackArticle page={page} lang={lang} intro={intro} embedded={embedded}/>;
  if (page === 'seo-articles') return <SeoArticlesView lang={lang} intro={intro} embedded={embedded}/>;
  if (page === 'product-details') return <ProductDetailsView lang={lang} intro={intro}/>;
  return null;
}
