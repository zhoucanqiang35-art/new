import type { Metadata } from 'next';
import { labels, localeList, prefix, type Language } from './catalog-language';
import { ImageSearch, ProductDetail, SearchResults } from './catalog-client';
import SearchBox from './search-box';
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

export async function CatalogSearchPage({lang = 'en', searchParams}: {lang?: Language; searchParams: SearchParams}) {
  const params = await searchParams;
  const string = (key: string) => typeof params[key] === 'string' ? params[key] : '';
  const query = (string('q') || string('keywords')).trim().slice(0, 180);
  const category = string('category').slice(0, 40);
  const page = Math.min(10000, Math.max(1, Number.parseInt(string('page'), 10) || 1));
  const t = labels(lang);
  return <><SiteHeader lang={lang}/><main className="piko-content">
    <h1>{query ? t.results : t.catalog}</h1><SearchBox lang={lang} query={query}/>
    <SearchResults lang={lang} query={query} category={category} page={page}/>
  </main><SiteFooter lang={lang}/></>;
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
