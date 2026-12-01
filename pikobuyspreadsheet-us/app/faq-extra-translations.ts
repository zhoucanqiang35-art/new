import type { Language } from './catalog-language';

// Photo search, stock, extra QC, consolidation, route prices, stalled tracking,
// return exclusions, change-of-mind fees and forwarding.
export const extraFaqTranslations: Record<Exclude<Language, 'en' | 'zh'>, string> = {
  de: `Wie suche ich per Foto?|Lade ein klares Produktfoto in der Bildersuche hoch und vergleiche die Ergebnisse mit dem Angebot.
Was passiert bei fehlendem Bestand?|Laut Pikobuy werden nicht lieferbare Bestellungen erstattet. Prüfe den Status im Auftrag.
Kann ich weitere Prüffotos anfordern?|Zusätzliche Detailfotos sind gegen Gebühr erhältlich. Gib den gewünschten Ausschnitt an.
Kann ich Bestellungen zusammenfassen?|Waren mehrerer Verkäufer können im Lager zu einem Paket zusammengefasst werden.
Warum unterscheiden sich die Versandpreise?|Routen haben unterschiedliche Tarife, Laufzeiten und Warenbeschränkungen.
Was tun, wenn das Tracking stehen bleibt?|Prüfe den Zustellerstatus und melde Auffälligkeiten mit der Paketnummer beim Support.
Welche Artikel sind vom Umtausch ausgeschlossen?|Prüfe die Regeln für Sonderanfertigungen, Unterwäsche, Lebensmittel und geöffnete Siegel.
Was kostet eine Rückgabe aus persönlichen Gründen?|Die Richtlinie nennt Rückversand, ursprünglichen Versand und 5 RMB Servicegebühr.
Wer hilft bei selbst weitergeleiteten Waren?|Wende dich an Verkäufer oder Absender. Pikobuy kann den Rückversand unterstützen.`,
  fr: `Comment chercher par photo ?|Importez une photo nette et comparez les résultats à l’annonce d’origine.
Que faire si l’article est épuisé ?|Pikobuy annonce un remboursement en cas de rupture. Vérifiez le statut de la commande.
Peut-on demander d’autres photos QC ?|Des photos détaillées supplémentaires sont payantes. Précisez la vue souhaitée.
Puis-je regrouper plusieurs commandes ?|Les articles de plusieurs vendeurs peuvent être réunis à l’entrepôt dans un colis.
Pourquoi les frais varient-ils selon le trajet ?|Les tarifs, délais et restrictions varient selon la ligne choisie.
Que faire si le suivi ne bouge plus ?|Vérifiez les données du transporteur et signalez le problème avec le numéro du colis.
Quels articles sont exclus du retour ?|Vérifiez les règles pour les articles personnalisés, sous-vêtements, aliments et produits descellés.
Quels frais pour un retour par convenance ?|La politique indique le port retour, le port initial et 5 RMB de frais de service.
Qui aide pour un achat réexpédié par mes soins ?|Adressez-vous au vendeur ou à l’expéditeur. Pikobuy peut aider à renvoyer l’article.`,
  es: `¿Cómo busco con una foto?|Sube una imagen clara y compara los resultados con el anuncio original.
¿Qué pasa si no hay existencias?|Pikobuy indica que reembolsa los pedidos agotados. Comprueba el estado del pedido.
¿Puedo pedir más fotos QC?|Las fotos adicionales son de pago. Indica qué vista necesitas.
¿Puedo agrupar varios pedidos?|Los artículos de distintos vendedores pueden unirse en un paquete en el almacén.
¿Por qué cambian las tarifas según la ruta?|Cada ruta tiene sus propias tarifas, tiempos y restricciones.
¿Qué hago si no se actualiza el seguimiento?|Comprueba el estado con el transportista e informa a Pikobuy con el número de paquete.
¿Qué artículos pueden quedar excluidos del retorno?|Revisa las reglas sobre productos personalizados, ropa íntima, comida y envases abiertos.
¿Qué cuesta devolver un artículo por decisión personal?|La política indica el porte de vuelta, el envío inicial y una tarifa de 5 RMB.
¿Quién atiende una compra que reenvié por mi cuenta?|Contacta al vendedor o remitente. Pikobuy puede ayudar con el envío de vuelta.`,
  it: `Come cerco con una foto?|Carica una foto nitida e confronta i risultati con l’inserzione originale.
Cosa succede se il prodotto è esaurito?|Pikobuy prevede il rimborso degli ordini esauriti. Controlla lo stato dell’ordine.
Posso chiedere altre foto QC?|Le foto dettagliate aggiuntive sono a pagamento. Indica l’angolazione utile.
Posso riunire più ordini?|I prodotti di venditori diversi possono essere riuniti in un pacco in magazzino.
Perché le rotte hanno costi diversi?|Tariffe, tempi e restrizioni dipendono dalla rotta.
Cosa faccio se il tracciamento si ferma?|Controlla il corriere e segnala il problema al supporto con il numero del pacco.
Quali articoli possono essere esclusi dal reso?|Controlla le regole per articoli personalizzati, intimo, alimenti e prodotti aperti.
Quanto costa un reso per ripensamento?|La politica indica spedizione di ritorno, spedizione iniziale e 5 RMB di servizio.
Chi assiste per gli articoli inoltrati personalmente?|Rivolgiti al venditore o al mittente. Pikobuy può aiutare a rispedire il prodotto.`,
  pt: `Como faço uma pesquisa por foto?|Carregue uma foto nítida e compare os resultados com o anúncio original.
O que acontece se o artigo estiver esgotado?|A Pikobuy prevê o reembolso de encomendas sem stock. Consulte o estado da encomenda.
Posso pedir mais fotos QC?|Fotos detalhadas adicionais são pagas. Indique o ângulo que precisa.
Posso juntar várias encomendas?|Artigos de vendedores diferentes podem ser reunidos num volume no armazém.
Porque variam os preços de envio?|As tarifas, prazos e restrições variam por rota.
O que faço se o seguimento parar?|Consulte a transportadora e comunique o problema com o número do volume.
Que artigos podem ser excluídos da devolução?|Veja as regras para artigos personalizados, roupa íntima, alimentos e produtos abertos.
Quanto custa devolver por mudar de ideias?|A política indica portes de devolução, portes iniciais e taxa de serviço de 5 RMB.
Quem trata uma compra que reencaminhei?|Contacte o vendedor ou remetente. A Pikobuy pode ajudar a devolver o artigo.`,
  nl: `Hoe zoek ik met een foto?|Upload een scherpe foto en vergelijk de resultaten met de originele advertentie.
Wat gebeurt er als het artikel uitverkocht is?|Pikobuy meldt dat uitverkochte bestellingen worden terugbetaald. Controleer de bestelstatus.
Kan ik extra controlefoto’s aanvragen?|Extra detailfoto’s zijn tegen betaling beschikbaar. Geef aan welke weergave je nodig hebt.
Kan ik bestellingen samenvoegen?|Artikelen van verschillende verkopers kunnen in het magazijn in één pakket.
Waarom hebben routes andere tarieven?|Tarieven, levertijden en beperkingen verschillen per route.
Wat als tracking niet meer wijzigt?|Controleer de vervoerder en meld het probleem met het pakketnummer.
Welke artikelen kunnen van retour worden uitgesloten?|Controleer de regels voor maatwerk, ondergoed, voedsel en geopende verzegelingen.
Wat kost retourneren wegens bedenking?|De regeling noemt retourkosten, oorspronkelijke verzendkosten en 5 RMB servicekosten.
Wie helpt bij zelf doorgestuurde artikelen?|Benader de verkoper of afzender. Pikobuy kan helpen met terugsturen.`,
  pl: `Jak wyszukać produkt zdjęciem?|Prześlij wyraźne zdjęcie i porównaj wyniki z oryginalną ofertą.
Co w razie braku towaru?|Pikobuy zapowiada zwrot środków za zamówienia bez towaru. Sprawdź status zamówienia.
Czy mogę poprosić o dodatkowe zdjęcia QC?|Dodatkowe zdjęcia są płatne. Wskaż potrzebne ujęcie.
Czy mogę połączyć zamówienia?|Towary od różnych sprzedawców można połączyć w magazynie w jedną paczkę.
Dlaczego stawki wysyłki są różne?|Trasy mają różne ceny, terminy i ograniczenia.
Co zrobić, gdy śledzenie się zatrzyma?|Sprawdź informacje przewoźnika i zgłoś problem z numerem paczki.
Jakie towary mogą nie podlegać zwrotowi?|Sprawdź zasady dotyczące personalizacji, bielizny, żywności i otwartych opakowań.
Ile kosztuje zwrot po zmianie zdania?|Zasady wymieniają przesyłkę zwrotną, wysyłkę pierwotną i opłatę 5 RMB.
Kto pomaga przy samodzielnie przekazanych zakupach?|Skontaktuj się ze sprzedawcą lub nadawcą. Pikobuy może pomóc odesłać towar.`,
  ja: `写真で検索するには？|画像検索に商品写真をアップロードし、元の出品内容と照合してください。
在庫切れの場合は？|Pikobuyの案内では返金対象です。注文の状況を確認してください。
検品写真を追加できますか？|詳しい写真を有料で依頼できます。確認したい角度を指定してください。
複数の注文をまとめられますか？|別々の販売者の商品を倉庫で一つの荷物にまとめられます。
配送ルートによって料金が違うのはなぜ？|ルートごとに料金、日数、商品制限が異なります。
追跡が更新されない場合は？|配送会社の情報を確認し、荷物番号を添えてサポートに連絡してください。
返品対象外の商品は？|特注品、下着、食品、封を開けた商品などの条件を確認してください。
自己都合返品にはいくらかかりますか？|規定には返送料、当初の送料、5人民元の手数料が記載されています。
自分で転送した商品の問い合わせ先は？|販売者か発送元に連絡してください。Pikobuyは返送を支援できます。`,
  ko: `사진으로 어떻게 찾나요?|선명한 사진을 이미지 검색에 올리고 결과를 원본 상품 페이지와 비교하세요.
품절이면 어떻게 되나요?|공식 안내에 따르면 품절 주문은 환불 대상입니다. 주문 상태를 확인하세요.
검수 사진을 더 요청할 수 있나요?|상세 사진을 유료로 요청할 수 있습니다. 필요한 각도를 지정하세요.
여러 주문을 합칠 수 있나요?|다른 판매자의 상품도 창고에서 한 소포로 합칠 수 있습니다.
배송 경로마다 요금이 왜 다른가요?|경로마다 요금, 소요 시간, 상품 제한이 다릅니다.
추적이 멈추면 어떻게 하나요?|운송사 기록을 확인하고 소포 번호를 첨부해 지원팀에 문의하세요.
어떤 상품은 반품이 제한되나요?|맞춤 상품, 속옷, 식품, 밀봉이 개봉된 상품의 조건을 확인하세요.
단순 변심 반품에는 어떤 비용이 드나요?|공식 정책에 반송비, 최초 배송비, 5위안 서비스 수수료가 명시되어 있습니다.
직접 구매해 보낸 상품의 사후 처리는 누가 하나요?|판매자나 발송인에게 문의하세요. Pikobuy는 반송을 도울 수 있습니다.`,
  ar: `كيف أبحث بصورة؟|ارفع صورة واضحة في البحث بالصور وقارن النتائج بالعرض الأصلي.
ماذا يحدث عند نفاد المخزون؟|يذكر Pikobuy أن الطلب غير المتاح يُرد ثمنه. تحقق من حالة الطلب.
هل يمكن طلب صور فحص إضافية؟|يمكن شراء صور تفصيلية إضافية. حدد الزاوية المطلوبة.
هل يمكن دمج مشتريات متعددة؟|يمكن للمستودع جمع مشتريات بائعين مختلفين في طرد واحد.
لماذا تختلف أسعار المسارات؟|تختلف التعرفة والمدة وقيود السلع من مسار إلى آخر.
ماذا أفعل إذا توقفت تحديثات التتبع؟|راجع شركة النقل ثم أبلغ الدعم برقم الطرد.
ما السلع التي قد تُستثنى من الإرجاع؟|راجع شروط السلع المخصصة والملابس الداخلية والأطعمة والمنتجات المفتوحة.
ما تكلفة الإرجاع بسبب تغيير الرأي؟|تذكر السياسة شحن الإرجاع والشحن الأصلي ورسماً قدره 5 يوانات.
مَن يساعد في مشتريات أرسلتها بنفسي إلى المستودع؟|تواصل مع البائع أو المرسل. يمكن لـPikobuy مساعدتك في إعادة الشحن.`,
  ru: `Как искать по фото?|Загрузите чёткое фото и сравните результаты с оригинальным объявлением.
Что будет, если товара нет в наличии?|Pikobuy указывает, что такие заказы возвращаются. Проверьте статус возврата в заказе.
Можно запросить дополнительные фото?|Подробные фото доступны за плату. Укажите необходимый ракурс.
Можно объединить заказы?|Товары разных продавцов можно объединить на складе в одну посылку.
Почему тарифы маршрутов различаются?|Стоимость, сроки и ограничения зависят от маршрута.
Что делать, если отслеживание не обновляется?|Проверьте данные перевозчика и сообщите номер посылки в поддержку.
Какие товары могут исключаться из возврата?|Проверьте правила для индивидуальных заказов, белья, продуктов питания и вскрытых товаров.
Сколько стоит возврат по личной причине?|В правилах указаны обратная доставка, исходная доставка и сбор 5 юаней.
Кто помогает с товарами, отправленными самостоятельно?|Обратитесь к продавцу или отправителю. Pikobuy может помочь с обратной отправкой.`,
  tr: `Fotoğrafla nasıl arama yaparım?|Net bir fotoğraf yükleyin ve sonuçları özgün ilanla karşılaştırın.
Ürün stokta yoksa ne olur?|Pikobuy stokta olmayan siparişlerin iade edileceğini belirtir. Sipariş durumunu kontrol edin.
Ek kontrol fotoğrafı isteyebilir miyim?|Ek ayrıntılı fotoğraflar ücretlidir. Gerekli açıyı belirtin.
Siparişleri birleştirebilir miyim?|Farklı satıcılardan gelen ürünler depoda tek pakette birleştirilebilir.
Kargo rotalarının fiyatı neden farklı?|Rotaya göre ücret, teslimat süresi ve ürün kısıtlamaları değişir.
Takip durursa ne yapmalıyım?|Taşıyıcıyı kontrol edin ve paket numarasıyla resmî desteğe başvurun.
Hangi ürünler iade dışında kalabilir?|Özel üretim, iç giyim, gıda ve mührü açılmış ürünlerin kurallarını kontrol edin.
Vazgeçtiğimde iade ücretleri nelerdir?|Politika, iade kargosu, ilk kargo ve 5 RMB hizmet ücretini listeler.
Kendim gönderdiğim ürünler için kime danışmalıyım?|Satıcıya veya göndericiye başvurun. Pikobuy geri göndermeye yardımcı olabilir.`,
  sv: `Hur söker jag med ett foto?|Ladda upp en tydlig bild och jämför resultaten med originalannonsen.
Vad händer om varan är slut?|Pikobuy beskriver återbetalning vid slut i lager. Kontrollera orderstatusen.
Kan jag få fler kontrollbilder?|Extra detaljbilder kostar. Ange vilken vinkel som behövs.
Kan jag slå ihop beställningar?|Varor från flera säljare kan packas i samma paket på lagret.
Varför skiljer sig fraktpriserna?|Rutter har olika priser, leveranstider och varubegränsningar.
Vad gör jag om spårningen stannar?|Kontrollera transportören och kontakta supporten med paketnumret.
Vilka varor kan undantas från retur?|Kontrollera villkoren för specialtillverkade varor, underkläder, livsmedel och brutna förseglingar.
Vad kostar en retur när jag ångrar mig?|Policyn anger returfrakt, ursprunglig frakt och en avgift på 5 RMB.
Vem hjälper om jag skickat varan själv?|Kontakta säljaren eller avsändaren. Pikobuy kan hjälpa till med returfrakten.`,
  da: `Hvordan søger jeg med et foto?|Upload et tydeligt billede og sammenlign resultaterne med den oprindelige annonce.
Hvad sker der, hvis varen er udsolgt?|Pikobuy beskriver tilbagebetaling ved udsolgte varer. Tjek ordrestatus.
Kan jeg bede om flere kontrolbilleder?|Ekstra detaljebilleder er mod betaling. Angiv den ønskede vinkel.
Kan jeg samle flere ordrer?|Varer fra forskellige sælgere kan samles i én pakke på lageret.
Hvorfor varierer fragtpriserne?|Ruter har forskellige priser, leveringstider og varebegrænsninger.
Hvad gør jeg, hvis sporingen stopper?|Tjek transportøren og kontakt supporten med pakkenummeret.
Hvilke varer kan være undtaget fra retur?|Tjek reglerne for specialvarer, undertøj, fødevarer og brudt forsegling.
Hvad koster retur ved fortrydelse?|Politikken angiver returfragt, oprindelig fragt og 5 RMB i servicegebyr.
Hvem hjælper med varer, jeg selv har sendt?|Kontakt sælger eller afsender. Pikobuy kan hjælpe med returforsendelsen.`,
  no: `Hvordan søker jeg med et bilde?|Last opp et tydelig bilde og sammenlign resultatene med originalannonsen.
Hva skjer hvis varen er utsolgt?|Pikobuy oppgir refusjon for utsolgte varer. Sjekk ordrestatusen.
Kan jeg be om flere kontrollbilder?|Detaljbilder kan kjøpes. Oppgi hvilken vinkel du trenger.
Kan jeg slå sammen bestillinger?|Varer fra ulike selgere kan samles i én pakke på lageret.
Hvorfor er fraktprisene forskjellige?|Ruter har forskjellige priser, leveringstider og varebegrensninger.
Hva gjør jeg hvis sporingen stopper?|Kontroller transportøren og kontakt support med pakkenummeret.
Hvilke varer kan være unntatt fra retur?|Sjekk reglene for spesialvarer, undertøy, mat og brutte forseglinger.
Hva koster retur hvis jeg ombestemmer meg?|Vilkårene oppgir returfrakt, opprinnelig frakt og 5 RMB i gebyr.
Hvem hjelper med varer jeg sendte selv?|Kontakt selgeren eller avsenderen. Pikobuy kan hjelpe med returforsendelsen.`,
  fi: `Miten haen kuvalla?|Lataa selkeä kuva ja vertaa tuloksia alkuperäiseen ilmoitukseen.
Mitä tapahtuu, jos tuote on loppu?|Pikobuyn mukaan loppuneen tuotteen tilaus hyvitetään. Tarkista tilauksen tila.
Voinko pyytää lisää tarkastuskuvia?|Lisäkuvia voi ostaa. Kerro, mitä kuvakulmaa tarvitset.
Voinko yhdistää tilauksia?|Eri myyjien tuotteet voidaan yhdistää varastossa yhdeksi paketiksi.
Miksi toimitusreittien hinnat eroavat?|Reiteillä on eri hinnat, toimitusajat ja tavararajoitukset.
Mitä teen, jos seuranta ei päivity?|Tarkista kuljetusyhtiön tiedot ja ilmoita pakettinumero tuelle.
Mitkä tuotteet voidaan rajata palautuksen ulkopuolelle?|Tarkista mittatilaustuotteiden, alusvaatteiden, elintarvikkeiden ja avattujen sinettien ehdot.
Mitä palautus maksaa, jos muutan mieleni?|Ehdoissa on mainittu palautusrahti, alkuperäinen rahti ja 5 RMB:n palvelumaksu.
Kuka auttaa itse lähettämissäni ostoissa?|Ota yhteyttä myyjään tai lähettäjään. Pikobuy voi auttaa palautuslähetyksessä.`,
  cs: `Jak vyhledám produkt z fotografie?|Nahrajte jasnou fotku a porovnejte výsledky s původní nabídkou.
Co když je produkt vyprodaný?|Pikobuy uvádí vrácení peněz za vyprodané objednávky. Ověřte stav objednávky.
Mohu požádat o další kontrolní fotky?|Podrobné fotky jsou placené. Uveďte potřebný úhel.
Mohu spojit více objednávek?|Zboží od různých prodejců lze ve skladu spojit do jednoho balíku.
Proč se ceny tras liší?|Trasy mají různé sazby, časy dodání a omezení zboží.
Co dělat, když se sledování neaktualizuje?|Ověřte stav u dopravce a kontaktujte podporu s číslem zásilky.
Které produkty mohou být vyloučeny z vrácení?|Ověřte pravidla pro zboží na míru, spodní prádlo, potraviny a otevřené pečetě.
Kolik stojí vrácení po změně rozhodnutí?|Podmínky uvádějí zpáteční dopravu, původní dopravu a poplatek 5 RMB.
Kdo pomůže u zboží, které jsem přeposlal sám?|Obraťte se na prodejce nebo odesílatele. Pikobuy může pomoci s odesláním zpět.`,
  ro: `Cum caut după fotografie?|Încarcă o fotografie clară și compară rezultatele cu anunțul original.
Ce se întâmplă dacă produsul nu mai este în stoc?|Pikobuy prevede rambursarea comenzilor fără stoc. Verifică starea comenzii.
Pot cere mai multe fotografii QC?|Fotografiile detaliate suplimentare sunt contra cost. Indică unghiul dorit.
Pot combina mai multe comenzi?|Articolele de la vânzători diferiți pot fi reunite într-un colet la depozit.
De ce diferă prețurile rutelor?|Tarifele, termenele și restricțiile depind de rută.
Ce fac dacă urmărirea nu se actualizează?|Verifică datele transportatorului și contactează asistența cu numărul coletului.
Ce produse pot fi excluse de la retur?|Verifică regulile pentru produse personalizate, lenjerie, alimente și sigilii deschise.
Cât costă returul dacă mă răzgândesc?|Politica enumeră transportul de retur, transportul inițial și un comision de 5 RMB.
Cine ajută pentru produse trimise personal la depozit?|Contactează vânzătorul sau expeditorul. Pikobuy poate ajuta cu expedierea înapoi.`,
  hu: `Hogyan keresek képpel?|Tölts fel éles képet, és hasonlítsd össze az eredményt az eredeti hirdetéssel.
Mi történik, ha nincs készleten?|A Pikobuy visszatérítést ír készlethiány esetére. Ellenőrizd a rendelés állapotát.
Kérhetek több ellenőrző fotót?|További részletfotók díj ellenében kérhetők. Add meg a szükséges nézetet.
Összevonhatok rendeléseket?|Különböző eladók termékei egy csomagba tehetők a raktárban.
Miért eltérő az útvonalak ára?|Az útvonalak díja, szállítási ideje és korlátozásai különböznek.
Mi a teendő, ha a nyomkövetés leáll?|Nézd meg a futár adatait, majd a csomagszámmal jelezd a problémát.
Mely termékek zárhatók ki a visszaküldésből?|Ellenőrizd az egyedi termékek, fehérneműk, élelmiszerek és felbontott csomagok szabályait.
Mennyibe kerül a visszaküldés, ha meggondoltam magam?|A szabályzat a visszaút, az eredeti szállítás és 5 RMB szolgáltatási díjat sorol fel.
Ki segít a saját magam által továbbított árunál?|Keresd az eladót vagy a feladót. A Pikobuy segíthet a visszaküldésben.`,
  el: `Πώς κάνω αναζήτηση με φωτογραφία;|Ανέβασε καθαρή φωτογραφία και σύγκρινε τα αποτελέσματα με την αρχική καταχώριση.
Τι γίνεται αν το προϊόν εξαντλήθηκε;|Το Pikobuy αναφέρει επιστροφή χρημάτων για παραγγελίες χωρίς απόθεμα. Έλεγξε την κατάσταση της παραγγελίας.
Μπορώ να ζητήσω επιπλέον φωτογραφίες QC;|Πρόσθετες λεπτομερείς φωτογραφίες διατίθενται με χρέωση. Ζήτησε τη συγκεκριμένη γωνία.
Μπορώ να συνδυάσω παραγγελίες;|Προϊόντα από διαφορετικούς πωλητές μπορούν να συσκευαστούν σε ένα δέμα στην αποθήκη.
Γιατί διαφέρουν οι χρεώσεις αποστολής;|Οι διαδρομές έχουν διαφορετικές τιμές, χρόνους και περιορισμούς.
Τι κάνω αν σταματήσουν οι ενημερώσεις;|Έλεγξε τον μεταφορέα και επικοινώνησε με την υποστήριξη με τον αριθμό δέματος.
Ποια προϊόντα μπορεί να εξαιρούνται από την επιστροφή;|Έλεγξε τους όρους για εξατομικευμένα προϊόντα, εσώρουχα, τρόφιμα και ανοιγμένες σφραγίδες.
Πόσο κοστίζει η επιστροφή αν αλλάξω γνώμη;|Η πολιτική αναφέρει μεταφορικά επιστροφής, αρχικά μεταφορικά και χρέωση 5 RMB.
Ποιος βοηθά για αγορές που προώθησα εγώ;|Επικοινώνησε με τον πωλητή ή τον αποστολέα. Το Pikobuy μπορεί να βοηθήσει στην επιστροφή.`,
};
