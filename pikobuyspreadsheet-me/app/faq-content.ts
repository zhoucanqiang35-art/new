import { labels, type Language } from './catalog-language';
import { platformFaqUpdates } from './faq-platform-updates';
import { extraFaqTranslations } from './faq-extra-translations';

export const faqSources = {
  guide: 'https://www.pikobuy.com/guide',
  help: 'https://www.pikobuy.com/contact',
  shipping: 'https://www.pikobuy.com/protocol/shipping',
  estimate: 'https://www.pikobuy.com/shipping-cost',
  returns: 'https://www.pikobuy.com/protocol/returns',
} as const;

type Source = keyof typeof faqSources;
export type Question = readonly [question: string, answer: string, source: Source];
type FaqGroup = {title?: string; questions: readonly Question[]};

const english: FaqGroup[] = [
  {title:'Product search, orders and payments', questions:[
    ['How do I go from a Weidian listing to the correct Pikobuy order?', 'Paste the Weidian URL or item ID into this site’s search box. On the matching product page, choose Buy on Pikobuy, then confirm the original listing, variant, quantity and live price before placing the order. Pikobuy also lists Taobao, Tmall, 1688 and Yupoo in its beginner guide.', 'guide'],
    ['How do I find a product from a photo?', 'Open Image Search and upload a clear picture of the item. Compare the similar results with the original photo, then open the listing and check the style and size before ordering.', 'guide'],
    ['Which costs are due at checkout and which are paid after warehousing?', 'Review the item order and any domestic delivery fee shown at the first checkout. Once the items are in the warehouse, create the parcel, select an available line and pay the separate international freight charge.', 'guide'],
    ['What happens if the seller is out of stock?', 'Pikobuy’s beginner guide says out-of-stock purchases are refunded and that pricing follows the actual purchase. Check the order record for your refund status.', 'guide'],
  ]},
  {title:'Warehouse photos and parcel preparation', questions:[
    ['Where should I check the warehouse QC photos for my own order?', 'Open the order in your Pikobuy account after warehouse check-in. Compare the colour, quantity, labels and any supplied measurements before submitting the parcel. Listing photos on this site show the seller’s item. Warehouse QC is shown separately when available.', 'guide'],
    ['Can I ask for another photo or a measurement?', 'Pikobuy’s shipping terms say additional detailed photos can be purchased. Request a specific view or measurement, such as the size label, insole length or a close-up of a seam.', 'shipping'],
    ['Can I combine items from different sellers?', 'Pikobuy says items from multiple sellers can be combined into one parcel once they are at the warehouse. Check the parcel’s packed weight, dimensions and available routes before paying.', 'help'],
  ]},
  {title:'International freight and tracking', questions:[
    ['What information do I need to estimate shipping?', 'Open Pikobuy’s estimator and enter the destination, goods type, packed weight in kilograms and dimensions in centimetres. Compare the estimate with the route quote shown when you submit the actual parcel.', 'estimate'],
    ['Why can different routes quote different prices for the same parcel?', 'Pikobuy’s guide says routes can have different billing methods and transit times. Compare the route shown for your actual destination and parcel, including any restrictions on the goods you are sending.', 'guide'],
    ['When should tracking appear?', 'Pikobuy’s beginner guide states that tracking becomes available within three days of dispatch. Check the parcel record for the tracking number and follow the carrier’s updates for delivery progress.', 'guide'],
    ['What should I check if my parcel stops updating?', 'Check the parcel status in Pikobuy and the tracking history on the carrier’s website. If the status looks wrong or the tracking number is missing, send the parcel number and latest update to Pikobuy support.', 'help'],
  ]},
  {title:'Returns, forwarding and after-sales', questions:[
    ['When should I request a return for an item in the warehouse?', 'Open the order and check the time its status changed to In Warehouse. For eligible products, Pikobuy starts the 120-hour window at the following hour. Apply on the order page and check the seller’s return conditions before authorising dispatch.', 'returns'],
    ['Which items can be excluded from the standard return process?', 'The published policy lists examples such as customised goods, certain intimate apparel, food and items with required seals that have been opened. Check the listed rules before removing labels, seals or packaging.', 'returns'],
    ['Can a change-of-mind return cost money?', 'Pikobuy’s published fee schedule lists the cost of shipping the item back, the seller’s original shipping charge and a RMB 5 service fee for unconditional returns. Check the amount and return reason on your order before submitting.', 'returns'],
    ['Who handles returns for a parcel I forwarded myself?', 'For forwarding, the sender ships the goods to Pikobuy’s warehouse and you submit a forwarding form. Pikobuy’s shipping terms direct after-sales questions to the seller or sender and say Pikobuy can help ship the goods back.', 'shipping'],
    ['Where can I get help with an order, payment or refund?', 'Use the order or parcel record in your Pikobuy account, or contact official support. Include the order or parcel number and a brief description of the issue.', 'help'],
  ]},
];

