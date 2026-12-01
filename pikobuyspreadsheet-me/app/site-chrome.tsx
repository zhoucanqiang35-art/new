import Link from "next/link";
import { shoppingGuideLabel } from "./buying-steps";
import LanguageSwitcher from "./language-switcher";
import { labels, prefix, type Language } from "./catalog-language";

const chrome = {
  en: {home:"Home",categories:"Categories",details:"Product Details",works:"How It Works",shipping:"Shipping",checklist:"Checklist",faq:"FAQ",articles:"SEO Articles",explore:"Explore",guides:"Guides",notice:"Independent notice",tagline:"Independent research for clearer spreadsheet decisions.",legal:"This guide is not PikoBuy and does not process orders, payments, refunds or shipments.",homeLabel:"PikoBuy guide home",navLabel:"Primary navigation",languageLabel:"Choose language"},
  de: {home:"Startseite",categories:"Kategorien",details:"Produktdetails",works:"So funktioniert es",shipping:"Versand",checklist:"Checkliste",faq:"FAQ",articles:"SEO-Artikel",explore:"Entdecken",guides:"Ratgeber",notice:"Unabhängiger Hinweis",tagline:"Unabhängige Recherche für klarere Produktentscheidungen.",legal:"Dieser Ratgeber ist nicht PikoBuy und bearbeitet keine Bestellungen, Zahlungen, Erstattungen oder Sendungen.",homeLabel:"Startseite des PikoBuy-Ratgebers",navLabel:"Hauptnavigation",languageLabel:"Sprache wählen"},
  fr: {home:"Accueil",categories:"Catégories",details:"Détails produits",works:"Fonctionnement",shipping:"Livraison",checklist:"Liste de contrôle",faq:"FAQ",articles:"Articles SEO",explore:"Explorer",guides:"Guides",notice:"Avis indépendant",tagline:"Recherche indépendante pour des choix plus clairs.",legal:"Ce guide n’est pas PikoBuy et ne traite ni commandes, ni paiements, ni remboursements, ni expéditions.",homeLabel:"Accueil du guide PikoBuy",navLabel:"Navigation principale",languageLabel:"Choisir la langue"},
  es: {home:"Inicio",categories:"Categorías",details:"Detalles",works:"Cómo funciona",shipping:"Envío",checklist:"Lista de control",faq:"FAQ",articles:"Artículos SEO",explore:"Explorar",guides:"Guías",notice:"Aviso independiente",tagline:"Investigación independiente para decisiones más claras.",legal:"Esta guía no es PikoBuy y no gestiona pedidos, pagos, reembolsos ni envíos.",homeLabel:"Inicio de la guía PikoBuy",navLabel:"Navegación principal",languageLabel:"Elegir idioma"},
  it: {home:"Home",categories:"Categorie",details:"Dettagli prodotti",works:"Come funziona",shipping:"Spedizione",checklist:"Checklist",faq:"FAQ",articles:"Articoli SEO",explore:"Esplora",guides:"Guide",notice:"Avviso indipendente",tagline:"Ricerca indipendente per decisioni più chiare.",legal:"Questa guida non è PikoBuy e non gestisce ordini, pagamenti, rimborsi o spedizioni.",homeLabel:"Home della guida PikoBuy",navLabel:"Navigazione principale",languageLabel:"Scegli la lingua"},
  pt: {home:"Início",categories:"Categorias",details:"Detalhes dos produtos",works:"Como funciona",shipping:"Envio",checklist:"Lista de verificação",faq:"FAQ",articles:"Artigos SEO",explore:"Explorar",guides:"Guias",notice:"Aviso independente",tagline:"Pesquisa independente para decisões mais claras.",legal:"Este guia não é a PikoBuy e não processa pedidos, pagamentos, reembolsos ou envios.",homeLabel:"Início do guia PikoBuy",navLabel:"Navegação principal",languageLabel:"Escolher idioma"},
  nl: {home:"Start",categories:"Categorieën",details:"Productdetails",works:"Hoe het werkt",shipping:"Verzending",checklist:"Checklist",faq:"FAQ",articles:"SEO-artikelen",explore:"Ontdekken",guides:"Gidsen",notice:"Onafhankelijke melding",tagline:"Onafhankelijk onderzoek voor duidelijkere keuzes.",legal:"Deze gids is niet PikoBuy en verwerkt geen bestellingen, betalingen, terugbetalingen of zendingen.",homeLabel:"Startpagina van de PikoBuy-gids",navLabel:"Hoofdnavigatie",languageLabel:"Kies taal"},
  pl: {home:"Strona główna",categories:"Kategorie",details:"Szczegóły produktów",works:"Jak to działa",shipping:"Wysyłka",checklist:"Lista kontrolna",faq:"FAQ",articles:"Artykuły SEO",explore:"Odkrywaj",guides:"Poradniki",notice:"Niezależna informacja",tagline:"Niezależne badania dla lepszych decyzji.",legal:"Ten poradnik nie jest serwisem PikoBuy i nie obsługuje zamówień, płatności, zwrotów ani przesyłek.",homeLabel:"Strona główna poradnika PikoBuy",navLabel:"Główna nawigacja",languageLabel:"Wybierz język"},
};

