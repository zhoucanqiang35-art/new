"use client";

import { useEffect, useRef, useState, type DragEvent } from 'react';
import { Camera, Search } from 'lucide-react';
import { labels, prefix, type Language } from './catalog-language';
import { useCurrency } from './language-switcher';
import purchaseAgents from './purchase-agents.json';
import fallbackRates from '../public/data/usd-rates.json';

export type CatalogRow = [string, string, string, string, string, number?];
type Rates = {rates: Record<string, number>; date: string};
type Option = {id: string; name: string; image: string; unavailable?: boolean};
type Product = {
  id: string; title: string; gallery: string[]; detail: string[]; source: string; cny: number | null;
  options: {name: string; values: Option[]}[];
  skus: {values: string[]; cny: number | null; usd: number | null}[];
};
const itemId = /^\d{6,16}$/;
const store = 'https://findspreadsheet.com';
const market = (id: string) => 'https://weidian.com/item.html?itemID=' + id;
const buy = (id: string) => 'https://www.pikobuy.com/product/detail?' + new URLSearchParams({productUrl: market(id)});
const photo = (path: string) => path.startsWith('/') ? store + path : path;
const productUrl = (lang: Language, id: string) => prefix(lang) + '/product/' + id;
const queryId = (q: string) => q.match(/[?&]itemID=(\d{6,16})(?:[&#]|$)/i)?.[1] || (itemId.test(q) ? q : '');
const pageSize = 28;
const categoryAliases: Record<string, RegExp> = {
  shorts: /\bshorts\b/i,
  sweaters: /\b(?:sweaters?|cardigans?|jumpers?)\b/i,
  jewelry: /\b(?:jewelry|jewellery|bracelets?|necklaces?|pendants?|earrings?|rings?)\b/i,
  bags: /\b(?:bags?|backpacks?|totes?|crossbod(?:y|ies)|handbags?|satchels?|rucksacks?)\b/i,
  watches: /\b(?:watches|watch|wristwatches?|timepieces?)\b/i,
};
const queryCategories: Record<string,string> = {
  sneakers: 'shoes', '运动鞋': 'shoes', '鞋': 'shoes', 'スニーカー': 'shoes', '운동화': 'shoes',
  hoodies: 'hoodies-sweaters', '卫衣': 'hoodies-sweaters', 'パーカー': 'hoodies-sweaters', '후드티': 'hoodies-sweaters',
};
function matchesCategory(row: CatalogRow, category: string) {
  return row[3].startsWith('/' + category + '/') ||
    (Object.hasOwn(categoryAliases, category) && categoryAliases[category].test(row[2] + ' ' + row[3].replaceAll('-', ' ')));
}

async function json<T>(url: string): Promise<T> {
  const response = await fetch(url);
  if (!response.ok) throw new Error('Catalog request failed');
  return response.json();
}

let ratesRequest: Promise<Rates> | undefined;
function usePrices(lang: Language) {
  const currency = useCurrency();
  const [rates, setRates] = useState<Rates>(fallbackRates);
  useEffect(() => {
    let active = true;
    ratesRequest ??= json<Rates>('/api/catalog-rates').catch(error => { ratesRequest = undefined; throw error; });
    ratesRequest.then(data => { if (active) setRates(data); }).catch(() => {});
    return () => { active = false; };
  }, []);
  return (amount?: number | null, dollars?: number | null) => {
    const rate = currency === 'USD' ? 1 : rates?.rates[currency];
    const base = dollars || (amount && rates?.rates.CNY ? amount / rates.rates.CNY : 0);
    if (amount && currency === 'CNY') return new Intl.NumberFormat(lang, {style:'currency', currency}).format(amount);
    if (!base || !rate) return '';
    return new Intl.NumberFormat(lang, {style:'currency', currency}).format(base * rate);
  };
}

export function ProductGrid({lang, rows, catalog = false}: {lang: Language; rows: CatalogRow[]; catalog?: boolean}) {
  const format = usePrices(lang);
  return <div className={catalog ? "piko-results piko-catalog-grid" : "piko-results"}>
    {rows.filter(row => itemId.test(row[1])).map(([key, id, title, , image, cny]) => (
      <a className="piko-tile" href={productUrl(lang, id)} key={key} aria-label={title || id}>
        {image && <img src={photo(image)} alt="" width="260" height="260" loading="lazy"/>}
        <span>{title || id}</span>{format(cny) && <b>{format(cny)}</b>}
      </a>
    ))}
  </div>;
}

export function SearchResults({lang, query, category, page, initialRows}: {lang: Language; query: string; category: string; page: number; initialRows?: CatalogRow[]}) {
  const [rows, setRows] = useState<CatalogRow[]>();
  const [failed, fail] = useState(false);
  const t = labels(lang);
  useEffect(() => {
    let active = true;
    json<CatalogRow[]>('/data/index.json').then(data => { if (active) setRows(data); }).catch(() => { if (active) fail(true); });
    return () => { active = false; };
  }, []);
  const id = queryId(query);
  const terms = query.toLocaleLowerCase(lang).split(/\s+/).filter(Boolean);
  const matchedIds = new Set<string>();
  const matches = rows?.filter(row => {
    if (!itemId.test(row[1]) || matchedIds.has(row[1])) return false;
    if (category && !matchesCategory(row, category)) return false;
    const haystack = [row[1], row[2], row[3].replaceAll('-', ' ')].join(' ').toLocaleLowerCase(lang);
    const matches = id ? row[1] === id : terms.every(term => haystack.includes(term) || (Object.hasOwn(queryCategories, term) && matchesCategory(row, queryCategories[term])));
    if (matches) matchedIds.add(row[1]);
    return matches;
  });
  const pageUrl = (next: number) => prefix(lang) + '/products?' + new URLSearchParams({q:query, category, page:String(next)});
  if (failed) return <p role="alert">{t.error}</p>;
  if (!matches) return initialRows ? <ProductGrid lang={lang} catalog rows={initialRows}/> : <p role="status">{t.loading}</p>;
  if (!matches.length) return id && !category
    ? <p><a className="piko-button" href={productUrl(lang, id)}>{t.details} · {id}</a></p> : <p>{t.empty}</p>;
  const current = Math.min(page, Math.ceil(matches.length / pageSize));
  return <><ProductGrid lang={lang} catalog rows={matches.slice((current - 1) * pageSize, current * pageSize)}/>
    <nav className="piko-pager" aria-label={t.results}>
      {current > 1 && <a className="piko-button" href={pageUrl(current - 1)}>{t.previous}</a>}
      <span>{current} / {Math.ceil(matches.length / pageSize)}</span>
      {current * pageSize < matches.length && <a className="piko-button" href={pageUrl(current + 1)}>{t.next}</a>}
    </nav></>;
}

export function ImageSearch({lang}: {lang: Language}) {
  const [state, setState] = useState<{url?: string; rows?: CatalogRow[]; busy?: boolean; error?: boolean}>({});
  const input = useRef<HTMLInputElement>(null);
  const generation = useRef(0);
  const t = labels(lang);
  useEffect(() => () => { if (state.url) URL.revokeObjectURL(state.url); }, [state.url]);
  async function select(file?: File) {
    if (!file) return;
    const run = ++generation.current;
    if (!file.type.startsWith('image/') || file.size > 15000000) { setState({error:true}); return; }
    const url = URL.createObjectURL(file);
    setState({url, busy:true});
    try {
      const img = new Image();
      img.src = url;
      await img.decode();
      const {searchImage} = await import('./image-match.js');
      const {matches} = await searchImage(img);
      if (generation.current === run) setState({url, rows:matches});
    } catch { if (generation.current === run) setState({url, error:true}); }
  }
  function drop(event: DragEvent) {
    event.preventDefault();
    void select(event.dataTransfer.files[0]);
  }
  return <>
    <div className="piko-upload" onDragOver={event => event.preventDefault()} onDrop={drop}>
      <input ref={input} type="file" hidden accept="image/*" onChange={event => {
        const file = event.currentTarget.files?.[0];
        event.currentTarget.value = '';
        void select(file);
      }}/>
      {state.url ? <img className="piko-upload-preview" src={state.url} alt=""/> : <Camera size={34} aria-hidden="true"/>}
      <p>{t.drop}</p><button type="button" className="piko-button primary" onClick={() => input.current?.click()}>{t.upload}</button>
      {state.url && <button type="button" className="piko-button" onClick={() => {
        ++generation.current; if (input.current) input.current.value = ''; setState({});
      }}>{t.clear}</button>}
    </div>
    {state.busy && <p role="status">{t.loading}</p>}{state.error && <p role="alert">{t.error}</p>}
    {state.rows && <section className="piko-image-results"><h2>{t.related}</h2>
      {state.rows.length ? <ProductGrid lang={lang} rows={state.rows}/> : <p>{t.empty}</p>}</section>}
  </>;
}

export function ProductDetail({lang, id, preview}: {lang: Language; id: string; preview?: CatalogRow}) {
  const t = labels(lang);
  const format = usePrices(lang);
  const [product, setProduct] = useState<Product>();
  const [failed, setFailed] = useState(false);
  const [selected, setSelected] = useState<Record<number, string>>({});
  const [activePhoto, setActivePhoto] = useState('');
  const [variantPhoto, setVariantPhoto] = useState('');
  const [fullPhoto, setFullPhoto] = useState('');
  const [copied, setCopied] = useState(false);
  const [brokenPhotos, setBrokenPhotos] = useState<string[]>([]);
  const lightbox = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    let active = true;
    json<Product>('/api/catalog-product?id=' + id).then(data => { if (active) setProduct(data); }).catch(() => { if (active) setFailed(true); });
    return () => { active = false; };
  }, [id]);
  useEffect(() => { if (fullPhoto && !lightbox.current?.open) lightbox.current?.showModal(); }, [fullPhoto]);
  async function copyLink() {
    try { await navigator.clipboard.writeText(location.href); setCopied(true); }
    catch { window.prompt(t.copy, location.href); }
  }
  const previewImage = preview?.[4] ? photo(preview[4]) : "";
  const variantPhotos = product?.options.flatMap(group => group.values.map(option => option.image).filter(Boolean)) || [];
  const gallery = [...new Set([
    ...(product?.gallery || (previewImage ? [previewImage] : [])),
    ...(product?.detail || []),
    ...variantPhotos,
  ])].filter(image => !brokenPhotos.includes(image));
  const selectedIndex = gallery.indexOf(activePhoto);
  const current = variantPhoto && !brokenPhotos.includes(variantPhoto) ? variantPhoto : gallery[selectedIndex] || gallery[0];
  function markBroken(image: string) {
    setBrokenPhotos(previous => previous.includes(image) ? previous : [...previous, image]);
  }
  const listingPhotos = [...new Set([
    ...variantPhotos,
    ...(product?.detail || []),
    ...(product?.gallery || []),
  ])].filter(image => !brokenPhotos.includes(image));
  const chosen = Object.values(selected);
  const matching = product?.skus.filter(sku => chosen.every(value => sku.values.includes(value)));
  const amounts = matching?.map(sku => sku.cny).filter((value): value is number => Boolean(value)) || [];
  const price = format(amounts.length ? Math.min(...amounts) : product ? product.cny : preview?.[5]);
  function step(direction: number) {
    const count = gallery.length;
    if (count < 2) return;
    setVariantPhoto('');
    const index = Math.max(0, gallery.indexOf(current));
    setActivePhoto(gallery[(index + direction + count) % count]);
  }
  return <>
    <div className="piko-product-grid">
      <section className="piko-gallery" aria-label={t.photos}>
        {current ? <button type="button" className="piko-main-photo" onClick={() => setFullPhoto(current)}>
          <img src={current} alt={product?.title || preview?.[2] || t.photos} fetchPriority="high" onError={() => markBroken(current)}/>
        </button> : <div className="piko-main-photo piko-no-photo"><span>{failed || product ? t.error : t.loading}</span></div>}
        {gallery.length > 0 && <div className={gallery.length === 1 ? "piko-thumbs piko-thumbs-single" : "piko-thumbs"}>
          {gallery.length > 1 && <button type="button" className="piko-button" onClick={() => step(-1)} aria-label={t.previous}>‹</button>}
          <div>{gallery.map((image, index) => <button type="button" aria-label={t.photos + ' ' + (index + 1)}
            aria-pressed={current === image} key={image} onClick={() => { setVariantPhoto(''); setActivePhoto(image); }}><img src={image} alt="" onError={() => markBroken(image)}/></button>)}</div>
          {gallery.length > 1 && <button type="button" className="piko-button" onClick={() => step(1)} aria-label={t.next}>›</button>}
        </div>}
      </section>
      <section className="piko-purchase">
        <p className="piko-id">{t.id} <bdi>{id}</bdi></p>
        <h1>{product?.title || preview?.[2] || t.details}</h1>
        {preview && lang === "en" && <p>Compare the source listing, available options and item photos for this PikoBuy find.</p>}
        <p className="piko-price">{price || (product || failed ? t.priceUnavailable : t.loading)}</p>
        <a className="piko-button primary piko-buy" href={buy(id)} target="_blank" rel="noopener noreferrer">{t.buy}</a>
        <div className="piko-purchase-actions">
          <details><summary className="piko-button">{t.other}</summary>
            <div className="piko-agents">
              {purchaseAgents.map(agent => {
                const href = agent.template.replaceAll('{id}', id).replaceAll('{url}', encodeURIComponent(market(id)));
                return <a href={href} target="_blank" rel="noopener noreferrer" key={agent.id}>
                  <img src={'/agent-logos/' + agent.id + '.webp'} width="44" height="23" alt=""/>
                  <span>{agent.name}</span>
                </a>;
              })}
            </div>
          </details>
          <button type="button" className="piko-button" onClick={copyLink}>{copied ? t.copied : t.copy}</button>
        </div>
        {(listingPhotos.length > 0 || product) && <div className="piko-purchase-photos">
          <h2>{t.photos}</h2>
          {listingPhotos.length > 0 ? <PhotoGrid images={listingPhotos} label={t.photos} open={setFullPhoto}
            onBroken={markBroken}/> : <p role="status">{t.error}</p>}
        </div>}
        {product?.options.map((group, index) => <fieldset key={group.name}>
          <legend>{/size|尺码|尺寸/i.test(group.name) ? t.size : /style|color|colour|款式|颜色/i.test(group.name) ? t.style : group.name}</legend>
          <div className="piko-variants">{group.values.map(option => {
            const others = Object.entries(selected).filter(([key]) => Number(key) !== index).map(([,value]) => value);
            const available = !option.unavailable && (!product.skus.length || product.skus.some(sku => [option.id, ...others].every(value => sku.values.includes(value))));
            return <button key={option.id} type="button" className="piko-option" aria-pressed={selected[index] === option.id} disabled={!available} title={option.name} onClick={() => {
              const next = {...selected};
              if (next[index] === option.id) { delete next[index]; if (option.image) setVariantPhoto(''); }
              else { next[index] = option.id; if (option.image) setVariantPhoto(option.image); }
              setSelected(next);
            }}>{option.image ? <img src={option.image} alt={option.name}/> : option.name}</button>;
          })}</div>
        </fieldset>)}
      </section>
    </div>
    {!!product?.detail.length && <section className="piko-detail-images"><h2>{t.photos}</h2><PhotoGrid images={product.detail} label={t.photos} open={setFullPhoto}/></section>}
    <dialog ref={lightbox} className="piko-lightbox" onClose={() => setFullPhoto('')}>
      <form method="dialog"><button type="submit" className="piko-button">{t.close}</button></form>
      {fullPhoto && <img src={fullPhoto} alt={t.photos}/>}
    </dialog>
  </>;
}

function PhotoGrid({images, label, open, onBroken}: {images: string[]; label: string; open: (image: string) => void; onBroken?: (image: string) => void}) {
  return <div className="piko-photo-grid">{images.map((image, index) => <button key={image} type="button" onClick={() => open(image)}>
    <img src={image} alt={label + ' ' + (index + 1)} width="190" height="190" onError={onBroken ? () => onBroken(image) : undefined}/>
  </button>)}</div>;
}