const chinese: FaqGroup[] = [
  {title:'找商品与下单', questions:[
    ['拿到微店链接后，怎么确认 Pikobuy 订单对应同一件商品？','把微店链接或商品 ID 粘贴到子站搜索框，打开匹配的商品，再点「在 Pikobuy 上购买」。提交订单前在官网核对原链接、款式、尺码、数量和当前价格。官网也列举了淘宝、天猫、1688 和 Yupoo 等货源。','guide'],
    ['只有一张商品照片怎么找？','打开「图片搜索」，上传清楚的商品图。在相似结果中核对款式，再打开商品页确认尺码、规格和原始链接。','guide'],
    ['哪笔钱下单时付，哪笔等入库后付？','下单时先核对商品款和订单显示的卖家到仓运费。入库后勾选需要寄送的商品并创建包裹，选好可用线路后再单独支付国际运费。','guide'],
    ['卖家缺货后怎么处理？','Pikobuy 官网购买指南说明，缺货订单会退款，商品价格以实际采购为准。具体退款进度请在官网订单中查看。','guide'],
  ]},
  {title:'仓库验货与合包', questions:[
    ['我自己的订单验货图在哪里看？','商品入库后，在 Pikobuy 官网打开自己的订单，核对颜色、数量、标签和已提供的尺码测量图，再提交包裹。子站的商品详情图和仓库验货图分开显示。','guide'],
    ['能要求补拍照片或测量吗？','官网运输条款说明可以购买额外细节照片。提交申请时写清需要的角度或测量位置，例如鞋垫长度、尺码标签或缝线近照。','shipping'],
    ['不同卖家的商品可以合包吗？','Pikobuy 说明，来自不同卖家的商品入库后可以合成一个包裹。支付运费前，核对合包后的重量、尺寸和可用线路。','help'],
  ]},
  {title:'运费与物流追踪', questions:[
    ['估算国际运费要填什么？','在 Pikobuy 运费估算页填写目的地、商品类型、打包后重量（公斤）和长宽高（厘米）。提交实际包裹后，再核对可选线路的报价。','estimate'],
    ['同一个包裹为什么会有不同线路报价？','官网购买指南说明，线路的计费方式和时效可能不同。选择时要结合实际目的地、包裹信息和线路对商品的限制。','guide'],
    ['包裹发出后多久会有运单信息？','Pikobuy 官网购买指南说明，发出后 3 天内可查看物流信息。运单号可在包裹记录里查，配送进度以承运商更新为准。','guide'],
    ['物流长时间没有更新，可以在哪里求助？','先对照 Pikobuy 包裹状态和承运商的最新记录。运单号缺失或状态异常时，把包裹编号和最后一条物流记录发给官方客服。','help'],
  ]},
  {title:'退换与售后', questions:[
    ['入库退货的 120 小时从什么时候算？','符合条件的订单，按官网规则，从订单变为「已入库」后的下一个小时起算 120 小时。请在期限内从订单页面申请，卖家同意及商品状态也会影响结果。','returns'],
    ['哪些商品可能无法按标准流程退货？','官网列举了定制商品、部分贴身衣物、食品，以及已拆开且有封装要求的商品等情形。拆标签、封条或包装前，先查看对应品类的规则。','returns'],
    ['个人原因退货会扣哪些费用？','官网列出的无理由退货费用包括寄回卖家的运费、原发货运费和 5 元人民币服务费。申请前核对订单页面的费用和退货原因。','returns'],
    ['已经自行买好并寄去仓库的商品，售后找谁？','自行转运时，先让寄件人寄到 Pikobuy 仓库并填写转运单。按官网运输条款，售后联系卖家或寄件人，Pikobuy 可协助退寄。','shipping'],
    ['订单、付款或退款异常，应该联系谁？','请打开 Pikobuy 官网订单或包裹记录，也可以通过官方客服提交问题。准备好订单号或包裹号，并说明具体情况。','help'],
  ]},
];

const coreQuestions = [0, 2, 4, 7, 9, 11, 15];

