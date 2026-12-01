import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { labels, prefix, type Language } from "./catalog-language";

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

const instructions: Record<Language, string> = {
  en: "Search by name, Weidian link or item ID. Select a result to open it.|Upload or drop a product photo and open the closest match.|Compare the photos, price and available variants. Select Buy on Pikobuy.|Confirm the color, size and quantity on Pikobuy before paying for the item.|Review the warehouse photos for the correct item, labels and visible defects.|Enter the destination, parcel weight and dimensions to compare estimates.|Select your warehouse items, confirm the address, choose a route and pay for shipping.|Open the parcel record after dispatch and track it with the carrier.",
  de: "Suche nach Name, Weidian-Link oder Artikel-ID und öffne einen Treffer.|Lade ein Produktfoto hoch und öffne den passendsten Treffer.|Vergleiche Bilder, Preis und Varianten. Wähle Bei Pikobuy kaufen.|Prüfe Farbe, Größe und Menge bei Pikobuy vor der Zahlung.|Prüfe Artikel, Etiketten und sichtbare Mängel auf den Lagerfotos.|Gib Ziel, Paketgewicht und Maße ein und vergleiche die Schätzungen.|Wähle die Lagerartikel aus, prüfe die Adresse und bezahle die gewählte Versandroute.|Öffne nach Versand den Paketeintrag und verfolge die Sendung beim Zusteller.",
  fr: "Recherchez un nom, un lien Weidian ou un identifiant et ouvrez un résultat.|Importez une photo du produit et ouvrez le résultat le plus proche.|Comparez les photos, le prix et les variantes, puis cliquez sur Acheter sur Pikobuy.|Confirmez la couleur, la taille et la quantité sur Pikobuy avant de payer.|Vérifiez l’article, ses étiquettes et les défauts visibles sur les photos de l’entrepôt.|Saisissez la destination, le poids et les dimensions du colis pour comparer les estimations.|Sélectionnez les articles en entrepôt, vérifiez l’adresse, choisissez une ligne et payez l’expédition.|Après l’envoi, ouvrez le suivi du colis et consultez les mises à jour du transporteur.",
  es: "Busca por nombre, enlace de Weidian o ID y abre un resultado.|Sube una foto del producto y abre el resultado más parecido.|Compara fotos, precio y variantes. Pulsa Comprar en Pikobuy.|Confirma el color, la talla y la cantidad en Pikobuy antes de pagar.|Comprueba el artículo, las etiquetas y los defectos visibles en las fotos del almacén.|Introduce el destino, el peso y las dimensiones del paquete para comparar estimaciones.|Selecciona los artículos del almacén, confirma la dirección, elige la ruta y paga el envío.|Tras el despacho, abre el registro del paquete y sigue al transportista.",
  it: "Cerca per nome, link Weidian o ID e apri un risultato.|Carica una foto del prodotto e apri il risultato più simile.|Confronta foto, prezzo e varianti. Seleziona Acquista su Pikobuy.|Controlla colore, taglia e quantità su Pikobuy prima del pagamento.|Usa le foto del magazzino per controllare articolo, etichette e difetti visibili.|Inserisci destinazione, peso e dimensioni del pacco per confrontare i preventivi.|Seleziona gli articoli in magazzino, conferma l’indirizzo, scegli la rotta e paga la spedizione.|Dopo la partenza, apri il record del pacco e consulta il tracciamento del corriere.",
  pt: "Pesquise por nome, ligação Weidian ou ID e abra um resultado.|Carregue uma foto do produto e abra o resultado mais semelhante.|Compare as fotos, o preço e as variantes. Selecione Comprar na Pikobuy.|Confirme a cor, o tamanho e a quantidade na Pikobuy antes de pagar.|Verifique o artigo, as etiquetas e os defeitos visíveis nas fotos do armazém.|Introduza o destino, o peso e as dimensões da encomenda para comparar estimativas.|Selecione os artigos no armazém, confirme a morada, escolha a rota e pague o envio.|Após o despacho, abra o registo da encomenda e acompanhe o rastreio da transportadora.",
  nl: "Zoek op naam, Weidian-link of artikel-ID en open een resultaat.|Upload een productfoto en open de beste overeenkomst.|Vergelijk foto’s, prijs en varianten. Klik op Kopen bij Pikobuy.|Controleer kleur, maat en aantal bij Pikobuy voordat je betaalt.|Controleer het artikel, labels en zichtbare gebreken op de magazijnfoto’s.|Vul bestemming, pakketgewicht en afmetingen in om schattingen te vergelijken.|Kies magazijnartikelen, controleer het adres, kies een route en betaal de verzending.|Open na verzending het pakketoverzicht en volg de vervoerder.",
  pl: "Szukaj według nazwy, linku Weidian lub ID i otwórz wynik.|Prześlij zdjęcie produktu i otwórz najbardziej podobny wynik.|Porównaj zdjęcia, cenę i warianty. Kliknij Kup w Pikobuy.|Przed zapłatą sprawdź kolor, rozmiar i ilość na Pikobuy.|Sprawdź produkt, etykiety i widoczne wady na zdjęciach magazynowych.|Podaj cel, masę i wymiary paczki, by porównać szacunki.|Wybierz produkty z magazynu, potwierdź adres, wybierz trasę i opłać wysyłkę.|Po wysyłce otwórz kartę paczki i śledź ją u przewoźnika.",
  zh: "输入商品名、微店链接或编号，打开匹配商品。|上传或拖入商品照片，打开最相似的结果。|对照商品图、价格与规格，点击「在 Pikobuy 上购买」。|在 Pikobuy 核对颜色、尺码和数量，再支付商品款。|通过仓库验货图核对商品、标签和可见瑕疵。|输入目的地、包裹重量和尺寸，比较运费估算。|选择要发货的仓库商品，核对地址、选择线路并支付运费。|发货后打开包裹记录，使用运单号查询承运商的更新。",
  ja: "商品名、Weidianリンク、商品IDで検索し、結果を開きます。|商品写真をアップロードし、最も近い結果を開きます。|写真、価格、選択肢を比較して「Pikobuyで購入」を選びます。|Pikobuyで色、サイズ、数量を確認して商品代を支払います。|倉庫写真で商品、ラベル、目に見える傷を確認します。|配送先、重量、寸法を入力して送料の見積もりを比較します。|倉庫の商品を選び、住所と配送ルートを確認して送料を支払います。|発送後、荷物の記録を開き、配送会社の追跡情報を確認します。",
  ko: "상품명, Weidian 링크 또는 상품 ID로 검색하고 결과를 여세요.|상품 사진을 올리고 가장 비슷한 결과를 여세요.|사진, 가격 및 옵션을 비교하고 Pikobuy에서 구매를 선택하세요.|Pikobuy에서 색상, 사이즈와 수량을 확인하고 상품 금액을 결제하세요.|창고 사진에서 상품, 라벨과 눈에 보이는 하자를 확인하세요.|배송지와 포장 무게 및 크기를 입력하고 예상 요금을 비교하세요.|창고 상품을 선택하고 주소와 배송 경로를 확인한 뒤 배송비를 결제하세요.|발송 후 배송 기록에서 운송사의 추적 정보를 확인하세요.",
  ar: "ابحث باسم المنتج أو رابط Weidian أو رقمه، ثم افتح إحدى النتائج.|ارفع صورة للمنتج وافتح النتيجة الأقرب.|قارن الصور والسعر والخيارات، ثم اختر الشراء على Pikobuy.|تحقق من اللون والمقاس والكمية على Pikobuy قبل دفع ثمن المنتج.|راجع صور المستودع للتأكد من المنتج والملصقات والعيوب الظاهرة.|أدخل الوجهة ووزن الطرد وأبعاده لمقارنة التقديرات.|اختر منتجات المستودع وتأكد من العنوان واختر المسار وادفع الشحن.|بعد الإرسال افتح سجل الطرد وتابع تحديثات شركة الشحن.",
  ru: "Выполните поиск по названию, ссылке Weidian или ID и откройте результат.|Загрузите фото товара и откройте самый похожий результат.|Сравните фото, цену и варианты. Нажмите Купить на Pikobuy.|Перед оплатой проверьте цвет, размер и количество на Pikobuy.|По фото со склада проверьте товар, ярлыки и видимые дефекты.|Укажите направление, вес и габариты посылки для сравнения оценок.|Выберите товары на складе, подтвердите адрес и маршрут и оплатите доставку.|После отправки откройте запись о посылке и следите за обновлениями перевозчика.",
  tr: "Ürün adı, Weidian bağlantısı veya kimliğiyle arayın ve bir sonuç açın.|Ürün fotoğrafını yükleyin ve en yakın eşleşmeyi açın.|Fotoğrafları, fiyatı ve seçenekleri karşılaştırın. Pikobuy’da Satın Al’a tıklayın.|Ödemeden önce Pikobuy’da renk, beden ve adedi onaylayın.|Depo fotoğraflarında ürünü, etiketleri ve görünür kusurları kontrol edin.|Tahminleri karşılaştırmak için varış yerini, paket ağırlığını ve ölçülerini girin.|Depodaki ürünleri seçin, adresi doğrulayın, rotayı seçin ve kargo ücretini ödeyin.|Gönderimden sonra paket kaydını açın ve taşıyıcı güncellemelerini izleyin.",
  sv: "Sök på namn, Weidian-länk eller artikel-ID och öppna en träff.|Ladda upp en produktbild och öppna den närmaste träffen.|Jämför bilder, pris och varianter. Välj Köp på Pikobuy.|Kontrollera färg, storlek och antal på Pikobuy före betalning.|Kontrollera varan, etiketterna och synliga fel på lagerbilderna.|Ange destination, paketvikt och mått för att jämföra uppskattningar.|Välj lagervarorna, bekräfta adressen, välj en rutt och betala frakten.|Öppna paketposten efter avsändning och följ transportörens uppdateringar.",
  da: "Søg efter navn, Weidian-link eller produkt-id, og åbn et resultat.|Upload et produktfoto, og åbn den bedste match.|Sammenlign billeder, pris og varianter. Vælg Køb på Pikobuy.|Kontrollér farve, størrelse og antal på Pikobuy før betaling.|Se lagerbillederne for at kontrollere varen, mærker og synlige fejl.|Indtast destination, pakkevægt og mål for at sammenligne estimater.|Vælg lagervarerne, bekræft adressen, vælg ruten, og betal fragten.|Åbn pakkens post efter afsendelse, og følg transportørens opdateringer.",
  no: "Søk etter navn, Weidian-lenke eller produkt-ID, og åpne et treff.|Last opp et produktbilde og åpne det nærmeste treffet.|Sammenlign bilder, pris og varianter. Velg Kjøp på Pikobuy.|Kontroller farge, størrelse og antall på Pikobuy før du betaler.|Se lagerbildene for å kontrollere varen, etikettene og synlige feil.|Legg inn destinasjon, pakkevekt og mål for å sammenligne estimater.|Velg lagervarene, bekreft adressen, velg en rute og betal frakten.|Åpne pakkeposten etter avsending og følg transportørens oppdateringer.",
  fi: "Hae nimellä, Weidian-linkillä tai tuotetunnuksella ja avaa tulos.|Lataa tuotekuva ja avaa lähin osuma.|Vertaa kuvia, hintaa ja vaihtoehtoja. Valitse Osta Pikobuysta.|Tarkista väri, koko ja määrä Pikobuyssa ennen maksamista.|Tarkista varastokuvista tuote, merkinnät ja näkyvät viat.|Syötä kohde, paketin paino ja mitat ja vertaile arvioita.|Valitse varastotuotteet, vahvista osoite, valitse reitti ja maksa toimitus.|Avaa paketin tiedot lähetyksen jälkeen ja seuraa kuljetusyhtiön päivityksiä.",
  cs: "Vyhledejte podle názvu, odkazu na Weidian nebo ID a otevřete výsledek.|Nahrajte fotku produktu a otevřete nejpodobnější výsledek.|Porovnejte fotky, cenu a varianty. Vyberte Koupit na Pikobuy.|Před platbou ověřte na Pikobuy barvu, velikost a množství.|Na skladových fotkách zkontrolujte zboží, štítky a viditelné vady.|Zadejte cíl, hmotnost a rozměry balíku a porovnejte odhady.|Vyberte skladové zboží, potvrďte adresu a trasu a zaplaťte dopravu.|Po odeslání otevřete záznam balíku a sledujte aktualizace dopravce.",
  ro: "Caută după nume, link Weidian sau ID și deschide un rezultat.|Încarcă o fotografie a produsului și deschide rezultatul cel mai apropiat.|Compară fotografiile, prețul și variantele. Alege Cumpără pe Pikobuy.|Verifică pe Pikobuy culoarea, mărimea și cantitatea înainte de plată.|Verifică produsul, etichetele și defectele vizibile în fotografiile depozitului.|Introdu destinația, greutatea și dimensiunile coletului pentru a compara estimările.|Alege articolele din depozit, confirmă adresa, selectează ruta și plătește transportul.|După expediere, deschide fișa coletului și urmărește actualizările transportatorului.",
  hu: "Keress név, Weidian-link vagy termékazonosító alapján, és nyiss meg egy találatot.|Tölts fel egy termékfotót, és nyisd meg a legközelebbi találatot.|Hasonlítsd össze a képeket, az árat és a változatokat. Válaszd a vásárlást a Pikobuyon.|Fizetés előtt ellenőrizd a színt, a méretet és a mennyiséget a Pikobuyon.|A raktári képeken ellenőrizd a terméket, a címkéket és a látható hibákat.|Add meg a célállomást, a csomag súlyát és méreteit a becslések összehasonlításához.|Válaszd ki a raktári tételeket, erősítsd meg a címet és az útvonalat, majd fizess.|Feladás után nyisd meg a csomag adatait, és kövesd a fuvarozó frissítéseit.",
  el: "Αναζήτησε με όνομα, σύνδεσμο Weidian ή κωδικό και άνοιξε ένα αποτέλεσμα.|Ανέβασε φωτογραφία του προϊόντος και άνοιξε το πλησιέστερο αποτέλεσμα.|Σύγκρινε φωτογραφίες, τιμή και επιλογές. Επίλεξε αγορά στο Pikobuy.|Έλεγξε χρώμα, μέγεθος και ποσότητα στο Pikobuy πριν πληρώσεις.|Έλεγξε το προϊόν, τις ετικέτες και τα ορατά ελαττώματα στις φωτογραφίες της αποθήκης.|Συμπλήρωσε προορισμό, βάρος και διαστάσεις δέματος για σύγκριση εκτιμήσεων.|Επίλεξε τα είδη αποθήκης, επιβεβαίωσε τη διεύθυνση, διάλεξε διαδρομή και πλήρωσε την αποστολή.|Μετά την αποστολή, άνοιξε την καταχώριση του δέματος και ακολούθησε τις ενημερώσεις του μεταφορέα.",
};

