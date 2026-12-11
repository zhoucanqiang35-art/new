import type { Metadata } from "next";
import featuredProducts from "../featured-products.json";
import { notFound } from "next/navigation";
import Site, { type Section } from "../site";
import { isLanguage, labels, localeList, prefix } from "../catalog-language";
import { researchArticles } from "../articles";
import contentTranslations from "../content-translations.json";
import { extraEditorial, homeTitle } from "../additional-editorial";
import { localizedArticleFallback } from "../editorial-localization";

type Props = {
  params: Promise<{ path?: string[] }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};
const sections = new Set<Section>(["categories","products","guides","articles","faq","image-search","product"]);
const editorialLocales = ["en","de","fr","es","it","pt","nl","pl","sv"];
const localizedMeta: Record<string, Record<string, { title: string; description: string }>> = {
  de: {
    home: { title: "PikoBuy Spreadsheet 2026 | Funde, QC & Versand", description: "Unabhängige PikoBuy-Spreadsheet-Recherche: Funde suchen, Listings vergleichen, QC-Fotos prüfen und Versand planen." },
    articles: { title: "PikoBuy Ratgeber | QC, Versand & Produktlinks", description: "Praktische, unabhängige PikoBuy-Ratgeber zu Spreadsheet-Funden, QC-Fotos, Produktlinks und Versand." },
  },
  fr: {
    home: { title: "Tableur PikoBuy 2026 | Trouvailles, QC et livraison", description: "Recherche indépendante PikoBuy : recherchez des trouvailles, comparez les annonces, vérifiez les photos QC et préparez l’envoi." },
    articles: { title: "Guides PikoBuy | QC, livraison et liens produits", description: "Guides indépendants PikoBuy sur les trouvailles, les photos QC, les liens produits et la livraison." },
  },
  es: { home: { title: "Hoja PikoBuy 2026 | Productos, QC y envíos", description: "Investigación independiente de PikoBuy: busca productos, compara anuncios, revisa fotos QC y planifica el envío." }, articles: { title: "Guías PikoBuy | QC, envíos y enlaces", description: "Guías independientes de PikoBuy sobre productos, fotos QC, enlaces y envíos." } },
  it: { home: { title: "Foglio PikoBuy 2026 | Prodotti, QC e spedizione", description: "Ricerca indipendente PikoBuy: trova prodotti, confronta annunci, verifica foto QC e pianifica la spedizione." }, articles: { title: "Guide PikoBuy | QC, spedizione e link", description: "Guide indipendenti PikoBuy su prodotti, foto QC, link e spedizione." } },
  pt: { home: { title: "Planilha PikoBuy 2026 | Produtos, QC e envio", description: "Pesquisa independente PikoBuy: encontre produtos, compare anúncios, confira fotos QC e planeje o envio." }, articles: { title: "Guias PikoBuy | QC, envio e links", description: "Guias independentes PikoBuy sobre produtos, fotos QC, links e envio." } },
  nl: { home: { title: "PikoBuy Spreadsheet 2026 | Vondsten, QC en verzending", description: "Onafhankelijk PikoBuy-onderzoek: zoek vondsten, vergelijk listings, bekijk QC-foto’s en plan verzending." }, articles: { title: "PikoBuy-gidsen | QC, verzending en productlinks", description: "Onafhankelijke PikoBuy-gidsen over vondsten, QC-foto’s, productlinks en verzending." } },
  pl: { home: { title: "Arkusz PikoBuy 2026 | Znaleziska, QC i wysyłka", description: "Niezależne badania PikoBuy: szukaj produktów, porównuj oferty, sprawdzaj zdjęcia QC i planuj wysyłkę." }, articles: { title: "Poradniki PikoBuy | QC, wysyłka i linki", description: "Niezależne poradniki PikoBuy o produktach, zdjęciach QC, linkach i wysyłce." } },
  sv: { home: { title: "PikoBuy Spreadsheet 2026 | Fynd, QC och frakt", description: "Oberoende PikoBuy-research: sök fynd, jämför annonser, kontrollera QC-bilder och planera frakt." }, articles: { title: "PikoBuy-guider | QC, frakt och produktlänkar", description: "Oberoende PikoBuy-guider om fynd, QC-bilder, produktlänkar och frakt." } },
};

