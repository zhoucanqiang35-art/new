import { isLocale, localeText, type Locale } from "../app/data/locales";
import { catalogPath, currencies, headerLinks, registerUrl, storefrontLabels, storefrontLocales } from "../app/data/storefront";
import { catalogPage, escape } from "./catalog.mjs";

const siteOrigin = "https://lolobuyspreadsheet.de";

function renderHeader(locale: Locale, url: URL) {
  const t = storefrontLabels(locale);
  const isProduct = url.pathname.startsWith("/product/");
  const active = isProduct ? "search" : url.pathname.slice(1);
  const nav = headerLinks(locale).map(({ key, href, title }) =>
    `<a${key === active ? ' aria-current="page"' : ""} href="${escape(href)}">${escape(title)}</a>`).join("");
  const languages = storefrontLocales.map(code => {
    const href = catalogPath(code, url.pathname, url.searchParams);
    return `<a${code === locale ? ' aria-current="page"' : ""} href="${escape(href)}" lang="${code}" hreflang="${code}"><strong>${code.toUpperCase()}</strong><span>${escape(localeText[code].name)}</span></a>`;
  }).join("");
  const money = currencies.map(code =>
    `<button type="button" data-currency="${code}" aria-pressed="${code === "USD"}">${code}</button>`).join("");
  return `<header class="site-header">
    <a class="brand" href="${headerLinks(locale)[0].href}" aria-label="LoloBuy · ${escape(t.home)}"><img class="brand-logo" src="/LolobuyLogo.svg" alt="LoloBuy" width="128" height="30"></a>
    <nav aria-label="LoloBuy">${nav}</nav>
    <div class="shop-settings">
      <details class="shop-setting"><summary aria-label="${escape(localeText[locale].name)}">${locale.toUpperCase()}</summary><div class="shop-options">${languages}</div></details>
      <details class="shop-setting"><summary aria-label="${escape(t.currency)}" data-currency-label>USD</summary><div class="shop-options">${money}</div></details>
      <a class="shop-join" href="${registerUrl}" target="_blank" rel="sponsored noopener">${escape(t.join)}</a>
    </div>
  </header>`;
}

export function isStorefrontPath(path: string) {
  return path === "/search" || path === "/image-search" || path.startsWith("/product/");
}

export async function storefrontResponse(url: URL, env: { ASSETS: Fetcher }) {
  const path = url.pathname;
  const lang = url.searchParams.get("lang");
  const locale = lang && isLocale(lang) && storefrontLocales.includes(lang) ? lang : "en";
  let page;
  try {
    page = await catalogPage(url, path, locale, env);
  } catch (error) {
    console.error("LoloBuy catalog data unavailable", error);
    const message = escape(storefrontLabels(locale).error);
    page = { status: 503, title: message, body: `<main class="wrap shop"><h1>${message}</h1></main>` };
  }
  const noindex = page.status || (path === "/search" && (url.searchParams.has("q") || url.searchParams.has("page") || url.searchParams.has("category")));
  const languages = noindex ? '<meta name="robots" content="noindex,follow">' : storefrontLocales.map(code =>
    `<link rel="alternate" hreflang="${code}" href="${siteOrigin}${catalogPath(code, path)}">`).join("");
  const title = escape(page.title);
  const html = `<!doctype html><html lang="${locale}" dir="${locale === "ar" ? "rtl" : "ltr"}">
  <head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${title} | LoloBuy Spreadsheet</title><link rel="icon" href="/favicon.svg">
  ${noindex ? "" : `<link rel="canonical" href="${siteOrigin}${catalogPath(locale, path)}">`}${languages}
  <link rel="stylesheet" href="/storefront/storefront-theme.css"><link rel="stylesheet" href="/storefront/catalog.css">
  <script type="module" src="/storefront/storefront.mjs"></script></head>
  <body>${renderHeader(locale, url)}${page.body}</body></html>`;
  return new Response(html, {
    status: page.status ?? 200,
    headers: { "content-type": "text/html; charset=utf-8" },
  });
}
