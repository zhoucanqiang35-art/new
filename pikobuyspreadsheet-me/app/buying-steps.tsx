import { ArrowDownRight } from 'lucide-react';
import { labels, prefix, type Language } from './catalog-language';

const guideLabels: Record<Language, string> = {
  en: 'Shopping Guide', de: 'Einkaufsanleitung', fr: 'Guide d’achat', es: 'Guía de compra',
  it: 'Guida all’acquisto', pt: 'Guia de compras', nl: 'Koopgids', pl: 'Poradnik zakupowy',
  zh: '购物指南', ja: '購入ガイド', ko: '구매 가이드', ar: 'دليل الشراء', ru: 'Руководство по покупкам',
  tr: 'Alışveriş kılavuzu', sv: 'Köpguide', da: 'Købsguide', no: 'Kjøpsguide', fi: 'Osto-opas',
  cs: 'Nákupní průvodce', ro: 'Ghid de cumpărături', hu: 'Vásárlási útmutató', el: 'Οδηγός αγορών',
};
export const shoppingGuideLabel = (lang: Language) => guideLabels[lang];

const headings: Record<Language, string> = {
  en: 'Find a product on this site|Open the listing on Pikobuy|Choose the variant and pay for the item|Review the warehouse inspection|Estimate the international shipping cost|Choose a route and pay for the parcel|Track delivery',
  de: 'Artikel im Katalog finden|Angebot prüfen und Pikobuy öffnen|Variante auswählen und Artikel bezahlen|Lagerprüfung ansehen|Versandkosten schätzen|Versandroute auswählen und Paket bezahlen|Lieferung verfolgen',
  fr: 'Trouver un article dans le catalogue|Vérifier l’annonce et ouvrir Pikobuy|Choisir la variante et payer l’article|Examiner le contrôle en entrepôt|Estimer la livraison internationale|Choisir un trajet et payer le colis|Suivre la livraison',
  es: 'Busca un artículo en el catálogo|Revisa el anuncio y abre Pikobuy|Elige la variante y paga el artículo|Revisa la inspección del almacén|Estima el envío internacional|Elige la ruta y paga el envío|Sigue la entrega',
  it: 'Trova un articolo nel catalogo|Verifica l’inserzione e apri Pikobuy|Scegli la variante e paga l’articolo|Controlla l’ispezione in magazzino|Stima la spedizione internazionale|Scegli la rotta e paga la spedizione|Segui la consegna',
  pt: 'Encontre um artigo no catálogo|Verifique o anúncio e abra a Pikobuy|Escolha a variante e pague o artigo|Confira a inspeção no armazém|Estime o envio internacional|Escolha a rota e pague o envio|Acompanhe a entrega',
  nl: 'Zoek een artikel in de catalogus|Controleer de aanbieding en open Pikobuy|Kies een variant en betaal het artikel|Bekijk de magazijncontrole|Schat de internationale verzendkosten|Kies de route en betaal de verzending|Volg de levering',
  pl: 'Znajdź produkt w katalogu|Sprawdź ofertę i otwórz Pikobuy|Wybierz wariant i zapłać za produkt|Sprawdź kontrolę magazynową|Oszacuj wysyłkę międzynarodową|Wybierz trasę i opłać wysyłkę|Śledź dostawę',
  zh: '在子站搜索商品|打开 Pikobuy 购买页|选择规格并支付商品款|查看仓库验货图|试算国际运费|选运输线路并支付运费|查询包裹物流',
  ja: 'カタログで商品を探す|商品を確認してPikobuyを開く|オプションを選択して商品代を支払う|倉庫の検品写真を確認する|国際送料を見積もる|配送ルートを選び送料を支払う|配送状況を追跡する',
  ko: '카탈로그에서 상품 찾기|상품을 확인하고 Pikobuy 열기|옵션 선택 후 상품 결제하기|창고 검수 사진 확인하기|국제 배송비 계산하기|배송 경로를 선택하고 배송비 결제하기|배송 추적하기',
  ar: 'ابحث عن منتج في الكتالوج|راجع العرض وافتح Pikobuy|اختر المواصفات وادفع ثمن المنتج|راجع صور فحص المستودع|احسب تكلفة الشحن الدولي|اختر مسار الشحن وادفع تكلفته|تتبّع الطرد',
  ru: 'Найдите товар в каталоге|Проверьте объявление и откройте Pikobuy|Выберите вариант и оплатите товар|Проверьте складские фотографии|Рассчитайте международную доставку|Выберите маршрут и оплатите отправку|Отслеживайте посылку',
  tr: 'Katalogda ürün bul|İlanı incele ve Pikobuy’u aç|Seçenekleri belirle ve ürünün ücretini öde|Depo kontrol fotoğraflarını incele|Uluslararası kargo ücretini hesapla|Rotayı seç ve kargo ücretini öde|Paketi takip et',
  sv: 'Hitta en vara i katalogen|Kontrollera annonsen och öppna Pikobuy|Välj variant och betala varan|Granska lagerkontrollen|Beräkna internationell frakt|Välj fraktväg och betala frakten|Spåra leveransen',
  da: 'Find en vare i kataloget|Tjek annoncen, og åbn Pikobuy|Vælg variant, og betal varen|Se lagerkontrollen|Beregn international fragt|Vælg ruten, og betal fragten|Følg leveringen',
  no: 'Finn en vare i katalogen|Sjekk annonsen og åpne Pikobuy|Velg variant og betal varen|Sjekk lagerkontrollen|Beregn internasjonal frakt|Velg rute og betal frakten|Spor leveringen',
  fi: 'Etsi tuote luettelosta|Tarkista ilmoitus ja avaa Pikobuy|Valitse vaihtoehto ja maksa tuote|Tarkista varaston kuvat|Arvioi kansainvälinen toimitus|Valitse reitti ja maksa toimitus|Seuraa toimitusta',
  cs: 'Najděte zboží v katalogu|Zkontrolujte nabídku a otevřete Pikobuy|Vyberte variantu a zaplaťte zboží|Prohlédněte skladovou kontrolu|Odhadněte cenu mezinárodní dopravy|Vyberte trasu a zaplaťte dopravu|Sledujte doručení',
  ro: 'Găsește un articol în catalog|Verifică oferta și deschide Pikobuy|Alege varianta și plătește articolul|Verifică inspecția din depozit|Estimează transportul internațional|Alege ruta și plătește transportul|Urmărește coletul',
  hu: 'Keress terméket a katalógusban|Ellenőrizd az ajánlatot és nyisd meg a Pikobuyt|Válassz változatot és fizess a termékért|Nézd át a raktári ellenőrzést|Becsüld meg a nemzetközi szállítást|Válassz útvonalat és fizess a szállításért|Kövesd a csomagot',
  el: 'Βρες προϊόν στον κατάλογο|Έλεγξε την καταχώριση και άνοιξε το Pikobuy|Διάλεξε παραλλαγή και πλήρωσε το προϊόν|Έλεγξε την επιθεώρηση αποθήκης|Υπολόγισε τα διεθνή μεταφορικά|Διάλεξε διαδρομή και πλήρωσε τα μεταφορικά|Παρακολούθησε το δέμα',
};

