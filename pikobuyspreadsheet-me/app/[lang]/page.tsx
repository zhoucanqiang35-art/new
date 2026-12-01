import HomePagePanels from "../home-page-panels";
import { isLanguage, localeList, prefix } from "../catalog-language";
import { AdditionalEditorial, AdditionalHome, isAdditionalLanguage } from "../additional-languages";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { LocalizedGuide, LocalizedHome, type Locale } from "../localized-content";
import { ExpandedLocalizedGuide, ExpandedLocalizedHome, type ExtendedLocale } from "../expanded-locales";
const expandedLocales = ["pt", "nl", "pl"];
const meta:Record<string,{title:string;description:string}>={
 de:{title:"PikoBuy Spreadsheet 2026 | Finds, QC & Versand",description:"Unabhängige PikoBuy-Produktsuche mit Quellenlinks, QC-Fotos, Größen- und Versandprüfungen."},
 fr:{title:"PikoBuy Spreadsheet 2026 | Trouvailles, QC et livraison",description:"Recherche PikoBuy indépendante avec liens sources, photos QC, tailles et planification de livraison."},
 es:{title:"PikoBuy Spreadsheet 2026 | Hallazgos, QC y envío",description:"Investigación PikoBuy independiente con enlaces de origen, fotos QC, tallas y planificación de envío."},
 it:{title:"PikoBuy Spreadsheet 2026 | Trovate, QC e spedizione",description:"Ricerca PikoBuy indipendente con link fonte, foto QC, taglie e pianificazione della spedizione."},
 pt:{title:"PikoBuy Spreadsheet 2026 | Achados, QC e envio",description:"Pesquisa PikoBuy independente com links de origem, fotos QC, tamanhos e planeamento de envio."},
 nl:{title:"PikoBuy Spreadsheet 2026 | Vondsten, QC en verzending",description:"Onafhankelijk PikoBuy-onderzoek met bronlinks, QC-foto’s, maten en verzendplanning."},
 pl:{title:"PikoBuy Spreadsheet 2026 | Znaleziska, QC i wysyłka",description:"Niezależne badanie PikoBuy z linkami źródłowymi, zdjęciami QC, wymiarami i planowaniem wysyłki."}
};
export function generateStaticParams(){return localeList.filter(lang=>lang!=="en").map(lang=>({lang}));}
export async function generateMetadata({params}:{params:Promise<{lang:string}>}):Promise<Metadata>{const {lang}=await params;if(!isLanguage(lang))return {};const data=meta[lang] || {title:"PikoBuy Spreadsheet"};return {...data,alternates:{canonical:`https://pikobuyspreadsheet.me/${lang}`,languages:Object.fromEntries(localeList.map(code=>[code,prefix(code)||"/"]))}};}
export default async function Page({params}: {params: Promise<{lang: string}>}) {
  const {lang} = await params;
  if (!isLanguage(lang) || lang === 'en') notFound();
  if (isAdditionalLanguage(lang)) {
    return <AdditionalHome lang={lang} panels={<HomePagePanels lang={lang}
      articles={<AdditionalEditorial lang={lang} page="seo-articles" embedded/>}/>}/>;
  }
  if (expandedLocales.includes(lang)) {
    const locale = lang as ExtendedLocale;
    return <ExpandedLocalizedHome lang={locale} panels={<HomePagePanels lang={locale}
      articles={<ExpandedLocalizedGuide lang={locale} page="seo-articles" embedded/>}/>}/>;
  }
  const locale = lang as Locale;
  return <LocalizedHome lang={locale} panels={<HomePagePanels lang={locale}
    articles={<LocalizedGuide lang={locale} page="seo-articles" embedded/>}/>}/>;
}
