import FaqPage, { faqMetadata } from "../../faq-page";
import { isLanguage, labels, localeList } from "../../catalog-language";
import { AdditionalEditorial, englishEditorial, isAdditionalLanguage } from "../../additional-languages";
import { CatalogImagePage, CatalogSearchPage, imageMetadata, type SearchParams } from "../../catalog-pages";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { LocalizedGuide, type Locale } from "../../localized-content";
import { ExpandedLocalizedGuide, type ExtendedLocale } from "../../expanded-locales";
import { GrowthArticle, growthArticleMeta, growthArticleSlugs, isGrowthArticle } from "../../seo-growth-articles";
const originalLocales=["de","fr","es","it"];const expandedLocales=["pt","nl","pl"];const locales=[...originalLocales,...expandedLocales];const pages=["how-pikobuy-works","qc-guide","shipping-guide","buyer-checklist","product-details","seo-articles","faq",...growthArticleSlugs];
const names:Record<string,Record<string,string>>={
 de:{"how-pikobuy-works":"So funktioniert PikoBuy","qc-guide":"PikoBuy QC-Ratgeber","shipping-guide":"PikoBuy Versandratgeber","buyer-checklist":"PikoBuy Käufer-Checkliste","product-details":"PikoBuy Produktdetails","seo-articles":"PikoBuy SEO-Artikel","faq":"PikoBuy FAQ"},
 fr:{"how-pikobuy-works":"Fonctionnement de PikoBuy","qc-guide":"Guide QC PikoBuy","shipping-guide":"Guide de livraison PikoBuy","buyer-checklist":"Liste de contrôle PikoBuy","product-details":"Détails produits PikoBuy","seo-articles":"Articles SEO PikoBuy","faq":"FAQ PikoBuy"},
 es:{"how-pikobuy-works":"Cómo funciona PikoBuy","qc-guide":"Guía QC de PikoBuy","shipping-guide":"Guía de envío PikoBuy","buyer-checklist":"Lista de control PikoBuy","product-details":"Detalles de productos PikoBuy","seo-articles":"Artículos SEO PikoBuy","faq":"Preguntas frecuentes PikoBuy"},
 it:{"how-pikobuy-works":"Come funziona PikoBuy","qc-guide":"Guida QC PikoBuy","shipping-guide":"Guida spedizione PikoBuy","buyer-checklist":"Checklist PikoBuy","product-details":"Dettagli prodotti PikoBuy","seo-articles":"Articoli SEO PikoBuy","faq":"FAQ PikoBuy"},
 pt:{"how-pikobuy-works":"Como funciona a PikoBuy","qc-guide":"Guia QC PikoBuy","shipping-guide":"Guia de envio PikoBuy","buyer-checklist":"Lista de verificação PikoBuy","product-details":"Detalhes dos produtos PikoBuy","seo-articles":"Artigos SEO PikoBuy","faq":"Perguntas frequentes PikoBuy"},
 nl:{"how-pikobuy-works":"Hoe PikoBuy werkt","qc-guide":"PikoBuy QC-gids","shipping-guide":"PikoBuy verzendgids","buyer-checklist":"PikoBuy-checklist","product-details":"PikoBuy-productdetails","seo-articles":"PikoBuy SEO-artikelen","faq":"PikoBuy veelgestelde vragen"},
 pl:{"how-pikobuy-works":"Jak działa PikoBuy","qc-guide":"Poradnik QC PikoBuy","shipping-guide":"Poradnik wysyłki PikoBuy","buyer-checklist":"Lista kontrolna PikoBuy","product-details":"Szczegóły produktów PikoBuy","seo-articles":"Artykuły SEO PikoBuy","faq":"FAQ PikoBuy"}
};
const descriptions:Record<string,string>={de:"Unabhängige PikoBuy-Recherche mit klaren Grenzen und praktischen Prüfschritten.",fr:"Recherche PikoBuy indépendante avec limites claires et vérifications pratiques.",es:"Investigación PikoBuy independiente con límites claros y comprobaciones prácticas.",it:"Ricerca PikoBuy indipendente con limiti chiari e controlli pratici.",pt:"Pesquisa PikoBuy independente com limites claros e verificações práticas.",nl:"Onafhankelijk PikoBuy-onderzoek met duidelijke grenzen en praktische controles.",pl:"Niezależne badanie PikoBuy z jasnymi granicami i praktycznymi kontrolami."};
export function generateStaticParams(){return localeList.filter(lang=>lang!=="en").flatMap(lang=>[...pages,"image-search"].map(page=>({lang,page})));}
export async function generateMetadata({params}:{params:Promise<{lang:string;page:string}>}):Promise<Metadata>{const {lang,page}=await params;if(!isLanguage(lang))return {};if(page==="image-search")return imageMetadata(lang);if(page==="faq")return faqMetadata(lang);if(page==="search")return {title:labels(lang).results,robots:{index:false,follow:true}};if(isAdditionalLanguage(lang)||englishEditorial.includes(page))return {title:labels(lang).articles+" | PikoBuy",robots:{index:false,follow:true}};if(isGrowthArticle(page)&&locales.includes(lang)){const item=growthArticleMeta(lang as Locale|ExtendedLocale,page);return {title:item.title,description:item.description,alternates:{canonical:item.canonical,languages:Object.fromEntries([["en",`https://pikobuyspreadsheet.me/${page}`],...locales.map(locale=>[locale,`https://pikobuyspreadsheet.me/${locale}/${page}`])])},robots:{index:true,follow:true}};}const title=names[lang]?.[page];if(!title)return {};const canonical=`https://pikobuyspreadsheet.me/${lang}/${page}`;return {title,description:`${title} — ${descriptions[lang]}`,alternates:{canonical,languages:Object.fromEntries([["en",`https://pikobuyspreadsheet.me/${page}`],...locales.map(locale=>[locale,`https://pikobuyspreadsheet.me/${locale}/${page}`])])},robots:{index:true,follow:true}};}
export default async function Page({params,searchParams}:{params:Promise<{lang:string,page:string}>;searchParams:SearchParams}){
 const {lang,page}=await params;
 if(!isLanguage(lang)||lang==="en")notFound();
 if(page==="search") return <CatalogSearchPage lang={lang} searchParams={searchParams}/>;
 if(page==="image-search") return <CatalogImagePage lang={lang}/>;
 if(page==="faq") return <FaqPage lang={lang}/>;
 if(!pages.includes(page)&&!englishEditorial.includes(page))notFound();
 if(isGrowthArticle(page))return isAdditionalLanguage(lang) ? <GrowthArticle lang="en" chromeLang={lang} slug={page}/> : <GrowthArticle lang={lang as Locale|ExtendedLocale} slug={page}/>;
 if(isAdditionalLanguage(lang)||englishEditorial.includes(page)) return <AdditionalEditorial lang={lang} page={page}/>;
 if(expandedLocales.includes(lang))return <ExpandedLocalizedGuide lang={lang as ExtendedLocale} page={page}/>;
 return <LocalizedGuide lang={lang as Locale} page={page}/>;
}
