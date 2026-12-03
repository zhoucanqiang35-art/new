import homeProducts from "../data/home-products.json";
import exchangeRates from "../../public/data/usd-rates.json";
import { formatPrice, homePhoto } from "../../public/storefront/catalog-shared.mjs";
import Link from "next/link";
import { localeText, localizedPath, type Locale } from "../data/locales";
import { catalogPath, categoryPath, storefrontLabels, storefrontLanguage } from "../data/storefront";
import { shoppingCopy, shoppingTitle } from "../data/shopping-guide-copy";
import { shoppingSteps } from "../data/shopping-guide";
import { uiCopy } from "../data/ui-copy";
import { tr } from "../data/translate";
import { guideData, guideOrder } from "../data/guides";
import { markets, workflow } from "../data/section-overviews";
import FaqTopics, { faqCopy, faqTitle } from "./FaqTopics";
import SiteHeader from "./SiteHeader";

const categories = [
  ["Shoes", "shoes"],
  ["Hoodies", "hoodies-sweaters"],
  ["T-Shirts", "t-shirts"],
  ["Jackets", "jackets"],
  ["Pants", "pants-shorts"],
  ["Headwear", "headwear"],
  ["Accessories", "accessories"],
  ["Jerseys", "jersey"],
  ["Electronics", "electronics"],
  ["All finds", ""],
];

export default function SiteHome({ locale }: { locale: Locale }) {
  const t = localeText[locale];
  const ui = uiCopy(locale);
  const shop = storefrontLabels(locale);
  const guide = localizedPath(locale, "guides");
  const faq = localizedPath(locale, "faq");
  const guideTitle = shoppingCopy(locale, shoppingTitle);
  const imageSearch = catalogPath(locale, "/image-search");
  const { spotlight, products } = homeProducts;
  const examplePath = catalogPath(locale, `/product/${spotlight.id}`);
  const exampleTitle = shoppingCopy(locale, "View the example product");
  const steps = shoppingSteps(locale).filter(step => step.featured);

  return <main className="compact-home" lang={locale} dir={locale === "ar" ? "rtl" : "ltr"}>
    <SiteHeader locale={locale} />

    <section className="hero section-shell">
      <div className="hero-copy">
        <h1>{t.title1}<br/><em>{t.title2}</em></h1>
        <p className="hero-intro">{t.intro}</p>
        <form className="search-box" action="/search" method="get">
          <label htmlFor="product-search">{shop.catalog}</label>
          <div><input id="product-search" name="q" type="search" maxLength={300} placeholder={shop.hint} /><button type="submit">{shop.search}</button></div>
          <input type="hidden" name="lang" value={storefrontLanguage(locale)} />
        </form>
        <div className="hero-shop-actions">
          <a className="primary-cta" href={catalogPath(locale)}>{shop.catalog}</a>
        </div>
      </div>
      <div id="product-preview" className="home-product">
        <a href={examplePath}>
          <img src={homePhoto(spotlight.id)} alt="" width="600" height="600" fetchPriority="high" />
          <div className="home-product-caption">
            <p>{exampleTitle}</p>
            <span>{spotlight.title}</span>
          </div>
        </a>
      </div>
    </section>

    <div className="section-shell home-library">
      <section id="categories" className="home-categories home-section">
        <header><h2><Link href={localizedPath(locale, "categories")}>{t.nav[0]}</Link></h2><a href={catalogPath(locale)}>{shop.catalog}</a></header>
        <ul>{categories.map(([name, slug]) => <li key={name}><a href={categoryPath(locale, slug)}>{tr(locale, name)}</a></li>)}</ul>
      </section>

      <section id="featured-products" className="home-section home-featured">
        <header><h2>{shop.catalog}</h2><a href={catalogPath(locale)}>{tr(locale, "All finds")}</a></header>
        <div className="home-product-grid">
          {products.map(product => <a key={product.id} href={catalogPath(locale, `/product/${product.id}`)}>
            <img src={homePhoto(product.id)} alt="" width="260" height="260" loading="lazy" />
            <span className="home-product-name">{product.title}</span>
            <span className="home-product-price" data-cny={product.priceCny} suppressHydrationWarning>{formatPrice(product.priceCny, "USD", storefrontLanguage(locale), exchangeRates.rates)}</span>
          </a>)}
        </div>
      </section>

      <section id="image-search" className="home-section home-image-search">
        <div>
          <header><h2>{shop.image}</h2></header>
          <a className="home-image-action" href={imageSearch}>{shop.search}</a>
        </div>
        <a className="home-image-frame" href={imageSearch}><img src="/storefront/guide/find-by-image.webp" alt={shop.image} width="1078" height="545" loading="lazy" /></a>
      </section>

      <section id="guides" className="home-section">
        <header><h2><Link href={guide}>{guideTitle}</Link></h2></header>
        <div className="home-guide-preview">
          {steps.map(step => <Link href={guide} key={step.title}>
            <img src={`/storefront/guide/${step.screenshot}`} alt="" width={step.width} height={step.height} loading="lazy" />
            <h3>{shoppingCopy(locale, step.title)}</h3>
          </Link>)}
        </div>
        <details className="home-article-index">
          <summary>{t.nav[2]} <small>{guideOrder.length}</small></summary>
          <ul>{guideOrder.map(slug => <li key={slug}><Link href={localizedPath(locale, `guide/${slug}`)}>{tr(locale, guideData[slug].title)}</Link></li>)}</ul>
        </details>
      </section>

      <section id="workflow" className="home-section">
        <header><h2><Link href={localizedPath(locale, "workflow")}>{t.nav[1]}</Link></h2></header>
        <ol className="home-workflow">
          {workflow.map(([number, heading, text]) => <li key={number}>
            <span aria-hidden="true">{number}</span><h3>{tr(locale, heading)}</h3><p>{tr(locale, text)}</p>
          </li>)}
        </ol>
      </section>

      <section id="faq" className="home-section home-faq">
        <header><h2><Link href={faq}>{faqCopy(locale, faqTitle)}</Link></h2></header>
        <FaqTopics locale={locale} home />
      </section>

      <div className="home-reference-grid">
        <section id="markets" className="home-section">
          <header><h2><Link href={localizedPath(locale, "markets")}>{t.nav[3]}</Link></h2></header>
          <ul className="home-resource-list">{markets.map(([, heading]) => <li key={heading}>{tr(locale, heading)}</li>)}</ul>
        </section>
        <section id="sources" className="home-section">
          <header><h2><Link href={localizedPath(locale, "sources")}>{t.nav[5]}</Link></h2></header>
          <ul className="home-resource-list">
            <li><Link href={localizedPath(locale, "sources/platform-materials")}>{tr(locale, "Platform materials")}</Link></li>
            <li><Link href={localizedPath(locale, "sources/app-listing")}>{tr(locale, "App listing record")}</Link></li>
            <li><a href="https://findspreadsheet.com/" target="_blank" rel="noopener">{tr(locale, "FindSpreadsheet index")}</a></li>
          </ul>
        </section>
      </div>
    </div>

    <footer><div className="section-shell footer-inner">
      <div><img className="footer-logo" src="/LolobuyLogo.svg" alt="LoloBuy" /></div>
      <p>{ui.footer}</p>
      <div className="home-footer-links">
        <Link href={localizedPath(locale, "workflow")}>{t.nav[1]}</Link>
        <Link href={localizedPath(locale, "markets")}>{t.nav[3]}</Link>
        <Link href={localizedPath(locale, "sources")}>{t.nav[5]}</Link>
      </div>
    </div></footer>
  </main>;
}