const screenshots = [
  ["us-search.jpg", 1236, 405, 95, 23],
  ["us-image-search.jpg", 1190, 365, 50, 64],
  ["us-product.jpg", 1225, 620, 77, 37],
  ["official-step-3.jpg", 1319, 630, 49, 20],
  ["official-step-4.jpg", 1319, 630, 47, 85],
  ["official-estimator.jpg", 1110, 400, 16, 70],
  ["official-step-5.jpg", 1358, 630, 44, 78],
  ["official-step-6.jpg", 1319, 630, 63, 46],
] as const;

const officialGuide = "https://www.pikobuy.com/guide";

export function buyingGuideCopy(lang: Language) {
  const [search, listing, ...officialTitles] = headings[lang].split("|");
  return {
    titles: [search, labels(lang).image, listing, ...officialTitles],
    body: instructions[lang].split("|"),
  };
}

export default function BuyingGuide({ lang }: { lang: Language }) {
  const t = labels(lang);
  const base = prefix(lang);
  const {titles, body} = buyingGuideCopy(lang);
  const links = [
    base + "/products",
    base + "/image-search",
    base + "/product/7872749666",
    officialGuide,
    officialGuide,
    "https://www.pikobuy.com/shipping-cost",
    officialGuide,
    officialGuide,
  ];
  return <section className="piko-buying-guide" aria-labelledby="piko-guide-heading">
    <h2 id="piko-guide-heading">{shoppingGuideLabel(lang)}</h2>
    <ol>
      {screenshots.map(([file, width, height, x, y], i) => <li key={file}>
        <h3><span className="piko-guide-number" aria-hidden="true">{i + 1}</span>{titles[i]}</h3>
        <a className="piko-guide-shot" href={"/guide/" + file} target="_blank" rel="noreferrer">
          <img src={"/guide/" + file} alt={titles[i]} width={width} height={height} loading={i > 1 ? "lazy" : "eager"}/>
          <span className="piko-guide-pin" style={{ left: x + "%", top: y + "%" }} aria-hidden="true"><ArrowDownRight size={17}/></span>
        </a>
        <p>{body[i]}</p>
        <a className="piko-guide-action" href={links[i]}>{i < 3 ? [t.catalog, t.image, t.details][i] : "Pikobuy"}<ArrowUpRight size={15} aria-hidden="true"/></a>
      </li>)}
    </ol>
  </section>;
}
