import { Camera, Grid3X3 } from 'lucide-react';
import { labels, prefix, type Language } from './catalog-language';
import SearchBox from './search-box';

export default function HomeSearch({lang = 'en', lead, children}: {
  lang?: Language;
  lead: string;
  children?: React.ReactNode;
}) {
  const t = labels(lang);
  const p = prefix(lang);
  return <section className="hero home-search">
    <h1>PikoBuy Spreadsheet</h1>
    <p className="hero-lead">{lead}</p>
    <SearchBox lang={lang}/>
    <div className="home-search-actions">
      <a className="piko-button" href={p + '/image-search'}><Camera size={17} aria-hidden="true"/>{t.image}</a>
      <a className="piko-button" href={p + '/search'}><Grid3X3 size={17} aria-hidden="true"/>{t.catalog}</a>
    </div>
    {children}
  </section>;
}
