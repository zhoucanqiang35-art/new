import homeProducts from "../app/data/home-products.json" with { type: "json" };
import { labels } from '../public/storefront/catalog-language.mjs';
import { catalogCategories } from '../public/storefront/catalog-categories.mjs';
import { productIdPattern, productPath, listingUrl, purchaseUrl, imageUrl, homePhoto, categoryOf, formatPrice, escape } from '../public/storefront/catalog-shared.mjs';

import { officialProductMedia } from './official-options.mjs';
import { productQcPhotos } from './product-qc.mjs';

export { escape } from '../public/storefront/catalog-shared.mjs';

const assetCache = new Map();
export function jsonAsset(env, url, path) {
  if (!env?.ASSETS) return Promise.reject(new Error('Asset binding unavailable'));
  if (!assetCache.has(path)) {
    const pending = env.ASSETS.fetch(new Request(new URL(path, url))).then(response => {
      if (!response.ok) throw new Error(`Could not load ${path}`);
      if (path.endsWith('.gz')) {
        const data = response.body.pipeThrough(new DecompressionStream('gzip'));
        return new Response(data).json();
      }
      return response.json();
    }).catch(error => {
      assetCache.delete(path);
      throw error;
    });
    assetCache.set(path, pending);
  }
  return assetCache.get(path);
}

export function searchForm(lang, query = '', category = '') {
  const t = labels(lang);
  return `<form class="search" method="get" action="/search">
    <input type="hidden" name="lang" value="${lang}">
    ${category ? `<input type="hidden" name="category" value="${escape(category)}">` : ''}
    <input type="search" name="q" maxlength="300" value="${escape(query)}" aria-label="${escape(t.search)}" placeholder="${escape(t.hint)}">
    <button type="submit">${escape(t.search)}</button>
  </form>`;
}

function priceMarkup(row, lang, rates) {
  const t = labels(lang);
  return `<span class="shop-price" data-cny="${Number(row[5])}" data-main-weidian-id="${escape(row[1])}">${escape(formatPrice(Number(row[5]), 'USD', lang, rates) || t.priceUnavailable)}</span>`;
}

function card(row, lang, rates) {
  const photo = imageUrl(row[4]);
  return `<a class="shop-card" href="${productPath(row[1], lang)}">
    ${photo ? `<img src="${escape(photo)}" alt="" loading="lazy" width="240" height="240">` : '<span class="shop-card-placeholder"></span>'}
    <span class="shop-card-title">${escape(row[2])}</span>${priceMarkup(row, lang, rates)}
  </a>`;
}

