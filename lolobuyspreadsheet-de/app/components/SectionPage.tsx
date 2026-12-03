import { categoryPath } from "../data/storefront";
import Link from "next/link";
import SiteHeader from "./SiteHeader";
import ShoppingGuide from "./ShoppingGuide";
import { shoppingCopy, shoppingIntro, shoppingTitle } from "../data/shopping-guide-copy";
import { localeText, localizedPath, type Locale, type SectionKey } from "../data/locales";
import { guideData, guideOrder } from "../data/guides";
import { workflow, markets } from "../data/section-overviews";
import { uiCopy } from "../data/ui-copy";
import { tr } from "../data/translate";
import FaqTopics, { faqCopy, faqIntro, faqSchema, faqTitle } from "./FaqTopics";

const categories = [
  ["Shoes", "Sneakers, boots and everyday footwear", "shoes"],
  ["Hoodies & sweaters", "Layers, sweatshirts and knitwear", "hoodies-sweaters"],
  ["T-shirts", "Tees, tops and everyday basics", "t-shirts"],
  ["Jackets", "Outerwear and seasonal layers", "jackets"],
  ["Pants & shorts", "Trousers, joggers and shorts", "pants-shorts"],
  ["Headwear", "Caps, hats and beanies", "headwear"],
  ["Accessories", "Bags and small goods", "accessories"],
  ["Jerseys", "Football and sports jerseys", "jersey"],
  ["Electronics", "Devices and accessories", "electronics"],
  ["All products", "Browse the complete index", ""],
];

function Footer({ locale }: { locale: Locale }) {
  const ui = uiCopy(locale);
  return <footer><div className="section-shell footer-inner"><div><img className="footer-logo" src="/LolobuyLogo.svg" alt="LoloBuy" /></div><p>{ui.footer}</p><div><Link href={localizedPath(locale)}>{ui.home}</Link><a href="https://findspreadsheet.com/" target="_blank" rel="noreferrer">FindSpreadsheet ↗</a></div></div></footer>;
}

export default function SectionPage({ locale, section }: { locale: Locale; section: SectionKey }) {
  const t = localeText[locale];
  const ui = uiCopy(locale);
  const index = ["categories", "workflow", "guides", "markets", "faq", "sources"].indexOf(section);
  const title = section === "faq" ? faqCopy(locale, faqTitle) : section === "guides" ? shoppingCopy(locale, shoppingTitle) : t.nav[index];
  const guideBase = localizedPath(locale, "guide");
  const decks: Record<SectionKey, string> = {
    categories: ui.leads.categories,
    workflow: ui.leads.workflow,
    guides: shoppingCopy(locale, shoppingIntro),
    markets: ui.leads.markets,
    faq: faqCopy(locale, faqIntro),
    sources: ui.leads.sources,
  };

  return <main lang={locale} dir={locale === "ar" ? "rtl" : "ltr"}>
    {section === "faq" && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema(locale)).replace(/</g, "\\u003c") }} />}
    <SiteHeader locale={locale} active={section} suffix={section} />
    <section className={section === "guides" || section === "faq" ? "inner-hero section-shell shopping-guide-hero" : "inner-hero section-shell"}>{section !== "guides" && section !== "faq" && <p className="eyebrow">{String(index + 1).padStart(2, "0")} / {ui.independent.toUpperCase()}</p>}<h1>{title}</h1><p>{decks[section]}</p></section>

    {section === "categories" && <section className="section-shell inner-content"><div className="category-grid">{categories.map(([name, text, href], i) => <a className="category-card" href={categoryPath(locale, href)} key={name}><span>{String(i + 1).padStart(2, "0")}</span><div><h3>{tr(locale, name)}</h3><p>{tr(locale, text)}</p></div><b>↗</b></a>)}</div><div className="content-note"><strong>{t.nav[0]}</strong><p>{ui.leads.categories}</p></div></section>}

    {section === "workflow" && <section className="section-shell inner-content"><div className="process-list">{workflow.map(([n, heading, text]) => <article key={n}><span>{n}</span><div><h2>{tr(locale, heading)}</h2><p>{tr(locale, text)}</p></div></article>)}</div><div className="content-note"><strong>{t.nav[1]}</strong><p>{ui.leads.workflow}</p></div></section>}

    {section === "guides" && <><ShoppingGuide locale={locale} /><details className="section-shell guide-library"><summary>{ui.readGuide}</summary><div className="guide-grid">{guideOrder.map((slug, i) => { const guide = guideData[slug]; return <Link className="guide-card" href={`${guideBase}/${slug}`} key={slug}><span className="guide-index">0{i + 1}</span><p>{tr(locale, guide.label)}</p><h3>{tr(locale, guide.title)}</h3><div>{tr(locale, guide.deck)}</div><b>{ui.readGuide} →</b></Link>; })}</div></details></>}

    {section === "markets" && <section className="section-shell inner-content"><div className="market-list">{markets.map(([tier, names, reason]) => <article key={names}><span>{tr(locale, tier)}</span><h3>{tr(locale, names)}</h3><p>{tr(locale, reason)}</p></article>)}</div><div className="content-note"><strong>{t.nav[3]}</strong><p>{ui.leads.markets}</p></div></section>}

    {section === "faq" && <section className="section-shell inner-content faq-index"><FaqTopics locale={locale} /></section>}

    {section === "sources" && <section className="section-shell inner-content"><div className="source-grid source-page-grid"><article><span>01</span><h3>{tr(locale, "Platform materials")}</h3><p>{ui.leads.sources}</p><Link href={localizedPath(locale, "sources/platform-materials")}>{ui.reviewRecord} →</Link></article><article><span>02</span><h3>{tr(locale, "App listing record")}</h3><p>{ui.leads.sources}</p><Link href={localizedPath(locale, "sources/app-listing")}>{ui.reviewRecord} →</Link></article><article><span>03</span><h3>{tr(locale, "FindSpreadsheet index")}</h3><p>{t.intro}</p><a href="https://findspreadsheet.com/" target="_blank" rel="noreferrer">{ui.openDatabase} ↗</a></article></div><div className="content-note"><strong>{t.nav[5]}</strong><p>{ui.leads.sources}</p></div></section>}
    <Footer locale={locale} />
  </main>;
}