function parse(path: string[] = []) {
  const [first, ...tail] = path;
  const lang = isLanguage(first) ? first : "en";
  const [candidate, detail, ...rest] = isLanguage(first) ? tail : path;
  const section = candidate === "search" ? "products" : (candidate || "home") as Section;
  if ((candidate && !sections.has(section)) || rest.length) notFound();
  if (section === "product") {
    if (!detail || !/^\d{6,16}$/.test(detail)) notFound();
    return {lang, section, id:detail};
  }
  if (detail && (section !== "articles" || !researchArticles.some(article => article.slug === detail))) notFound();
  return {lang, section, articleSlug:section === "articles" ? detail : undefined};
}

export async function generateMetadata({ params, searchParams }: Props): Promise<Metadata> {
  const { lang, section, articleSlug, id } = parse((await params).path);
  const t = labels(lang);
  const filters = await searchParams;
  const filtered = section === "products" && ["q", "keywords", "category", "page"].some(key => Boolean(filters[key]));
  const title: Record<string,string> = {
    home:"PikoBuy Spreadsheet 2026 | Finds, QC & Shipping Research",
    categories:"PikoBuy Spreadsheet Categories | Shoes, Clothing & More",
    products:"PikoBuy Product Finds | Research Before You Order",
    guides:"PikoBuy Guides | Ordering, Warehouse QC & Shipping",
    articles:"PikoBuy Research Articles | Practical Buyer Guides",
    faq:"PikoBuy Spreadsheet FAQ | Independent Answers",
  };
  const localizedArticles = lang === "en" ? researchArticles : ((contentTranslations as unknown as Record<string,{researchArticles:typeof researchArticles}>)[lang]?.researchArticles || []);
  const baseArticle = researchArticles.find(item=>item.slug===articleSlug);
  const article = localizedArticles.find(item=>item.slug===articleSlug) || (lang === "en" || !baseArticle ? baseArticle : editorialLocales.includes(lang) ? localizedArticleFallback(lang as "de" | "fr" | "es" | "it" | "pt" | "nl" | "pl" | "sv", baseArticle) : undefined);
  const current = section === "home" ? "" : articleSlug ? `articles/${articleSlug}` : id ? `product/${id}` : section;
  const localeUrl = (code: typeof lang) => (prefix(code) + (current ? "/" + current : "")) || "/";
  const featured = lang === "en" && section === "product" ? featuredProducts.find(row => row[1] === id) : undefined;
  const noIndex = (section === "product" && !featured) || filtered || Boolean(articleSlug && !editorialLocales.includes(lang));
  const eligibleLocales = articleSlug ? localeList.filter(code => editorialLocales.includes(code)) : localeList;
  const languageAlternates = Object.fromEntries([...eligibleLocales.map(code => [code, localeUrl(code)]), ["x-default", localeUrl("en")]]);
  const storefrontTitle = {products:t.catalog, "image-search":t.image, product:featured?.[2] || (id ? t.details + " " + id : t.details)};
  const customTitle = storefrontTitle[section as keyof typeof storefrontTitle];
  const extra = extraEditorial(lang);
  const local = localizedMeta[lang]?.[section];
  const extraPageTitle = extra && {home:homeTitle(lang), categories:t.categories, guides:t.works, articles:t.articles, faq:t.faq}[section as "home" | "categories" | "guides" | "articles" | "faq"];
  const extraArticleTitle = articleSlug && extra?.articleTitles[researchArticles.findIndex(entry => entry.slug === articleSlug)];
  return {
    title: extraArticleTitle ? extraArticleTitle + " | PikoBuy Spreadsheet" : article ? (article.seoTitle || `${article.title} | PikoBuy Spreadsheet`) : (customTitle ? customTitle + " | PikoBuy Spreadsheet" : local?.title || extraPageTitle || title[section]),
    description:featured ? `Review the ${featured[2]} listing, photos and available options before ordering through PikoBuy. Item ${id}.` : article?.description || (section === "image-search" ? t.drop : undefined) || local?.description || extra?.search || "Independent PikoBuy spreadsheet research for US and European shoppers. Search FindSpreadsheet products, check listings and plan warehouse QC and shipping.",
    keywords:article?.keywords,
    robots:{index:!noIndex,follow:true},
    alternates:{canonical:localeUrl(lang),languages:noIndex || section === "product" ? undefined : languageAlternates},
  };
}

export default async function Page({ params, searchParams }: Props) {
  const {path} = await params;
  const props = parse(path);
  const query = await searchParams;
  const get = (key: string) => typeof query[key] === "string" ? query[key] : "";
  return <Site {...props}
    query={(get("q") || get("keywords")).trim().slice(0, 180)}
    category={get("category").slice(0, 40)}
    page={Math.max(1, Number.parseInt(get("page"), 10) || 1)}
  />;
}