const pageSize = 28;
function searchPage(rows, url, lang, rates) {
  const t = labels(lang);
  const query = (url.searchParams.get('q') ?? '').trim().slice(0, 300);
  const categoryOptions = catalogCategories(lang);
  const categoryLabels = new Map(categoryOptions);
  const selectedCategory = categoryOptions.find(([key]) => key && key === url.searchParams.get('category'));
  const [category, categoryName] = selectedCategory ?? ['', null];
  const id = query.match(/^(\d{6,16})$/)?.[1] ?? query.match(/[?&]itemID=(\d{6,16})(?=&|#|$)/i)?.[1];
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  const found = rows.filter(row => {
    if (category && categoryOf(row) !== category) return false;
    if (id) return row[1] === id;
    const haystack = [row[2], row[3].replace(/[-/]/g, ' '), categoryLabels.get(categoryOf(row))].join(' ').toLowerCase();
    return words.every(word => haystack.includes(word));
  });
  const title = query ? t.results : categoryName || t.catalog;
  const lastPage = Math.max(1, Math.ceil(found.length / pageSize));
  const page = Math.max(1, Math.min(lastPage, Number.parseInt(url.searchParams.get('page'), 10) || 1));
  const number = new Intl.NumberFormat(lang);
  const link = (newPage, newCategory = category) => {
    const params = new URLSearchParams({lang});
    if (query) params.set('q', query);
    if (newCategory) params.set('category', newCategory);
    if (newPage > 1) params.set('page', newPage);
    return escape('/search?' + params);
  };
  const tabs = categoryOptions.map(([key, name]) =>
    `<a href="${link(1, key)}"${key === category ? ' aria-current="page"' : ''}>${escape(name)}</a>`).join('');
  const body = `<main class="wrap shop"><h1>${escape(title)}</h1>${searchForm(lang, query, category)}
    <div class="shop-filters">${tabs}</div>
    ${found.length ? `<p class="shop-count">${number.format(found.length)}</p><div class="shop-grid">${found.slice((page - 1) * pageSize, page * pageSize).map(row => card(row, lang, rates)).join('')}</div>` : `<p role="status">${escape(t.empty)}</p>`}
    ${lastPage > 1 ? `<div class="shop-pages">${page > 1 ? `<a href="${link(page - 1)}">${escape(t.previous)}</a>` : ''}<span>${number.format(page)} / ${number.format(lastPage)}</span>${page < lastPage ? `<a href="${link(page + 1)}">${escape(t.next)}</a>` : ''}</div>` : ''}
    </main>`;
  return { title, body };
}

function agentLinks(agents, id) {
  const source = encodeURIComponent(listingUrl(id));
  return agents.map(agent => {
    const target = agent.template.replaceAll('{id}', id).replaceAll('{url}', source);
    return `<a href="${escape(target)}" target="_blank" rel="noopener"><img src="/storefront/agents/${escape(agent.id)}.webp" width="22" height="22" alt=""><span>${escape(agent.name)}</span></a>`;
  }).join('');
}

function optionGroup(choices, type, title) {
  if (!choices?.length) return '';
  const buttons = choices.map(([name, photo, unavailable], index) => {
    const label = escape(name || `${title} ${index + 1}`);
    return `<button type="button" aria-pressed="false" aria-label="${label}" title="${label}"${unavailable ? ' disabled' : ''}${photo ? ` data-variant-photo="${escape(photo)}"` : ''}>
      ${photo ? `<img src="${escape(photo)}" width="68" height="68" alt="" decoding="async">` : ''}<span${photo ? ' hidden' : ''}>${label}</span></button>`;
  }).join('');
  return `<fieldset class="shop-variant-group"><legend>${escape(title)}</legend>
    <div class="shop-variant-grid shop-variant-${type}" data-variant-group>${buttons}</div></fieldset>`;
}

function hasOptionPhotos(groups) {
  return groups.some(group => group.choices.some(([, photo]) => photo));
}

function optionGroups(groups, t) {
  return groups.map(({ name, choices }) => {
    const photos = choices.some(([, photo]) => photo);
    const title = /^(?:(?:shoe|clothing)\s*)?size$|^(?:尺码|尺寸)$/i.test(name) ? t.size
      : /^(?:style(?:[- /]+color|\s+\d+)?|colou?r)$|^(?:款式|颜色|款式颜色)$/i.test(name) ? t.style : name;
    return optionGroup(choices, photos ? 'style' : 'size', title);
  }).join('');
}

export async function productOptionsResponse(url, id, lang, env) {
  const headers = { 'cache-control': 'no-store', 'x-robots-tag': 'noindex' };
  if (!productIdPattern.test(id)) return new Response(null, { status: 404, headers });
  try {
    const index = await jsonAsset(env, url, '/data/index.json');
    const product = index.find(row => row[1] === id);
    if (!product) return new Response(null, { status: 404, headers });
    const media = await officialProductMedia(id);
    if (media === null) return new Response(null, { status: 202, headers });
    if (!media.photos.length && !media.groups.length) return new Response(null, { status: 204, headers });
    const t = labels(lang);
    return Response.json({
      gallery: media.photos.length ? galleryMarkup(media.photos, product[2], t) : '',
      options: optionGroups(media.groups, t),
    }, { headers });
  } catch {
    return new Response(null, { status: 503, headers });
  }
}

export async function productQcResponse(url, id, env) {
  const headers = { 'cache-control': 'no-store', 'x-robots-tag': 'noindex' };
  if (!productIdPattern.test(id)) return new Response(null, { status: 404, headers });
  try {
    const index = await jsonAsset(env, url, '/data/index.json');
    if (!index.some(row => row[1] === id)) return new Response(null, { status: 404, headers });
    const snapshot = await jsonAsset(env, url, '/data/qc-photos.json').catch(() => ({}));
    const savedPhotos = snapshot[id];
    const photos = savedPhotos?.length ? savedPhotos : await productQcPhotos(id);
    return Response.json(photos, { headers });
  } catch {
    return new Response(null, { status: 503, headers });
  }
}

function galleryMarkup(photos, title, t) {
  if (!photos.length) return `<p>${escape(t.empty)}</p>`;
  const thumbs = photos.map((photo, index) => `<a class="shop-thumb" href="${escape(photo)}" data-gallery="${index}" aria-label="${escape(t.photos)} ${index + 1}"${index === 0 ? ' aria-current="true"' : ''}><img src="${escape(photo)}" alt="" width="64" height="64"></a>`).join('');
  return `<a class="shop-photo" href="${escape(photos[0])}" target="_blank" rel="noopener"><img src="${escape(photos[0])}" alt="${escape(title)}" width="600" height="600" fetchpriority="high"></a>
    <div class="shop-gallery-nav"${photos.length === 1 ? ' data-single-photo' : ''}><button type="button" data-step="-1" aria-label="${escape(t.previous)}" ${photos.length === 1 ? 'hidden' : ''}>‹</button><div class="shop-thumbs">${thumbs}</div><button type="button" data-step="1" aria-label="${escape(t.next)}" ${photos.length === 1 ? 'hidden' : ''}>›</button></div>`;
}

function detailPage(row, images, lang, rates, agents, variants = [], savedGallery = []) {
  const t = labels(lang);
  const photos = [...new Set([row[4], ...images].map(imageUrl).filter(Boolean))];
  const title = row[2];
  const browse = '/search?lang=' + lang;
  const source = escape(listingUrl(row[1]));
  const shopping = escape(purchaseUrl(row[1]));
  const gallery = savedGallery.length ? savedGallery : photos;
  const galleryCount = new Intl.NumberFormat(lang).format(gallery.length);
  const detailImages = gallery.map((photo, index) =>
    `<a href="${escape(photo)}" target="_blank" rel="noopener"><img src="${escape(photo)}" alt="${escape(t.photos)} ${index + 1}" width="220" height="220" loading="lazy" decoding="async"></a>`
  ).join('');
  const savedOptionPhotos = hasOptionPhotos(variants);
  const body = `<main class="wrap shop product-page">
    <a class="shop-back" href="${browse}">← ${escape(t.catalog)}</a>
    <div class="shop-product">
      <div class="shop-visual">
        <h1>${escape(title)}</h1>
        <div class="shop-gallery" aria-label="${escape(t.photos)}" data-shop-gallery>${galleryMarkup(gallery, title, t)}</div>
      </div>
      <div class="shop-info">
        <p class="shop-product-id">${escape(t.id)} <bdi>${row[1]}</bdi></p>${priceMarkup(row, lang, rates)}
        <a class="button shop-primary-buy" href="${shopping}" target="_blank" rel="sponsored noopener">${escape(t.buy)}</a>
        <div class="shop-detail-actions">
          <details class="shop-agents"><summary>${escape(t.other)}</summary><div class="shop-agent-links">${agentLinks(agents, row[1])}</div></details>
          <button type="button" class="shop-copy" data-copy-link="${source}">${escape(t.copy)}</button>
        </div>
        <p role="status" class="shop-copy-status" data-copy-status></p>
        <div class="shop-product-options"${savedOptionPhotos && savedGallery.length ? '' : ` data-product-options="${row[1]}"`}>
          <div data-listing-options${savedOptionPhotos ? ' hidden' : ''}>${optionGroup(photos.map(photo => ['', photo]), 'style', t.photos)}</div>
          <div data-official-options>${optionGroups(variants, t)}</div>
        </div>
        <div class="shop-source-row"><a href="${source}" target="_blank" rel="noopener">${escape(t.source)} · Weidian ↗</a></div>
      </div>
    </div>
    <section class="shop-detail-photos" data-qc-product="${row[1]}">
      <div class="shop-detail-heading"><h2 data-photo-heading>${escape(t.photos)}</h2><span data-photo-count${gallery.length ? '' : ' hidden'}>${escape(galleryCount)}</span></div>
      <p role="status" data-qc-status${gallery.length ? ' hidden' : ''}>${escape(t.qcEmpty)}</p>
      <div class="shop-detail-grid" data-detail-images>${detailImages}</div>
      <div class="shop-detail-grid" data-qc-images hidden></div>
    </section>
  </main>`;
  return { title, body, image: gallery[0] };
}

export async function catalogPage(url, path, lang, env) {
  const t = labels(lang);
  if (path === '/image-search') {
    return { title: t.image, body: `<main class="wrap shop" data-image-search><h1>${escape(t.image)}</h1>
      <label class="shop-upload"><span>${escape(t.drop)}</span><input type="file" accept="image/*" aria-label="${escape(t.upload)}"><img hidden alt=""></label>
      <button type="button" class="shop-sample" data-sample-image="${homePhoto(homeProducts.spotlight.id)}">${escape(t.sample)}</button>
      <button type="button" data-clear hidden>${escape(t.clear)}</button><p role="status" aria-live="polite"></p><div class="shop-grid"></div></main>` };
  }
  const [index, rateSnapshot] = await Promise.all([
    jsonAsset(env, url, '/data/index.json'),
    jsonAsset(env, url, '/data/usd-rates.json'),
  ]);
  if (path === '/search') {
    const unique = new Map();
    for (const row of index) {
      if (productIdPattern.test(row[1]) && !unique.has(row[1])) unique.set(row[1], row);
    }
    return searchPage([...unique.values()], url, lang, rateSnapshot.rates);
  }
  const id = path.slice('/product/'.length);
  const row = productIdPattern.test(id) && index.find(entry => entry[1] === id);
  if (!row) return { status: 404, title: t.empty, body: `<main class="wrap shop"><h1>${escape(t.empty)}</h1>${searchForm(lang)}</main>` };
  const [shard, agents, variantRecords, galleryRecords] = await Promise.all([
    jsonAsset(env, url, `/data/details-${Number(row[0]) % 16}.json`).catch(() => ({})),
    jsonAsset(env, url, '/data/purchase-agents.json'),
    jsonAsset(env, url, '/data/variants.json').catch(() => ({})),
    jsonAsset(env, url, '/data/official-galleries.json').catch(() => ({})),
  ]);
  return detailPage(row, shard[row[0]]?.[1] ?? [], lang, rateSnapshot.rates, agents, variantRecords[id], galleryRecords[id]);
}
