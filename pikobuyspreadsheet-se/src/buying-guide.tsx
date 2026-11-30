import { useEffect, useState, useSyncExternalStore } from "react";
import { getCopy, getExtra, localPath } from "./i18n";
import { getLocalizedFaq, getLocalizedContent } from "./localized-content";
import { getShippingCopy } from "./shipping-copy";
import { imageSearchCopy } from "./image-search-copy";
import { getProductDetailCopy } from "./product-detail-copy";

const officialGuide = "https://www.pikobuy.com/guide";
const estimator = "https://www.pikobuy.com/shipping-cost";

const steps: Record<string, string> = {
  en: "Find an item on the spreadsheet|Check the listing and open PikoBuy|Choose options and pay for the item|Review the warehouse inspection|Estimate shipping to your country|Submit and pay for the parcel|Track delivery",
  sv: "Hitta en vara i katalogen|Kontrollera annonsen och öppna PikoBuy|Välj variant och betala varan|Granska lagerkontrollen|Beräkna frakt till ditt land|Skicka in och betala paketet|Spåra leveransen",
  de: "Artikel im Katalog finden|Angebot prüfen und PikoBuy öffnen|Variante auswählen und Artikel bezahlen|Lagerprüfung ansehen|Versandkosten ins Zielland schätzen|Paket anmelden und bezahlen|Lieferung verfolgen",
  fr: "Trouver un article dans le catalogue|Vérifier l’annonce et ouvrir PikoBuy|Choisir la variante et payer l’article|Examiner le contrôle en entrepôt|Estimer la livraison vers votre pays|Soumettre et payer le colis|Suivre la livraison",
  es: "Busca un artículo en el catálogo|Revisa el anuncio y abre PikoBuy|Elige la variante y paga el artículo|Revisa la inspección del almacén|Estima el envío a tu país|Envía la solicitud y paga el paquete|Sigue la entrega",
  it: "Trova un articolo nel catalogo|Verifica l’inserzione e apri PikoBuy|Scegli la variante e paga l’articolo|Controlla l’ispezione in magazzino|Stima la spedizione nel tuo paese|Invia e paga il pacco|Segui la consegna",
  nl: "Zoek een artikel in de catalogus|Controleer de aanbieding en open PikoBuy|Kies een variant en betaal het artikel|Bekijk de magazijncontrole|Schat de verzendkosten naar je land|Meld het pakket aan en betaal|Volg de levering",
  pl: "Znajdź produkt w katalogu|Sprawdź ofertę i otwórz PikoBuy|Wybierz wariant i zapłać za produkt|Sprawdź kontrolę magazynową|Oszacuj wysyłkę do swojego kraju|Zgłoś i opłać paczkę|Śledź dostawę",
  pt: "Encontre um artigo no catálogo|Verifique o anúncio e abra o PikoBuy|Escolha a variante e pague o artigo|Confira a inspeção no armazém|Estime o envio para o seu país|Submeta e pague a encomenda|Acompanhe a entrega",
  da: "Find en vare i kataloget|Tjek annoncen, og åbn PikoBuy|Vælg variant, og betal for varen|Se lagerkontrollen|Beregn fragt til dit land|Indsend og betal pakken|Følg leveringen",
  nb: "Finn en vare i katalogen|Sjekk annonsen og åpne PikoBuy|Velg variant og betal varen|Se lagerkontrollen|Beregn frakt til landet ditt|Send inn og betal for pakken|Spor leveringen",
  fi: "Etsi tuote luettelosta|Tarkista ilmoitus ja avaa PikoBuy|Valitse vaihtoehto ja maksa tuote|Tarkista varastotarkastus|Arvioi toimitus maahasi|Lähetä pakettipyyntö ja maksa|Seuraa toimitusta",
  cs: "Najděte zboží v katalogu|Zkontrolujte nabídku a otevřete PikoBuy|Vyberte variantu a zaplaťte zboží|Prohlédněte skladovou kontrolu|Odhadněte cenu dopravy do své země|Odešlete požadavek a zaplaťte zásilku|Sledujte doručení",
  ro: "Găsește un articol în catalog|Verifică oferta și deschide PikoBuy|Alege varianta și plătește articolul|Verifică inspecția din depozit|Estimează transportul spre țara ta|Trimite cererea și plătește coletul|Urmărește livrarea",
  hu: "Keress terméket a katalógusban|Ellenőrizd az ajánlatot és nyisd meg a PikoBuyt|Válassz változatot és fizess a termékért|Nézd át a raktári ellenőrzést|Becsüld meg a szállítást az országodba|Add le és fizesd ki a csomagküldést|Kövesd a szállítást",
  el: "Βρες προϊόν στον κατάλογο|Έλεγξε την καταχώριση και άνοιξε το PikoBuy|Διάλεξε παραλλαγή και πλήρωσε το προϊόν|Έλεγξε την επιθεώρηση αποθήκης|Υπολόγισε τα μεταφορικά προς τη χώρα σου|Υπόβαλε και πλήρωσε το δέμα|Παρακολούθησε την παράδοση",
  bg: "Намерете артикул в каталога|Проверете офертата и отворете PikoBuy|Изберете вариант и платете артикула|Прегледайте складовата проверка|Изчислете доставката до вашата държава|Заявете и платете пратката|Проследете доставката",
  hr: "Pronađite artikl u katalogu|Provjerite oglas i otvorite PikoBuy|Odaberite varijantu i platite artikl|Pregledajte skladišnu kontrolu|Procijenite dostavu u svoju državu|Podnesite zahtjev i platite paket|Pratite dostavu",
  sk: "Nájdite položku v katalógu|Skontrolujte ponuku a otvorte PikoBuy|Vyberte variant a zaplaťte tovar|Pozrite si kontrolu v sklade|Odhadnite dopravu do svojej krajiny|Podajte žiadosť a zaplaťte balík|Sledujte doručenie",
  sl: "Poiščite izdelek v katalogu|Preverite ponudbo in odprite PikoBuy|Izberite različico in plačajte izdelek|Preglejte skladiščni pregled|Ocenite dostavo v svojo državo|Oddajte zahtevek in plačajte paket|Spremljajte dostavo",
  et: "Leia toode kataloogist|Kontrolli pakkumist ja ava PikoBuy|Vali variant ja maksa toote eest|Vaata laokontrolli|Hinda saatmist oma riiki|Esita pakitaotlus ja maksa|Jälgi kohaletoimetamist",
  lt: "Raskite prekę kataloge|Patikrinkite skelbimą ir atverkite PikoBuy|Pasirinkite variantą ir sumokėkite už prekę|Peržiūrėkite sandėlio patikrą|Įvertinkite siuntimą į savo šalį|Pateikite siuntos užsakymą ir sumokėkite|Sekite pristatymą",
};