const instructions: Partial<Record<Language, string[]>> = {
  en: [
    'Enter a product name, Weidian link or product ID. Open the matching result. Use Image Search if you have a photo.',
    'Compare the listing photos, price and any available styles or sizes. Select Buy on Pikobuy to open the same Weidian item.',
    'On Pikobuy, verify the variant, size and quantity. Review the order total before making the item payment.',
    'Open the warehouse QC photos and check the color, quantity, labels and visible condition before submitting the parcel.',
    'Enter your destination, goods type, packed weight and dimensions in the shipping calculator. Use the estimate to compare routes.',
    'Select the warehouse items to ship, check your delivery details, then choose a route and review the international charge before paying.',
    'After dispatch, open your parcel record in Pikobuy. Use its tracking number to follow carrier updates until delivery.',
  ],
  zh: [
    '输入关键词、微店链接或商品编号，打开匹配的商品。手里只有照片时，可以点图片搜索。',
    '确认商品图、价格及可选款式和尺码。点击「在 Pikobuy 上购买」，打开同一件微店商品。',
    '在 Pikobuy 确认款式、尺码和数量，再核对订单金额并支付商品款。',
    '商品入库后打开验货图，先核对颜色、标签、数量和可见瑕疵，再提交包裹。',
    '在运费估算页填写目的地、商品类型、打包后的重量和尺寸，再比较线路。',
    '选择要发货的仓库商品，核对收件信息和运输线路，再确认并支付国际运费。',
    '包裹发出后，在 Pikobuy 包裹记录中查看运单号码，跟进承运商的物流更新。',
  ],
};

