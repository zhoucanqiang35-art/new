import { imageSearchCopy } from "../../image-search-copy";
import { getEditorialArticle } from "../../editorial-content";
import { notFound } from "next/navigation";
import { locales } from "../../data";
import { categories, products, seoArticles } from "../../data";
import { LocalizedRoutePage } from "../../site-components";
import { pageMetadata } from "../../seo";
import { getLocalizedArticleMeta, getLocalizedContent } from "../../localized-content";
import { getCopy, getExtra } from "../../i18n";
const singleRoutes = ["categories","products","catalog-product","image-search","guides","shipping","countries","qc","methodology","faq","seo-articles"] as const;
export function generateStaticParams(){
  const routeParams=[
    ...singleRoutes.map((route)=>[route]),
    ...categories.map(({slug})=>["category",slug]),
    ...products.map(({slug})=>["product",slug]),
    ...seoArticles.map(({slug})=>["seo-articles",slug]),
  ];
  return locales
    .filter((item)=>item.code!=="en-US")
    .flatMap(({code})=>routeParams.map((slug)=>({locale:code,slug})));
}
export const dynamicParams=false;
export async function generateMetadata({params}:{params:Promise<{locale:string;slug:string[]}>}){
  const {locale,slug}=await params;
  if (slug[0] === "image-search") {
    const copy = imageSearchCopy(locale);
    return {...pageMetadata(locale, "image-search", copy.title, copy.drop),other:{"content-language":locale}};
  }
  if (slug[0] === "catalog-product") return { title: getExtra(locale).productDetails, robots: { index: false, follow: true } };
  if(slug[0]==="seo-articles" && slug[1]){
    const editorial=getEditorialArticle(locale,slug[1]);
    if(editorial) return {...pageMetadata(locale,slug.join("/"),editorial.title,editorial.intro),other:{"content-language":locale}};
  }
  if(locale==="es-ES"){
    const [first,second]=slug;
    const singleTitles:Record<string,string>={
      categories:"Pikobuy ropa links: categorías y hallazgos",
      products:"Hallazgos de PikoBuy: fichas y precios orientativos",
      guides:"Cómo comprar en PikoBuy desde España: guía paso a paso",
      shipping:"Envío PikoBuy a España: costes, rutas y aduanas",
      countries:"PikoBuy para España y Europa: países y rutas",
      qc:"PikoBuy QC fotos: checklist antes del envío",
      methodology:"Cómo verificamos el spreadsheet de PikoBuy",
      faq:"Preguntas frecuentes sobre PikoBuy en España",
      "seo-articles":"Guías PikoBuy en español: compra, QC y envío",
    };
    if (first === "shipping") return {...pageMetadata(locale,"shipping",singleTitles.shipping,"Compara rutas de PikoBuy a España. Calcula el peso facturable con las medidas del paquete y revisa el seguimiento, las restricciones y los posibles costes."),other:{"content-language":locale}};
    let title=singleTitles[first]||"Pikobuy Spreadsheet España";
    if(first==="category"){
      const item=categories.find((category)=>category.slug===second);
      title=item?`${item.name}: Pikobuy Spreadsheet España`:title;
    }
    if(first==="product"){
      const item=products.find((product)=>product.slug===second);
      title=item?`${item.name} | PikoBuy España`:title;
    }
    if(first==="seo-articles"){
      const item=seoArticles.find((article)=>article.slug===second);
      if(item) title=getLocalizedArticleMeta(locale,item.slug,{title:item.title,intro:item.excerpt}).title;
    }
    return {...pageMetadata(locale,slug.join("/"),title,"Guía independiente en español con enlaces verificables, controles QC, costes orientativos y límites de envío para compradores de PikoBuy en España."),other:{"content-language":locale}};
  }
  if(slug[0]==="seo-articles"&&slug[1]){
    const item=seoArticles.find((article)=>article.slug===slug[1]);
    if(item){const localized=getLocalizedArticleMeta(locale,item.slug,{title:item.title,intro:item.excerpt});return {...pageMetadata(locale,slug.join("/"),localized.title,localized.intro),other:{"content-language":locale}};}
  }
  const [route, item] = slug;
  const copy = getCopy(locale), extra = getExtra(locale), localized = getLocalizedContent(locale);
  const titleByRoute: Record<string, string> = {
    categories: extra.categories, products: extra.productDetails, guides: copy.navGuides,
    shipping: copy.navShipping, countries: copy.navCountries, qc: "PikoBuy QC",
    methodology: copy.evidence, faq: localized.faqTitle, "seo-articles": extra.seoArticles,
    product: products.find(({ slug }) => slug === item)?.name || extra.productDetails,
    category: localized.categories[categories.findIndex(({ slug }) => slug === item)] || extra.categories,
  };
  return {...pageMetadata(locale, slug.join("/"), titleByRoute[route] || extra.home, extra.researchIntro),other:{"content-language":locale}};
}
export default async function Page({params}:{params:Promise<{locale:string;slug:string[]}>}){const {locale,slug}=await params;if(locale==="en-US"||!locales.some(item=>item.code===locale))notFound();return <LocalizedRoutePage locale={locale} slug={slug}/>;}