type LocaleChrome = {
  languageLabel: string; navLabel: string; explore: string; guides: string;
  notice: string; tagline: string; legal: string;
};

const additionalChrome: Partial<Record<Language, LocaleChrome>> = Object.fromEntries(
  Object.entries({
    zh: "选择语言|主导航|浏览|指南|独立站点说明|为选购商品提供独立参考。|订单、付款、退款和包裹由 Pikobuy 官方处理。",
    ja: "言語を選択|メインナビゲーション|商品を探す|ガイド|独立サイトについて|商品選びに役立つ独立ガイド。|注文、支払い、返金、配送はPikobuy公式が取り扱います。",
    ko: "언어 선택|주 메뉴|둘러보기|가이드|독립 사이트 안내|상품 선택을 돕는 독립 가이드입니다.|주문, 결제, 환불, 배송은 Pikobuy 공식 사이트에서 처리합니다.",
    ar: "اختيار اللغة|التنقل الرئيسي|تصفح|الأدلة|عن الموقع المستقل|دليل مستقل يساعدك على اختيار المنتجات.|يدير موقع Pikobuy الرسمي الطلبات والمدفوعات والمبالغ المستردة والشحنات.",
    ru: "Выбрать язык|Основная навигация|Обзор|Руководства|О независимом сайте|Независимый гид по выбору товаров.|Заказы, оплату, возвраты и отправления обрабатывает официальный сервис Pikobuy.",
    tr: "Dil seç|Ana gezinme|Keşfet|Kılavuzlar|Bağımsız site hakkında|Ürün seçimine yardımcı olan bağımsız bir rehber.|Sipariş, ödeme, iade ve gönderileri Pikobuy’un resmî sitesi yönetir.",
    sv: "Välj språk|Huvudnavigering|Utforska|Guider|Om den oberoende sajten|En oberoende guide för att välja produkter.|Beställningar, betalningar, återbetalningar och leveranser hanteras av Pikobuy.",
    da: "Vælg sprog|Hovednavigation|Udforsk|Guider|Om det uafhængige websted|En uafhængig guide til at vælge produkter.|Ordrer, betalinger, tilbagebetalinger og forsendelser håndteres af Pikobuy.",
    no: "Velg språk|Hovednavigasjon|Utforsk|Guider|Om det uavhengige nettstedet|En uavhengig guide til å velge produkter.|Bestillinger, betalinger, refusjoner og forsendelser håndteres av Pikobuy.",
    fi: "Valitse kieli|Päävalikko|Tutustu|Oppaat|Tietoa riippumattomasta sivustosta|Riippumaton opas tuotteiden valintaan.|Tilaukset, maksut, palautukset ja lähetykset käsittelee Pikobuy.",
    cs: "Vybrat jazyk|Hlavní navigace|Prozkoumat|Průvodce|O nezávislém webu|Nezávislý průvodce výběrem produktů.|Objednávky, platby, refundace a zásilky řeší oficiální služba Pikobuy.",
    ro: "Alege limba|Navigare principală|Explorează|Ghiduri|Despre site-ul independent|Ghid independent pentru alegerea produselor.|Comenzile, plățile, rambursările și expedierile sunt gestionate de Pikobuy.",
    hu: "Nyelv kiválasztása|Fő navigáció|Felfedezés|Útmutatók|A független oldalról|Független útmutató a termékek kiválasztásához.|A rendeléseket, fizetéseket, visszatérítéseket és küldeményeket a Pikobuy kezeli.",
    el: "Επιλογή γλώσσας|Κύρια πλοήγηση|Εξερεύνηση|Οδηγοί|Σχετικά με τον ανεξάρτητο ιστότοπο|Ανεξάρτητος οδηγός επιλογής προϊόντων.|Το επίσημο Pikobuy διαχειρίζεται παραγγελίες, πληρωμές, επιστροφές χρημάτων και αποστολές.",
  }).map(([lang, row]) => {
    const [languageLabel, navLabel, explore, guides, notice, tagline, legal] = row.split("|");
    return [lang, {languageLabel, navLabel, explore, guides, notice, tagline, legal}];
  })
);