const figures = [
  {file:'site-search.jpg', width:800, height:329, pins:[[26, 58], [83, 58]]},
  {file:'site-product.jpg', width:573, height:326, pins:[[53, 71]]},
  {file:'official-step-3.jpg', width:1319, height:630, pins:[[49, 20], [26, 69]]},
  {file:'official-step-4.jpg', width:1319, height:630, pins:[[47, 85]]},
  {file:'official-estimator.jpg', width:1110, height:400, pins:[[92, 24], [16, 70]]},
  {file:'official-step-5.jpg', width:1358, height:630, pins:[[44, 45], [44, 78]]},
  {file:'official-step-6.jpg', width:1319, height:630, pins:[[63, 46], [87, 80]]},
];

const sourceGuide = 'https://www.pikobuy.com/guide';

export default function BuyingSteps({ lang, home = false }: {lang: Language; home?: boolean}) {
  const titles = headings[lang].split('|');
  const copy = instructions[lang] || instructions.en;
  const t = labels(lang);
  const base = prefix(lang);
  const actions = [
    {href:base + '/search', label:t.catalog},
    {href:base + '/product/7403416956', label:t.details},
    null, null,
    {href:'https://www.pikobuy.com/shipping-cost', label:titles[4]},
  ];
  const stepCards = figures.map((figure, index) => ({
    ...figure, title: titles[index], copy: copy[index], action: actions[index], official: index >= 2,
    dimensions: {width: figure.width, height: figure.height},
  }));
  const imageSearchCard = {
    file: 'site-image-search.jpg', pins: [[50, 67]], title: t.image, official: false,
    action: {href: base + '/image-search', label: t.image},
    copy: undefined, dimensions: {width: 490, height: 295},
  };
  const cards = home ? [stepCards[0], imageSearchCard, ...stepCards.slice(1)] : stepCards;
  const Heading = home ? "h2" : "h1";
  return <section id="shopping-steps" className={home ? "buying-steps visual-shopping-guide home-shopping-guide" : "buying-steps visual-shopping-guide"} lang={lang} dir={lang === "ar" ? "rtl" : undefined} aria-labelledby="shopping-steps-title">
    <div className="buying-steps-heading">
      <Heading id="shopping-steps-title">{shoppingGuideLabel(lang)}</Heading>
      {home
        ? <a href={base + '/how-pikobuy-works'}>{shoppingGuideLabel(lang)} ↗</a>
        : <a href={sourceGuide} target="_blank" rel="noopener noreferrer">Pikobuy ↗</a>}
    </div>
    <ol>
      {cards.map((figure, index) => {
        const {action, title} = figure;
        const path = '/guide/' + figure.file;
        return <li className="buying-step" key={figure.file}>
          <div className="buying-step-copy">
            <h3>{title}</h3>
            {figure.copy && <p lang={instructions[lang] ? undefined : "en"} dir={instructions[lang] ? undefined : "ltr"}>{figure.copy}</p>}
            {action && <a className="piko-button" href={action.href}>{action.label}</a>}
          </div>
          <figure>
            <a className="buying-step-image" href={path} target="_blank" rel="noopener noreferrer">
              <img src={path} {...figure.dimensions} loading={!home && index < 2 ? 'eager' : 'lazy'} alt={title}/>
              {figure.pins.map(([x,y]) => <span className="buying-step-arrow" key={x} aria-hidden="true" style={{left:x+'%',top:y+'%'}}>
                <ArrowDownRight size={20} strokeWidth={3}/>
              </span>)}
            </a>
            <figcaption>{figure.official ? 'pikobuy.com' : 'pikobuyspreadsheet.me'}</figcaption>
          </figure>
        </li>;
      })}
    </ol>
  </section>;
}
