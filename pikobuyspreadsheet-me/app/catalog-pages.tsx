import type { Metadata } from 'next';
import { labels, localeList, prefix, type Language } from './catalog-language';
import { ImageSearch, ProductDetail, SearchResults } from './catalog-client';
import SearchBox from './search-box';
import { catalogCategories } from './catalog-categories';
import { SiteHeader, SiteFooter } from './site-chrome';

type Query = Record<string, string | string[] | undefined>;
export type SearchParams = Promise<Query>;

export function imageMetadata(lang: Language): Metadata {
  const t = labels(lang);
  return {
    title: t.image + ' | PikoBuy Spreadsheet', description: t.drop,
    alternates: {canonical: prefix(lang) + '/image-search',
      languages: Object.fromEntries(localeList.map(code => [code, prefix(code) + '/image-search']))},
  };
}

export async function CatalogSearchPage({lang = 'en', searchParams, heading, children}: {lang?: Language; searchParams: SearchParams; heading?: string; children?: React.ReactNode}) {
  const params = await searchParams;
  const string = (key: string) => typeof params[key] === 'string' ? params[key] : '';
  const query = (string('q') || string('keywords')).trim().slice(0, 180);
  const category = string('category').slice(0, 40);
  const page = Math.min(10000, Math.max(1, Number.parseInt(string('page'), 10) || 1));
  const t = labels(lang);
  const categoryName = category && catalogCategories(lang).find(item => item.id === category)?.name;
  return <><SiteHeader lang={lang}/><main className="piko-content piko-catalog-page">
    <h1>{heading || (query ? t.results : categoryName || t.catalog)}</h1>
    <CatalogListing lang={lang} query={query} category={category} page={page}/>
    {children}
  </main><SiteFooter lang={lang}/></>;
}

export function CatalogListing({lang, query = '', category = '', page = 1}: {
  lang: Language;
  query?: string;
  category?: string;
  page?: number;
}) {
  const route = prefix(lang) + '/search';
  const filterUrl = (id: string) => {
    const params = new URLSearchParams();
    if (query) params.set('q', query);
    if (id) params.set('category', id);
    return params.size ? route + '?' + params : route;
  };
  return <>
    <SearchBox key={query} lang={lang} query={query} category={category}/>
    <nav className="catalog-category-row" aria-label={labels(lang).categories}>
      {catalogCategories(lang).map(({id,name}) => <a key={id} href={filterUrl(id)} aria-current={id === category ? 'true' : undefined}>{name}</a>)}
    </nav>
    <SearchResults lang={lang} query={query} category={category} page={page}/>
  </>;
}

export function CatalogImagePage({lang = 'en'}: {lang?: Language}) {
  return <><SiteHeader lang={lang}/><main className="piko-content">
    <h1>{labels(lang).image}</h1><ImageSearch lang={lang}/>
  </main><SiteFooter lang={lang}/></>;
}

export function CatalogProductPage({lang = 'en', id}: {lang?: Language; id: string}) {
  return <><SiteHeader lang={lang}/><main className="piko-content">
    <a className="piko-catalog-back" href={prefix(lang) + '/search'}>{labels(lang).catalog}</a>
    <ProductDetail key={id} lang={lang} id={id}/>
  </main><SiteFooter lang={lang}/></>;
}