const translated: Record<Exclude<Language,'en'|'zh'>, readonly [string, string][]> = {
  de: [
    ['Wie finde ich einen Artikel?', 'Suche hier nach Stichwort, Weidian-Link oder Artikel-ID. Mit einem Foto kannst du die Bildersuche nutzen. Öffne das Angebot auf Pikobuy, um Variante und Bestand zu prüfen.'],
    ['Wofür sind die beiden Zahlungen?', 'Zuerst bezahlst du den Einkaufsauftrag. Den internationalen Versand bezahlst du, nachdem du das Paket erstellt und eine Route ausgewählt hast.'],
    ['Wo finde ich meine Prüffotos?', 'Öffne den Auftrag im Pikobuy-Konto, sobald der Artikel im Lager eingegangen ist. Prüfe Farbe, Anzahl, Etiketten und vorhandene Maße.'],
    ['Wie schätze ich die Versandkosten?', 'Gib Zielland, Warenart, Packgewicht und Abmessungen in den Rechner ein. Prüfe danach den Preis der tatsächlich verfügbaren Route.'],
    ['Wann ist die Sendungsverfolgung verfügbar?', 'Laut Pikobuy stehen die Tracking-Daten innerhalb von drei Tagen nach dem Versand bereit. Die Zustellung kannst du beim Transportdienst verfolgen.'],
    ['Wann beginnt die Rückgabefrist?', 'Bei berechtigten Artikeln beginnen die 120 Stunden in der nächsten Stunde nach der Einlagerung. Stelle den Antrag im Auftrag und prüfe die Händler- und Zustandsbedingungen.'],
    ['Wer hilft bei einer Bestellung oder Erstattung?', 'Wende dich mit der Bestell- oder Paketnummer an den offiziellen Pikobuy-Support.'],
  ],
  fr: [
    ['Comment trouver un article ?', 'Recherchez par mot-clé, lien Weidian ou identifiant produit. Utilisez la recherche par image si vous avez une photo, puis vérifiez la variante et le stock sur Pikobuy.'],
    ['À quoi correspondent les deux paiements ?', 'Vous payez d’abord la commande d’achat. Les frais internationaux sont payés après création du colis et sélection du trajet.'],
    ['Où voir les photos de contrôle de ma commande ?', 'Dès la réception en entrepôt, ouvrez la commande dans votre compte Pikobuy. Vérifiez couleur, quantité, étiquettes et mesures disponibles.'],
    ['Comment estimer les frais de port ?', 'Saisissez destination, type de marchandise, poids emballé et dimensions. Comparez ensuite le prix du trajet disponible pour le colis réel.'],
    ['Quand le suivi apparaît-il ?', 'Le guide Pikobuy indique un suivi sous trois jours après l’expédition. Le transporteur publie les mises à jour de livraison.'],
    ['Quand commence le délai de retour ?', 'Pour les articles éligibles, le délai de 120 heures commence à l’heure suivante après l’entrée en entrepôt. Faites la demande depuis la commande et vérifiez les conditions du vendeur.'],
    ['Qui contacter pour une commande ou un remboursement ?', 'Contactez l’assistance officielle Pikobuy avec le numéro de commande ou de colis.'],
  ],
  es: [
    ['¿Cómo encuentro un producto?', 'Busca por palabra clave, enlace de Weidian o ID. Si tienes una foto, usa la búsqueda por imagen. Abre Pikobuy para verificar la variante y las existencias.'],
    ['¿Qué cubren los dos pagos?', 'Primero pagas el pedido de compra. El envío internacional se paga después de crear el paquete y elegir la ruta.'],
    ['¿Dónde veo las fotos QC de mi pedido?', 'Cuando el artículo entre en el almacén, abre el pedido en tu cuenta de Pikobuy y comprueba color, cantidad, etiquetas y medidas disponibles.'],
    ['¿Cómo calculo el envío?', 'Introduce destino, tipo de mercancía, peso embalado y dimensiones. Después comprueba la tarifa de la ruta disponible para el paquete real.'],
    ['¿Cuándo aparece el seguimiento?', 'La guía de Pikobuy indica que el seguimiento está disponible dentro de los tres días posteriores al despacho. El transportista publica las novedades de entrega.'],
    ['¿Cuándo empieza el plazo de devolución?', 'Para artículos elegibles, las 120 horas empiezan en la hora siguiente a la entrada en almacén. Solicita la devolución desde el pedido y comprueba las condiciones del vendedor.'],
    ['¿A quién consulto por un pedido o reembolso?', 'Contacta con el soporte oficial de Pikobuy e incluye el número de pedido o paquete.'],
  ],
  it: [
    ['Come trovo un prodotto?', 'Cerca per parola chiave, link Weidian o ID. Se hai una foto, usa la ricerca per immagine. Controlla variante e disponibilità su Pikobuy.'],
    ['A cosa servono i due pagamenti?', 'Il primo riguarda l’ordine di acquisto. La spedizione internazionale si paga dopo aver creato il pacco e scelto la rotta.'],
    ['Dove vedo le foto di controllo del mio ordine?', 'Dopo l’arrivo in magazzino, apri l’ordine sul tuo account Pikobuy. Controlla colore, quantità, etichette e misure disponibili.'],
    ['Come stimo le spese di spedizione?', 'Inserisci destinazione, tipo di merce, peso e dimensioni del pacco imballato. Verifica poi il prezzo della rotta disponibile per il pacco reale.'],
    ['Quando compare il tracciamento?', 'La guida Pikobuy indica che il tracciamento è disponibile entro tre giorni dalla spedizione. Il corriere pubblica gli aggiornamenti sulla consegna.'],
    ['Quando decorre il termine per il reso?', 'Per gli articoli idonei, le 120 ore partono dall’ora successiva all’ingresso in magazzino. Invia la richiesta dall’ordine e verifica le condizioni del venditore.'],
    ['A chi chiedo aiuto per un ordine o rimborso?', 'Contatta l’assistenza ufficiale Pikobuy indicando il numero dell’ordine o del pacco.'],
  ],
  pt: [
    ['Como encontro um artigo?', 'Pesquise por palavra-chave, ligação Weidian ou ID. Se tiver uma fotografia, use a pesquisa por imagem. Abra a Pikobuy para verificar a variante e o stock.'],
    ['O que cobrem os dois pagamentos?', 'O primeiro paga a encomenda de compra. O envio internacional é pago após criar a encomenda de expedição e escolher a rota.'],
    ['Onde vejo as fotos QC da minha encomenda?', 'Após a entrada no armazém, abra a encomenda na conta Pikobuy e verifique cor, quantidade, etiquetas e medidas disponíveis.'],
    ['Como estimo os portes?', 'Indique destino, tipo de mercadoria, peso embalado e dimensões. Depois confirme a tarifa da rota disponível para o volume real.'],
    ['Quando aparece o seguimento?', 'O guia da Pikobuy indica que o seguimento fica disponível até três dias após a expedição. Consulte a transportadora para acompanhar a entrega.'],
    ['Quando começa o prazo de devolução?', 'Para artigos elegíveis, as 120 horas começam na hora seguinte à entrada no armazém. Faça o pedido na encomenda e confirme as condições do vendedor.'],
    ['A quem peço ajuda com uma encomenda ou reembolso?', 'Contacte o apoio oficial da Pikobuy com o número da encomenda ou do volume.'],
  ],
  nl: [
    ['Hoe zoek ik een artikel?', 'Zoek op trefwoord, Weidian-link of artikel-ID. Gebruik beeldzoeken als je een foto hebt. Controleer variant en voorraad op Pikobuy.'],
    ['Waarvoor zijn de twee betalingen?', 'Eerst betaal je de inkooporder. Internationale verzending betaal je nadat je het pakket hebt samengesteld en een route hebt gekozen.'],
    ['Waar zie ik de controlefoto’s van mijn bestelling?', 'Open na ontvangst in het magazijn je bestelling in Pikobuy. Controleer kleur, aantal, labels en beschikbare maten.'],
    ['Hoe schat ik de verzendkosten?', 'Vul bestemming, soort goederen, verpakt gewicht en afmetingen in. Bekijk daarna de prijs voor de beschikbare route van het echte pakket.'],
    ['Wanneer is de tracking beschikbaar?', 'De Pikobuy-gids noemt maximaal drie dagen na verzending. Raadpleeg daarna de vervoerder voor bezorgupdates.'],
    ['Wanneer begint de retourtermijn?', 'Voor geschikte artikelen begint de termijn van 120 uur het volgende uur na de magazijnontvangst. Vraag de retour aan in de bestelling en controleer de verkopersvoorwaarden.'],
    ['Wie kan helpen met een bestelling of terugbetaling?', 'Neem contact op met de officiële Pikobuy-klantenservice en vermeld het bestel- of pakketnummer.'],
  ],
  pl: [
    ['Jak znaleźć produkt?', 'Szukaj według hasła, linku Weidian lub ID produktu. Jeśli masz zdjęcie, użyj wyszukiwania obrazem. Sprawdź wariant i dostępność w Pikobuy.'],
    ['Za co płaci się dwa razy?', 'Najpierw płacisz za zamówienie zakupu. Za wysyłkę międzynarodową płacisz po utworzeniu paczki i wybraniu trasy.'],
    ['Gdzie znajdę zdjęcia QC mojego zamówienia?', 'Po przyjęciu produktu do magazynu otwórz zamówienie w Pikobuy. Sprawdź kolor, liczbę sztuk, metki i dostępne wymiary.'],
    ['Jak oszacować koszt wysyłki?', 'Podaj cel, rodzaj towaru, wagę i wymiary zapakowanej paczki. Sprawdź cenę dostępnej trasy dla rzeczywistej paczki.'],
    ['Kiedy pojawi się śledzenie?', 'Poradnik Pikobuy wskazuje do trzech dni od wysłania paczki. Postęp dostawy sprawdzisz u przewoźnika.'],
    ['Kiedy zaczyna się termin zwrotu?', 'Dla kwalifikujących się produktów 120 godzin liczy się od następnej godziny po przyjęciu do magazynu. Złóż wniosek w zamówieniu i sprawdź warunki sprzedawcy.'],
    ['Gdzie uzyskam pomoc w sprawie zamówienia lub zwrotu pieniędzy?', 'Skontaktuj się z oficjalną pomocą Pikobuy i podaj numer zamówienia lub paczki.'],
  ],
  ja: [
    ['商品はどう探せますか？', 'キーワード、Weidianのリンク、または商品IDで検索できます。写真がある場合は画像検索を使い、Pikobuyで仕様と在庫を確認してください。'],
    ['支払いが2回あるのはなぜですか？', '先に購入注文の代金を支払い、荷物を作成して配送ルートを選んだ後に国際送料を支払います。'],
    ['注文の検品写真はどこで見られますか？', '倉庫への入庫後、Pikobuyの注文を開き、色、数量、ラベル、測定結果を確認します。'],
    ['送料はどう見積もりますか？', '配送先、商品種別、梱包後の重量と寸法を入力し、実際の荷物で利用できるルートの料金を確認します。'],
    ['追跡情報はいつ表示されますか？', '公式ガイドでは発送から3日以内に確認できます。その後の配送状況は配送会社の更新を確認してください。'],
    ['返品期限はいつから数えますか？', '対象商品は入庫の次の時刻から120時間です。注文画面から申請し、販売者の条件を確認してください。'],
    ['注文や返金についてどこに連絡しますか？', '注文番号または荷物番号を添えて、Pikobuy公式サポートにお問い合わせください。'],
  ],
  ko: [
    ['상품을 어떻게 찾나요?', '키워드, Weidian 링크 또는 상품 ID로 검색하세요. 사진이 있으면 이미지 검색을 이용하고 Pikobuy에서 옵션과 재고를 확인하세요.'],
    ['결제를 두 번 하는 이유는 무엇인가요?', '먼저 구매 주문을 결제합니다. 소포를 만들고 배송 경로를 고른 뒤 국제 배송비를 납부합니다.'],
    ['내 주문의 검수 사진은 어디서 보나요?', '상품이 창고에 들어오면 Pikobuy에서 주문을 열고 색상, 수량, 라벨과 제공된 치수를 확인하세요.'],
    ['배송비는 어떻게 예상하나요?', '목적지, 상품 유형, 포장 후 무게와 크기를 입력하세요. 실제 소포에 적용되는 배송 경로의 요금을 확인하세요.'],
    ['배송 추적은 언제 가능한가요?', '공식 안내에 따르면 발송 후 3일 이내에 추적 정보가 제공됩니다. 이후 배송 진행 상황은 운송사에서 확인하세요.'],
    ['반품 기한은 언제부터 계산하나요?', '대상 상품은 창고 입고 상태로 바뀐 다음 시간부터 120시간입니다. 주문에서 신청하고 판매자의 조건을 확인하세요.'],
    ['주문이나 환불 문의는 어디에 하나요?', '주문 또는 소포 번호를 준비해 Pikobuy 공식 고객 지원에 문의하세요.'],
  ],
  ar: [
    ['كيف أعثر على منتج؟', 'ابحث بكلمة مفتاحية أو رابط Weidian أو رقم المنتج. استخدم البحث بالصور إذا كانت لديك صورة، ثم تحقّق من المواصفات والمخزون على Pikobuy.'],
    ['ماذا تغطي الدفعتان؟', 'تدفع ثمن طلب الشراء أولاً. ثم تدفع رسوم الشحن الدولي بعد إنشاء الطرد واختيار مسار الشحن.'],
    ['أين أجد صور فحص طلبي؟', 'بعد دخول المنتج إلى المستودع، افتح الطلب في Pikobuy وراجع اللون والكمية والملصقات والقياسات المتاحة.'],
    ['كيف أقدّر تكلفة الشحن؟', 'أدخل الوجهة ونوع البضاعة ووزن الطرد وأبعاده بعد التعبئة، ثم راجع سعر المسار المتاح للطرد الفعلي.'],
    ['متى يظهر التتبّع؟', 'بحسب دليل Pikobuy، تتوفر معلومات التتبع خلال ثلاثة أيام من إرسال الطرد. تابع تقدم التسليم لدى شركة النقل.'],
    ['متى تبدأ مهلة الإرجاع؟', 'للمنتجات المؤهلة، تبدأ مدة 120 ساعة من الساعة التالية لدخول المستودع. قدّم الطلب من صفحة الطلب وتحقق من شروط البائع.'],
    ['أين أطلب المساعدة بشأن طلب أو استرداد؟', 'تواصل مع دعم Pikobuy الرسمي وأرفق رقم الطلب أو الطرد.'],
  ],
  ru: [
    ['Как найти товар?', 'Введите название, ссылку Weidian или ID. Если есть фото, воспользуйтесь поиском по изображению. Проверьте вариант и наличие в Pikobuy.'],
    ['За что взимаются два платежа?', 'Сначала оплачивается заказ на выкуп. Международная доставка оплачивается после формирования посылки и выбора маршрута.'],
    ['Где посмотреть складские фото заказа?', 'После поступления на склад откройте заказ в Pikobuy и проверьте цвет, количество, ярлыки и доступные замеры.'],
    ['Как оценить стоимость доставки?', 'Укажите страну, тип товара, вес и габариты упакованной посылки. Затем проверьте тариф доступного маршрута для фактической посылки.'],
    ['Когда появится отслеживание?', 'В руководстве Pikobuy указан срок до трёх дней после отправки. Дальнейшие обновления о доставке публикует перевозчик.'],
    ['Когда начинается срок возврата?', 'Для подходящих товаров 120 часов отсчитываются со следующего часа после поступления на склад. Подайте заявку из заказа и проверьте условия продавца.'],
    ['Куда обращаться по заказу или возврату денег?', 'Обратитесь в официальную поддержку Pikobuy с номером заказа или посылки.'],
  ],
  tr: [
    ['Ürünü nasıl bulabilirim?', 'Anahtar kelime, Weidian bağlantısı veya ürün kimliğiyle arayın. Fotoğrafınız varsa görselle aramayı kullanın. Seçenek ve stoku Pikobuy’da doğrulayın.'],
    ['İki ödeme neleri kapsar?', 'Önce satın alma siparişini ödersiniz. Paketi hazırlayıp rotayı seçtikten sonra uluslararası kargo ücretini ödersiniz.'],
    ['Siparişimin kontrol fotoğrafları nerede?', 'Ürün depoya giriş yaptığında Pikobuy’da siparişi açın. Rengi, adedi, etiketleri ve sunulan ölçüleri kontrol edin.'],
    ['Kargo ücretini nasıl tahmin ederim?', 'Varış yerini, ürün türünü ve paketlenmiş gönderinin ağırlık ve ölçülerini girin. Gerçek pakete uygun rotanın ücretini kontrol edin.'],
    ['Takip bilgisi ne zaman görünür?', 'Pikobuy kılavuzu takip bilgisinin sevkten sonraki üç gün içinde yayınlandığını belirtir. Teslimat güncellemelerini taşıyıcıdan izleyin.'],
    ['İade süresi ne zaman başlar?', 'Uygun ürünlerde 120 saat, depoya girişten sonraki ilk saat başlar. Sipariş sayfasından talep oluşturun ve satıcı koşullarını kontrol edin.'],
    ['Sipariş veya geri ödeme için kime ulaşmalıyım?', 'Sipariş ya da paket numaranızla Pikobuy’un resmî destek birimine başvurun.'],
  ],
  sv: [
    ['Hur hittar jag en produkt?', 'Sök på nyckelord, Weidian-länk eller produkt-ID. Använd bildsökning om du har ett foto. Kontrollera variant och lagerstatus på Pikobuy.'],
    ['Vad täcker de två betalningarna?', 'Du betalar inköpsordern först. Den internationella frakten betalas när du har skapat paketet och valt fraktväg.'],
    ['Var ser jag kontrollbilderna från lagret?', 'När varan har registrerats på lagret öppnar du ordern i Pikobuy och kontrollerar färg, antal, etiketter och angivna mått.'],
    ['Hur uppskattar jag frakten?', 'Ange destination, varutyp, packad vikt och mått. Kontrollera sedan priset för en tillgänglig fraktväg för det verkliga paketet.'],
    ['När visas spårningen?', 'Pikobuy anger att spårningen blir tillgänglig inom tre dagar efter avsändning. Följ leveransen hos transportören.'],
    ['När börjar returfristen?', 'För berättigade varor räknas 120 timmar från nästa timme efter lagerregistrering. Ansök via ordern och kontrollera säljarens villkor.'],
    ['Vem hjälper med en beställning eller återbetalning?', 'Kontakta Pikobuys officiella support med beställnings- eller paketnumret.'],
  ],
  da: [
    ['Hvordan finder jeg en vare?', 'Søg på nøgleord, Weidian-link eller produkt-id. Brug billedsøgning, hvis du har et foto. Tjek variant og lagerstatus på Pikobuy.'],
    ['Hvad dækker de to betalinger?', 'Du betaler først købsordren. International fragt betales efter oprettelse af pakken og valg af rute.'],
    ['Hvor finder jeg kontrolbillederne fra lageret?', 'Når varen er registreret på lageret, skal du åbne ordren i Pikobuy og tjekke farve, antal, mærker og opgivne mål.'],
    ['Hvordan estimerer jeg fragten?', 'Indtast destination, varetype, pakkens vægt og mål. Kontrollér herefter prisen for en rute, der er tilgængelig for den faktiske pakke.'],
    ['Hvornår vises sporingen?', 'Pikobuys guide angiver inden for tre dage efter afsendelse. Følg leveringen hos transportøren.'],
    ['Hvornår starter returfristen?', 'For kvalificerede varer starter de 120 timer ved næste time efter registrering på lageret. Ansøg via ordren og kontrollér sælgerens vilkår.'],
    ['Hvem hjælper med en ordre eller tilbagebetaling?', 'Kontakt Pikobuys officielle support med ordre- eller pakkenummer.'],
  ],
  no: [
    ['Hvordan finner jeg et produkt?', 'Søk med nøkkelord, Weidian-lenke eller produkt-ID. Bruk bildesøk hvis du har et bilde. Sjekk variant og lagerstatus hos Pikobuy.'],
    ['Hva dekker de to betalingene?', 'Du betaler innkjøpsordren først. Internasjonal frakt betales når pakken er opprettet og ruten er valgt.'],
    ['Hvor ser jeg kontrollbildene fra lageret?', 'Åpne ordren i Pikobuy når varen er registrert på lager. Kontroller farge, antall, etiketter og mål.'],
    ['Hvordan anslår jeg fraktkostnaden?', 'Oppgi destinasjon, varetype, pakket vekt og mål. Sjekk prisen for en rute som er tilgjengelig for den faktiske pakken.'],
    ['Når kommer sporingen?', 'Pikobuys veiledning oppgir innen tre dager etter avsending. Følg leveringen hos transportøren.'],
    ['Når starter returfristen?', 'For kvalifiserte varer teller 120 timer fra neste time etter registrering på lageret. Søk om retur fra ordren og sjekk selgerens vilkår.'],
    ['Hvem hjelper med en ordre eller refusjon?', 'Kontakt Pikobuys offisielle kundestøtte med ordre- eller pakkenummer.'],
  ],
  fi: [
    ['Miten löydän tuotteen?', 'Hae avainsanalla, Weidian-linkillä tai tuotetunnuksella. Jos sinulla on kuva, käytä kuvahakua. Tarkista vaihtoehto ja saatavuus Pikobuysta.'],
    ['Mitä kaksi maksua kattavat?', 'Maksa ensin ostotilaus. Kansainvälinen toimitus maksetaan, kun olet luonut paketin ja valinnut reitin.'],
    ['Mistä löydän tilaukseni tarkastuskuvat?', 'Avaa tilaus Pikobuyssa, kun tuote on saapunut varastoon. Tarkista väri, määrä, merkinnät ja saatavilla olevat mitat.'],
    ['Miten arvioin toimitushinnan?', 'Anna kohdemaa, tavaralaji, pakattu paino ja mitat. Tarkista sen jälkeen todelliselle paketille saatavan reitin hinta.'],
    ['Milloin seuranta tulee näkyviin?', 'Pikobuyn oppaan mukaan seuranta on käytettävissä kolmen päivän kuluessa lähettämisestä. Katso toimituspäivitykset kuljetusyhtiöltä.'],
    ['Milloin palautusaika alkaa?', 'Kelpoisilla tuotteilla 120 tuntia alkaa varastoon kirjaamista seuraavasta tunnista. Tee hakemus tilaukselta ja tarkista myyjän ehdot.'],
    ['Kuka auttaa tilauksen tai hyvityksen kanssa?', 'Ota yhteyttä Pikobuyn viralliseen tukeen ja ilmoita tilaus- tai pakettinumero.'],
  ],
  cs: [
    ['Jak najdu produkt?', 'Hledejte podle klíčového slova, odkazu Weidian nebo ID. Máte-li fotku, použijte vyhledávání obrázkem. Na Pikobuy ověřte variantu a dostupnost.'],
    ['Co pokrývají dvě platby?', 'Nejprve zaplatíte nákupní objednávku. Mezinárodní dopravu zaplatíte po vytvoření balíku a výběru trasy.'],
    ['Kde najdu kontrolní fotky objednávky?', 'Po přijetí do skladu otevřete objednávku v Pikobuy. Ověřte barvu, počet kusů, štítky a dostupné rozměry.'],
    ['Jak odhadnu cenu dopravy?', 'Zadejte destinaci, druh zboží, hmotnost a rozměry zabaleného balíku. Ověřte cenu dostupné trasy pro skutečný balík.'],
    ['Kdy se objeví sledování?', 'Podle průvodce Pikobuy je dohledatelné do tří dnů od odeslání. Další průběh doručení sledujte u dopravce.'],
    ['Kdy začíná lhůta pro vrácení?', 'U způsobilého zboží se 120 hodin počítá od další hodiny po naskladnění. Žádost podejte v objednávce a ověřte podmínky prodejce.'],
    ['Kdo řeší objednávku nebo refundaci?', 'Kontaktujte oficiální podporu Pikobuy a přiložte číslo objednávky nebo balíku.'],
  ],
  ro: [
    ['Cum găsesc un produs?', 'Caută după cuvânt-cheie, link Weidian sau ID. Dacă ai o fotografie, folosește căutarea după imagine. Verifică varianta și stocul în Pikobuy.'],
    ['Ce acoperă cele două plăți?', 'Plătești mai întâi comanda de achiziție. Transportul internațional se plătește după crearea coletului și alegerea rutei.'],
    ['Unde văd fotografiile QC ale comenzii?', 'După recepția la depozit, deschide comanda în Pikobuy. Verifică culoarea, cantitatea, etichetele și măsurătorile disponibile.'],
    ['Cum estimez transportul?', 'Introdu destinația, tipul de produs, greutatea și dimensiunile coletului ambalat. Verifică tariful pentru ruta disponibilă coletului real.'],
    ['Când apare urmărirea?', 'Ghidul Pikobuy spune că urmărirea este disponibilă în trei zile de la expediere. Verifică apoi actualizările transportatorului.'],
    ['Când începe termenul de retur?', 'Pentru produsele eligibile, cele 120 de ore încep de la ora următoare recepției la depozit. Trimite cererea din comandă și verifică regulile vânzătorului.'],
    ['Cine mă ajută cu o comandă sau rambursare?', 'Contactează asistența oficială Pikobuy și include numărul comenzii sau coletului.'],
  ],
  hu: [
    ['Hogyan találok meg egy terméket?', 'Keress kulcsszó, Weidian-link vagy termékazonosító alapján. Fotó esetén használd a képkeresést. Ellenőrizd a változatot és a készletet a Pikobuyon.'],
    ['Mit fedez a két fizetés?', 'Először a vásárlási rendelést fizeted ki. A nemzetközi szállítást a csomag létrehozása és az útvonal kiválasztása után fizeted.'],
    ['Hol látom a rendelésem ellenőrző fotóit?', 'A raktári átvétel után nyisd meg a rendelést a Pikobuyon. Nézd meg a színt, mennyiséget, címkéket és megadott méreteket.'],
    ['Hogyan becsülöm meg a szállítási díjat?', 'Add meg a célállomást, az áru típusát, a csomagolt súlyt és a méreteket. Nézd meg az elérhető útvonal díját a tényleges csomaghoz.'],
    ['Mikor jelenik meg a nyomkövetés?', 'A Pikobuy útmutatója szerint a feladást követő három napon belül. A kézbesítés további állapotát a futárnál ellenőrizd.'],
    ['Mikor indul a visszaküldési határidő?', 'A jogosult áruknál a raktárba vételt követő órától számít a 120 óra. A rendelésből add be a kérelmet, és ellenőrizd az eladó feltételeit.'],
    ['Ki segít rendelés vagy visszatérítés esetén?', 'Fordulj a Pikobuy hivatalos ügyfélszolgálatához a rendelés vagy csomag számával.'],
  ],
  el: [
    ['Πώς βρίσκω ένα προϊόν;', 'Αναζήτησε με λέξη-κλειδί, σύνδεσμο Weidian ή κωδικό προϊόντος. Αν έχεις φωτογραφία, χρησιμοποίησε την αναζήτηση με εικόνα. Έλεγξε την επιλογή και το απόθεμα στο Pikobuy.'],
    ['Τι καλύπτουν οι δύο πληρωμές;', 'Πληρώνεις πρώτα την παραγγελία αγοράς. Πληρώνεις τη διεθνή μεταφορά αφού δημιουργήσεις το δέμα και επιλέξεις διαδρομή.'],
    ['Πού βλέπω τις φωτογραφίες ελέγχου της παραγγελίας;', 'Μετά την παραλαβή στην αποθήκη, άνοιξε την παραγγελία στο Pikobuy. Έλεγξε χρώμα, ποσότητα, ετικέτες και διαθέσιμες μετρήσεις.'],
    ['Πώς υπολογίζω τα μεταφορικά;', 'Καταχώρισε προορισμό, τύπο προϊόντος, βάρος και διαστάσεις του συσκευασμένου δέματος. Έλεγξε τη χρέωση της διαθέσιμης διαδρομής για το πραγματικό δέμα.'],
    ['Πότε εμφανίζεται η παρακολούθηση;', 'Ο οδηγός Pikobuy αναφέρει ότι εμφανίζεται μέσα σε τρεις ημέρες από την αποστολή. Παρακολούθησε την παράδοση από τον μεταφορέα.'],
    ['Πότε αρχίζει η προθεσμία επιστροφής;', 'Για επιλέξιμα προϊόντα, οι 120 ώρες υπολογίζονται από την επόμενη ώρα μετά την παραλαβή στην αποθήκη. Κάνε αίτηση από την παραγγελία και έλεγξε τους όρους του πωλητή.'],
    ['Ποιος βοηθά με παραγγελία ή επιστροφή χρημάτων;', 'Επικοινώνησε με την επίσημη υποστήριξη Pikobuy και δώσε τον αριθμό παραγγελίας ή δέματος.'],
  ],
};

