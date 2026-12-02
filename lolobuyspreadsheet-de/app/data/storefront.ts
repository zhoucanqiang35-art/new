import { localeText, localizedPath, sectionKeys, type Locale } from "./locales";
import { labels, languages, currencies } from "../../public/storefront/catalog-language.mjs";
import { registerUrl } from "../../public/storefront/catalog-shared.mjs";

export const storefrontLocales = Object.keys(languages) as Locale[];
export { currencies, registerUrl };

export function storefrontLanguage(locale: Locale) {
  if (locale === "zh-tw") return "zh";
  if (locale === "uk") return "en";
  return locale;
}

export function storefrontLabels(locale: Locale) {
  return labels(storefrontLanguage(locale));
}

export function catalogPath(locale: Locale, path = "/search", query = new URLSearchParams()) {
  const language = storefrontLanguage(locale);
  const params = new URLSearchParams(query);
  if (language === "en") params.delete("lang");
  else params.set("lang", language);
  return params.size ? `${path}?${params}` : path;
}

export function categoryPath(locale: Locale, category: string) {
  return catalogPath(locale, "/search", category ? new URLSearchParams({ category }) : undefined);
}

export function headerLinks(locale: Locale) {
  const copy = storefrontLabels(locale);
  return [
    { href: localizedPath(locale), title: copy.home, key: "home" },
    { href: catalogPath(locale, "/image-search"), title: copy.image, key: "image-search" },
    { href: localizedPath(locale, "categories"), title: localeText[locale].nav[0], key: "categories" },
    { href: catalogPath(locale), title: copy.catalog, key: "search" },
    ...sectionKeys.slice(1).map((section, index) => ({
      href: localizedPath(locale, section),
      title: localeText[locale].nav[index + 1],
      key: section,
    })),
  ];
}
