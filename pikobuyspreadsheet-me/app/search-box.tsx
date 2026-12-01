import { Search } from 'lucide-react';
import { labels, prefix, type Language } from './catalog-language';

export default function SearchBox({ lang = 'en', query = '', category = '', button }: { lang?: Language; query?: string; category?: string; button?: string }) {
  const t = labels(lang);
  return <form className="search-box" action={prefix(lang) + '/search'} method="get" role="search" aria-label={t.search}>
    <input name="q" type="search" defaultValue={query} autoComplete="off" maxLength={180} placeholder={t.hint} aria-label={t.hint} />
    {category && <input type="hidden" name="category" value={category}/>}
    <button type="submit"><Search size={17} aria-hidden="true"/>{button || t.search}</button>
  </form>;
}