function existingFaqGroups(lang: Language): FaqGroup[] {
  if (lang === 'en') return english;
  if (lang === 'zh') return chinese;
  const t = labels(lang);
  const groupTitles = [t.catalog, t.qc, t.shipping, t.faq];
  const extras = extraFaqTranslations[lang].split('\n').map(row => row.split('|'));
  let index = 0;
  let extraIndex = 0;
  return english.map(({questions},group) => ({
    title: groupTitles[group],
    questions: questions.map(([, , source]) => {
      const translatedIndex = coreQuestions.indexOf(index++);
      const [question, answer] = translatedIndex >= 0 ? translated[lang][translatedIndex] : extras[extraIndex++];
      return [question, answer, source];
    }),
  }));
}

export function faqGroups(lang: Language): FaqGroup[] {
  const [ordering, warehouse, shipping, returns] = existingFaqGroups(lang);
  const updates = platformFaqUpdates[lang].split('\n').map(row => row.split('|'));
  const [[packaging, packagingAnswer], [damage, damageAnswer]] = updates;
  return [
    ordering,
    {...warehouse, questions:[...warehouse.questions, [damage, damageAnswer, 'returns']]},
    {...shipping, questions:[...shipping.questions, [packaging, packagingAnswer, 'guide']]},
    returns,
  ];
}
