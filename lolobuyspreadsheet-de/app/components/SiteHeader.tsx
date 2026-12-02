import { localeText, localizedPath, type Locale, type SectionKey } from "../data/locales";
import { currencies, headerLinks, registerUrl, storefrontLabels, storefrontLocales } from "../data/storefront";

export default function SiteHeader({ locale, active = "home", suffix = "" }: { locale: Locale; active?: SectionKey | "home"; suffix?: string }) {
  const labels = storefrontLabels(locale);

  return <header className="site-header">
    <a className="brand" href={localizedPath(locale)} aria-label={`LoloBuy · ${labels.home}`}>
      <img className="brand-logo" src="/LolobuyLogo.svg" alt="LoloBuy" width="128" height="30" />
    </a>
    <nav aria-label="LoloBuy">
      {headerLinks(locale).map(link => <a aria-current={active === link.key ? "page" : undefined} key={link.key} href={link.href}>{link.title}</a>)}
    </nav>
    <div className="shop-settings">
      <details className="shop-setting">
        <summary aria-label={localeText[locale].name}>{locale.toUpperCase()}</summary>
        <div className="shop-options">{storefrontLocales.map(code =>
          <a aria-current={code === locale ? "page" : undefined} href={localizedPath(code, suffix)} key={code} lang={code} hrefLang={code}>
            <strong>{code.toUpperCase()}</strong><span>{localeText[code].name}</span>
          </a>)}</div>
      </details>
      <details className="shop-setting">
        <summary aria-label={labels.currency} data-currency-label suppressHydrationWarning>USD</summary>
        <div className="shop-options">{currencies.map(code =>
          <button type="button" key={code} data-currency={code} suppressHydrationWarning aria-pressed={code === "USD"}>{code}</button>)}</div>
      </details>
      <a className="shop-join" href={registerUrl} target="_blank" rel="sponsored noopener">{labels.join}</a>
    </div>
  </header>;
}