type Markers = readonly (readonly [number, number])[];

const officialFigures = [
  ["official-step-3.jpg", [[49, 20], [26, 69]]],
  ["official-step-4.jpg", [[47, 85]]],
  ["official-estimator.jpg", [[94, 27], [94, 49], [22, 71]]],
  ["official-step-5.jpg", [[44, 45], [44, 78]]],
  ["official-step-6.jpg", [[64, 46]]],
] as const;

const compactGuideQuery = "(max-width: 760px)";

function subscribeToCompactGuide(update: () => void) {
  const query = window.matchMedia(compactGuideQuery);
  query.addEventListener("change", update);
  return () => query.removeEventListener("change", update);
}

function readStep() {
  const match = /^#step-([1-7])$/.exec(location.hash);
  return match ? Number(match[1]) - 1 : 0;
}

export function BuyingGuide({locale}: {locale: string}) {
  const copy = getCopy(locale), extra = getExtra(locale);
  const titles = (steps[locale.split("-")[0]] ?? steps.en).split("|");
  const facts = getLocalizedFaq(locale, extra.independent);
  const localized = getLocalizedContent(locale);
  const shipping = getShippingCopy(locale);
  const paragraphs = [
    facts[1].answer, facts[0].answer, facts[3].answer, facts[4].answer,
    shipping.calloutBody, facts[2].answer, facts[8].answer,
  ];
  let heading = copy.workflow;
  let intro = extra.workflowIntro;
  if (locale === "en-US") {
    heading = "How to buy with PikoBuy";
    intro = "Find a product on this site, then follow the order, warehouse inspection, shipping and tracking steps in PikoBuy.";
    paragraphs.splice(0, 7,
      "Enter a product name, Weidian ID or seller URL. Select Search, then open the matching product card. If you only have a photo, use Image Search.",
      "Compare the seller photos and select the style and size if available. Open the same listing with Buy on PikoBuy and confirm both choices there.",
      "On PikoBuy, confirm the variant, size and quantity. Check the product price and domestic shipping charge before paying for the order.",
      "When the item reaches the warehouse, open the PikoBuy QC photos. Compare color, labels, measurements and quantity before submitting the parcel.",
      "Open the shipping calculator. Enter the delivery country, item type and packed weight and dimensions to compare available routes.",
      "Select the warehouse items to ship, enter the delivery address, and confirm the route and packaging. Review the international shipping charge before paying.",
      "After dispatch, open your parcel in PikoBuy to find its tracking number. Follow the carrier updates through delivery.",
    );
  }
  if (locale === "sv-SE") {
    heading = "Så handlar du med PikoBuy";
    intro = "Hitta varan här och följ sedan stegen för beställning, lagerkontroll, frakt och spårning hos PikoBuy.";
    paragraphs.splice(0, 7,
      "Sök på produktnamn, Weidian-ID eller säljarens länk. Öppna rätt produktkort. Om du bara har en bild kan du använda bildsökningen.",
      "Jämför säljarens bilder och välj variant och storlek om de finns. Öppna samma annons via Köp via PikoBuy och bekräfta båda valen där.",
      "Bekräfta variant, storlek och antal hos PikoBuy. Kontrollera priset och den inhemska frakten innan du betalar beställningen.",
      "Öppna PikoBuys QC-bilder när varan har kommit till lagret. Jämför färg, etiketter, mått och antal innan du skickar in paketet.",
      "Öppna fraktkalkylatorn. Välj mottagarland och produkttyp, och ange paketets vikt och mått för att jämföra tillgängliga fraktsätt.",
      "Välj vilka lagervaror som ska skickas. Ange leveransadress och bekräfta fraktsätt och emballage. Kontrollera den internationella fraktkostnaden före betalning.",
      "Öppna paketet hos PikoBuy efter avsändning för att hitta spårningsnumret. Följ transportörens uppdateringar fram till leverans.",
    );
  }
  const itemPage = localPath(locale, "product/271");
  const resultPage = localPath(locale, "products") + "?q=7672372225";
  const images = imageSearchCopy(locale);
  const product = getProductDetailCopy(locale);
  const compact = useSyncExternalStore(subscribeToCompactGuide,
    () => window.matchMedia(compactGuideQuery).matches, () => false);
  const [activeStep, setActiveStep] = useState<number | null>(readStep);

  useEffect(() => {
    if (/^#step-[1-7]$/.test(location.hash)) document.getElementById(location.hash.slice(1))?.scrollIntoView();
    function followHash() {
      setActiveStep(readStep());
    }
    window.addEventListener("hashchange", followHash);
    return () => window.removeEventListener("hashchange", followHash);
  }, []);

  useEffect(() => {
    if (compact) return;
    const sections = [...document.querySelectorAll<HTMLElement>(".guide-steps > .buy-step")];
    const siteHeader = document.querySelector(".site-header");
    let frame: number | null = null;

    function updateActiveStep() {
      frame = null;
      const readingLine = Math.max(145, (siteHeader?.getBoundingClientRect().bottom ?? 0) + 48);
      let current = 0;
      for (let i = 1; i < sections.length; i++) {
        if (sections[i].getBoundingClientRect().top > readingLine) break;
        current = i;
      }
      if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2) {
        current = sections.length - 1;
      }
      setActiveStep(current);
    }

    function scheduleUpdate() {
      if (frame === null) frame = window.requestAnimationFrame(updateActiveStep);
    }

    window.addEventListener("scroll", scheduleUpdate, {passive: true});
    window.addEventListener("resize", scheduleUpdate);
    const observer = new ResizeObserver(scheduleUpdate);
    sections.forEach(section => observer.observe(section));
    scheduleUpdate();
    return () => {
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
      observer.disconnect();
      if (frame !== null) window.cancelAnimationFrame(frame);
    };
  }, [compact]);

  return <section className="buying-guide">
    <div className="guide-intro">
      <h1>{heading}</h1>
      <p>{intro}</p>
    </div>
    <div className="guide-layout">
      <nav className="guide-navigation" aria-label={heading}>
        <ol className="guide-index">{titles.map((title, i) => <li key={title}>
          <a href={`#step-${i + 1}`} aria-current={activeStep === i ? "step" : undefined}
            onClick={() => setActiveStep(i)}>
            <span className="guide-step-number" aria-hidden="true">{i + 1}</span>
            <span className="guide-index-title">{title}</span>
          </a>
        </li>)}</ol>
      </nav>
      <div className="guide-steps">{titles.map((title, i) => {
        const official = officialFigures[i - 2];
        const open = !compact || activeStep === i;
        const bodyId = `guide-body-${i + 1}`;
        return <section className="buy-step" id={`step-${i + 1}`} key={title}>
          <h2>
            {compact ? <button type="button" aria-expanded={open} aria-controls={bodyId}
              onClick={() => setActiveStep(open ? null : i)}>
              <span className="guide-step-number" aria-hidden="true">{i + 1}</span>
              <span>{title}</span>
              <span className="guide-toggle-icon" aria-hidden="true">{open ? "−" : "+"}</span>
            </button> : <>
              <span className="guide-step-number" aria-hidden="true">{i + 1}</span>{title}
            </>}
          </h2>
          <div id={bodyId} className="guide-step-body" hidden={!open}>
            <p>{paragraphs[i]}</p>
            {i === 0 && <>
              <div className="guide-search-example">
                <GuideFigure file="se-search.png" title={extra.searchButton} markers={[[97, 50]]}
                  source={localPath(locale)} sourceName="pikobuyspreadsheet.se" width={632}/>
                <GuideFigure file="se-result.png" title={extra.productDetails} markers={[[91, 84]]}
                  source={resultPage} sourceName="pikobuyspreadsheet.se" width={295}/>
              </div>
              <div className="guide-image-search-example">
                <h3>{images.title}</h3>
                <p>{images.drop} · {images.formats}</p>
                <GuideFigure file="se-image-search.png" title={images.upload} markers={[[63, 42]]}
                  source={localPath(locale, "image-search")} sourceName="pikobuyspreadsheet.se"/>
              </div>
            </>}
            {i === 1 && <GuideFigure file="se-options.png"
              title={`${product.style} · ${product.size} · ${product.buy}`} markers={[[20, 50], [67, 81], [91, 32]]}
              source={itemPage} sourceName="pikobuyspreadsheet.se" width={558}/>}
            {official && <GuideFigure file={official[0]} title={title} markers={official[1]}
              source={i === 4 ? estimator : officialGuide} sourceName={`PikoBuy · ${localized.guide}`}/>}
          </div>
        </section>;
      })}</div>
    </div>
  </section>;
}

function GuideFigure({file, title, markers, source, sourceName, width}: {
  file: string; title: string; markers: Markers; source: string; sourceName: string; width?: number;
}) {
  const image = `/guide/${file}`;
  return <figure style={{maxWidth: width}}>
    <a className="guide-image" href={image} target="_blank" rel="noopener">
      <img src={image} alt={title} loading="lazy"/>
      {markers.map(([left, top]) => <span key={`${left}:${top}`} className="guide-marker"
        style={{left: `${left}%`, top: `${top}%`}} aria-hidden="true">←</span>)}
    </a>
    <figcaption>{title} · <a href={source}>{sourceName}</a></figcaption>
  </figure>;
}