function chromeCopy(lang: Language) {
  return { ...chrome.en, ...chrome[lang as keyof typeof chrome], ...additionalChrome[lang], ...labels(lang) };
}

export function BrandLogo({lang="en"}:{lang?:Language}) {
  const home=lang === "en" ? "/" : `/${lang}`;
  return <Link href={home} className="logo-brand" aria-label={labels(lang).home}><img src="/pikobuy-logo.png" alt="PikoBuy" width="204" height="48" /></Link>;
}

export function SiteHeader({ lang = "en" }: { lang?: Language }) {
  const t = chromeCopy(lang); const p = prefix(lang);
  return <header className="site-header">
    <BrandLogo lang={lang}/>
    <nav aria-label={t.navLabel}>
      <Link href={p || "/"}>{t.home}</Link><Link href={`${p}/search`}>{t.catalog}</Link><Link href={`${p}/image-search`}>{t.image}</Link><Link href={`${p}/how-pikobuy-works`}>{shoppingGuideLabel(lang)}</Link><Link href={`${p}/faq`}>{t.faq}</Link><Link href={`${p}/seo-articles`}>{t.articles}</Link>
    </nav>
    <div className="header-actions"><LanguageSwitcher current={lang} label={t.languageLabel} currencyLabel={t.currency}/><a className="piko-register" href="https://www.pikobuy.com/register?invitedCode=KPNJVF&amp;inviteUserId=1109716">{t.join}</a></div>
  </header>;
}

export function SiteFooter({ lang = "en" }: { lang?: Language }) {
  const t = chromeCopy(lang); const p = prefix(lang);
  return <footer>
    <div><BrandLogo lang={lang}/><p>{t.tagline}</p></div>
    <div><b>{t.explore}</b><Link href={p || "/"}>{t.home}</Link><Link href={`${p}/product-details`}>{t.details}</Link><Link href={`${p}/seo-articles`}>{t.articles}</Link></div>
    <div><b>{t.guides}</b><Link href={`${p}/how-pikobuy-works`}>{t.works}</Link><Link href={`${p}/qc-guide`}>QC</Link><Link href={`${p}/shipping-guide`}>{t.shipping}</Link><Link href={`${p}/faq`}>{t.faq}</Link></div>
    <div><b>{t.notice}</b><p>{t.legal}</p></div>
  </footer>;
}
