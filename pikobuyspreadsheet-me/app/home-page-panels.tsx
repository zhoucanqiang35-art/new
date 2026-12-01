import { ChevronDown } from 'lucide-react';
import { CatalogListing } from './catalog-pages';
import { ImageSearch } from './catalog-client';
import { labels, prefix, type Language } from './catalog-language';
import FaqPage from './faq-page';

export default function HomePagePanels({lang, articles}: {
  lang: Language;
  articles: React.ReactNode;
}) {
  const t = labels(lang);
  const root = prefix(lang);
  const sections = [
    {route: 'search', title: t.catalog, body: <div className="piko-catalog-page"><CatalogListing lang={lang}/></div>},
    {route: 'image-search', title: t.image, body: <ImageSearch lang={lang}/>},
    {route: 'faq', title: t.faq, body: <FaqPage lang={lang} embedded/>},
    {route: 'seo-articles', title: t.articles, body: articles},
  ];

  return <section className="home-page-panels" aria-label={t.catalog + ' · ' + t.articles}>
    {sections.map(({route,title,body}) => <details className="home-page-panel" key={route} id={'home-' + route}>
      <summary><h2>{title}</h2><ChevronDown size={20} aria-hidden="true"/></summary>
      <div className="home-page-panel-content">
        <a className="home-page-panel-link" href={root+'/'+route}>{title} ↗</a>
        {body}
      </div>
    </details>)}
  </section>;
}
