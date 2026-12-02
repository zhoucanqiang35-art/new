import { labels } from '../public/storefront/catalog-language.mjs';
import { catalogCategories } from '../public/storefront/catalog-categories.mjs';
import { productIdPattern, productPath, listingUrl, purchaseUrl, imageUrl, categoryOf, formatPrice, escape } from '../public/storefront/catalog-shared.mjs';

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
  return `<span class="shop-price" data-cny="${Number(row[5])}">${escape(formatPrice(Number(row[5]), 'USD', lang, rates) || t.priceUnavailable)}</span>`;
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
  return `<fieldset class="shop-variant-group"><legend>${escape(title)}</legend>
    <div class="shop-variant-grid shop-variant-${type}" data-variant-group>${choices.map(([name, photo, unavailable]) => `<button type="button" aria-pressed="false"${unavailable ? ' disabled' : ''}${photo ? ` data-variant-photo="${escape(photo)}"` : ''}>
      ${photo ? `<img src="${escape(photo)}" width="52" height="52" alt="">` : ''}<span>${escape(name)}</span></button>`).join('')}</div>
  </fieldset>`;
}

function detailPage(row, images, lang, rates, agents, variants) {
  const t = labels(lang);
  const photos = [...new Set([row[4], ...images].map(imageUrl).filter(Boolean))];
  const title = row[2];
  const browse = '/search?lang=' + lang;
  const source = escape(listingUrl(row[1]));
  const shopping = escape(purchaseUrl(row[1]));
  const thumb = (photo, index) => `<a class="shop-thumb" href="${escape(photo)}" data-gallery="${index}" aria-label="${escape(t.photos)} ${index + 1}"${index === 0 ? ' aria-current="true"' : ''}><img src="${escape(photo)}" alt="" width="64" height="64"></a>`;
  const detailPhotos = [...new Set(images.map(imageUrl).filter(Boolean))];
  const pictures = detailPhotos.length ? detailPhotos : photos;
  const body = `<main class="wrap shop product-page">
    <a class="shop-back" href="${browse}">← ${escape(t.catalog)}</a>
    <div class="shop-product">
      <div class="shop-gallery" aria-label="${escape(t.photos)}" data-shop-gallery>
        ${photos.length ? `<a class="shop-photo" href="${escape(photos[0])}" target="_blank" rel="noopener"><img src="${escape(photos[0])}" alt="${escape(title)}" width="600" height="600" fetchpriority="high"></a>
        ${photos.length > 1 ? `<div class="shop-gallery-nav"><button type="button" data-step="-1" aria-label="${escape(t.previous)}">‹</button><div class="shop-thumbs">${photos.map(thumb).join('')}</div><button type="button" data-step="1" aria-label="${escape(t.next)}">›</button></div>` : ''}` : `<p>${escape(t.empty)}</p>`}
      </div>
      <div class="shop-info"><h1>${escape(title)}</h1>
        <p class="shop-product-id">${escape(t.id)} <bdi>${row[1]}</bdi></p>${priceMarkup(row, lang, rates)}
        <a class="button shop-primary-buy" href="${shopping}" target="_blank" rel="sponsored noopener">${escape(t.buy)}</a>
        <div class="shop-detail-actions">
          <details class="shop-agents"><summary>${escape(t.other)}</summary><div class="shop-agent-links">${agentLinks(agents, row[1])}</div></details>
          <button type="button" class="shop-copy" data-copy-link="${source}">${escape(t.copy)}</button>
        </div>
        <p role="status" class="shop-copy-status" data-copy-status></p>
        ${optionGroup(variants?.style, 'style', t.style)}
        ${optionGroup(variants?.size, 'size', t.size)}
        <div class="shop-source-row"><a href="${source}" target="_blank" rel="noopener">${escape(t.source)} · Weidian ↗</a></div>
      </div>
    </div>
    ${pictures.length ? `<section class="shop-detail-photos"><div class="shop-detail-heading"><h2>${escape(t.photos)}</h2><span>${new Intl.NumberFormat(lang).format(pictures.length)}</span></div><div class="shop-detail-grid">${pictures.map(photo => `<a href="${escape(photo)}" target="_blank" rel="noopener"><img src="${escape(photo)}" alt="${escape(t.photos)}" width="220" height="220"></a>`).join('')}</div></section>` : ''}
  </main>`;
  return { title, body, image: photos[0] };
}

export async function catalogPage(url, path, lang, env) {
  const t = labels(lang);
  if (path === '/image-search') {
    return { title: t.image, body: `<main class="wrap shop" data-image-search><h1>${escape(t.image)}</h1>
      <label class="shop-upload"><span>${escape(t.drop)}</span><input type="file" accept="image/*" aria-label="${escape(t.upload)}"><img hidden alt=""></label>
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
  const [shard, agents, variantRecords] = await Promise.all([
    jsonAsset(env, url, `/data/details-${Number(row[0]) % 16}.json`).catch(() => ({})),
    jsonAsset(env, url, '/data/purchase-agents.json'),
    jsonAsset(env, url, '/data/variants.json').catch(() => ({})),
  ]);
  return detailPage(row, shard[row[0]]?.[1] ?? [], lang, rateSnapshot.rates, agents, variantRecords[id]);
}
