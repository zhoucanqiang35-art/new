import {parseOfficialOptions} from './official-product.js';

const main = 'https://findspreadsheet.com';
const official = 'https://www.usfans.com';
const categoryNames = new Set(['shoes', 'jackets', 't-shirts', 'hoodies-sweaters', 'pants-shorts', 'headwear', 'accessories', 'electronics', 'jersey', 'ShortSets', 'other-stuff']);
const specialtyCategories = new Map([
  ['bags', /\b(?:bags?|backpacks?|totes?|crossbod(?:y|ies)|handbags?|satchels?|rucksacks?)\b/i],
  ['watches', /\b(?:watches|watch|wristwatches?|timepieces?)\b/i],
]);
let catalogPromise;
const json = (data, status = 200, seconds = 0) => Response.json(data, {
  status, headers: {'Cache-Control': seconds ? 'public, max-age=' + seconds : 'no-store'},
});

async function asset(env, url, name) {
  const response = await env.ASSETS.fetch(new Request(new URL('/data/' + name, url)));
  if (!response.ok) throw new Error('Catalog data could not be loaded');
  return response.json();
}

function getCatalog(env, url) {
  catalogPromise ??= asset(env, url, 'index.json').then(rows => rows.sort((first, second) => Number(second[0]) - Number(first[0]))).catch(error => {
    catalogPromise = undefined;
    throw error;
  });
  return catalogPromise;
}

async function upstream(url, ttl = 300, timeout = 4300) {
  const response = await fetch(url, {
    headers: {Accept: 'application/json', Language: 'en', Currency: 'USD'},
    signal: AbortSignal.timeout(timeout),
    ...(ttl ? {cf: {cacheEverything: true, cacheTtlByStatus: {'200-299': ttl, '400-599': 0}}} : {cache:'no-store'}),
  });
  if (!response.ok) throw new Error('Upstream unavailable');
  return response.json();
}

function photo(value, base = main) {
  if (!value || typeof value !== 'string') return '';
  try {
    const url = new URL(value, base);
    return url.protocol === 'https:' && !url.username && !url.password ? url.href : '';
  } catch { return ''; }
}

const photos = values => [...new Set(values.map(value => photo(value)).filter(Boolean))];
const price = value => Number(value) > 0 ? Number(value) : null;

function purchaseLink(candidate, itemId) {
  if (candidate) {
    const match = candidate.match(/^https:\/\/(?:www\.)?usfans\.com\/product\/(\d{1,2})\/(\d{6,16})(?:[/?#]|$)/);
    if (match) return [match[1], match[2]];
  }
  return /^\d{6,16}$/.test(itemId || '') ? ['3', itemId] : [];
}

const officialFixtures = new Set(['7528003957', '7872202082', '7857789312', '7866912355', '7403416956']);

async function officialProduct(channel, itemId, env, url) {
  if (!itemId) return null;
  const path = '/api/goods/info?' + new URLSearchParams({channel, goodsId: itemId});
  const matched = data => String(data?.goodsId) === itemId && (data.channel == null || String(data.channel) === channel);
  for (const origin of [official, 'https://usfans.com']) {
    try {
      const data = (await upstream(origin + path)).data;
      if (matched(data) && (data.properties?.length || !officialFixtures.has(itemId))) return data;
    } catch {}
  }
  if (channel === '3' && officialFixtures.has(itemId)) {
    const saved = (await asset(env, url, 'usfans-' + itemId + '.json')).data;
    if (matched(saved)) return saved;
  }
  return null;
}

async function listingPurchase(record) {
  if (!record?.source || record.item) return '';
  try {
    const response = await fetch(new URL(record.source, main), {signal: AbortSignal.timeout(2500)});
    if (!response.ok) return '';
    const html = await response.text();
    if (!html.includes('data-cart-id="' + record.id + '"')) return '';
    return html.match(/https:\/\/(?:www\.)?usfans\.com\/product\/\d{1,2}\/\d{6,16}(?=["'?#/])/i)?.[0] || '';
  } catch { return ''; }
}

function catalogRow([id, item, title, source, image, cny, usd]) {
  return {id, title: String(title || item || id).trim(), image: photo(image), source, item, cny, usd};
}

async function search(url, env) {
  const query = (url.searchParams.get('q') || '').trim().slice(0, 140);
  const category = url.searchParams.get('category') || '';
  if (category && !categoryNames.has(category) && !specialtyCategories.has(category)) return json({error: 'category'}, 404);
  const item = query.match(/(?:itemID=|\/product\/\d+\/)(\d{6,16})/i)?.[1]
    || (/^\d{6,16}$/.test(query) ? query : '');
  const terms = (item || query).toLowerCase().split(/\s+/).filter(Boolean);
  const rows = (await getCatalog(env, url)).filter(([id, number, title, source]) => {
    if (specialtyCategories.has(category)) {
      if (!specialtyCategories.get(category).test([title, source.replace(/-/g, ' ')].join(' '))) return false;
    } else if (category && !source.startsWith('/' + category + '/')) return false;
    const haystack = [title, source.replace(/-/g, ' '), id, number].join(' ').toLowerCase();
    return terms.every(term => haystack.includes(term));
  });
  if (!rows.length && item && !category) {
    const data = await officialProduct('3', item, env, url);
    if (data) {
      const offers = (data.skuList || []).filter(sku => sku.stock !== 0)
        .map(sku => price(sku.convertedDiscountPrice) || price(sku.convertedPrice)).filter(Boolean);
      const usd = offers.length ? Math.min(...offers) : price(data.convertedPrice);
      rows.push([item, item, data.titleEn || data.title, '', data.images?.[0], price(data.price), usd]);
    }
  }
  const page = Math.min(600, Math.max(1, Number.parseInt(url.searchParams.get('page'), 10) || 1));
  const size = 24;
  return json({products: rows.slice((page - 1) * size, page * size).map(catalogRow), page, total: rows.length, more: rows.length > page * size}, 200, 180);
}

async function product(url, env) {
  const id = url.searchParams.get('id') || '';
  if (!/^\d{1,16}$/.test(id)) return json({error: 'product'}, 404);
  const row = (await getCatalog(env, url)).find(record => record[0] === id || record[1] === id);
  const record = row ? catalogRow(row) : null;
  const [channel, item] = purchaseLink(await listingPurchase(record), record ? record.item : id);
  const [data, pack, backup] = await Promise.all([
    officialProduct(channel, item, env, url),
    record ? asset(env, url, 'details-' + (Number(record.id) % 16) + '.json').catch(() => ({})) : {},
    item ? asset(env, url, 'snapshot.json').then(records => records[item]).catch(() => null) : null,
  ]);
  const listingPhotos = pack[record?.id]?.[1] || [];
  if (!record && !data) return json({error: 'product'}, 404);
  const {options: officialOptions, skus} = parseOfficialOptions(data);
  const backupGroups = [['Style', backup?.styles], ['Size', backup?.sizes?.map(size => [size, ''])]];
  const options = officialOptions.length ? officialOptions : backupGroups.filter(([, values]) => values?.length).map(([name,values]) => ({
    name,
    values: values.map(([name, image], index) => ({id: String(index), name, image: photo(image)})),
  }));
  const prices = skus.map(sku => sku.usd).filter(Boolean);
  const descriptionPhotos = [...(data?.description || '').matchAll(/<img\b[^>]*\bsrc=["']([^"']+)["']/gi)].map(match => match[1]);
  const gallery = [data?.images || [], backup?.gallery || [], [...listingPhotos, record?.image, ...descriptionPhotos]]
    .map(photos).find(images => images.length) || [];
  const detail = photos(descriptionPhotos.length ? descriptionPhotos : listingPhotos.length ? listingPhotos : gallery).slice(0, 32);
  return json({
    id: record?.id || item, item, channel, source: record?.source, title: record?.title || data.titleEn || data.title,
    originalTitle: data?.title, gallery, detail, options, skus, officialOptions: officialOptions.length > 0,
    usd: prices.length ? Math.min(...prices) : price(data?.convertedPrice) || null,
    range: prices.length ? Math.min(...prices) !== Math.max(...prices) : false,
    cny: record?.cny || price(data?.price),
    buy: item ? official + '/product/' + channel + '/' + item : '',
    listing: record?.source ? new URL(record.source, main).href : '',
  }, 200, 120);
}

function qcGroup(label) {
  return label.split(/[;；]/).map(part => part.trim())
    .flatMap(part => {
      const match = part.match(/^(sku|style|colou?r|size|款式|颜色|尺码|尺寸)(?:[:：]\s*|\s+)([^|]+)$/i);
      return match ? [match[1] + ': ' + match[2].trim()] : [];
    }).join(' · ');
}

async function qc(url, env) {
  const id = url.searchParams.get('item') || '';
  if (!/^\d{6,16}$/.test(id)) return json({error: 'product'}, 404);
  const refresh = url.searchParams.get('refresh') === '1';
  let status = 'unavailable';
  try {
    const data = await upstream(main + '/qcradar-qc.php?item=' + id, refresh ? 0 : 120, 8000);
    if (String(data.itemId) !== id || data.platform !== 'weidian') throw new Error('QC item mismatch');
    if (data.status === 'ready') {
      const manifest = await asset(env, url, 'qc-thumbnails.json').catch(() => ({}));
      const thumbnails = new Set(manifest[id] || []);
      const seen = new Set();
      const entries = [];
      for (const record of data.images || []) {
        if (record.isVideo || record.mimeType?.startsWith('video/')) continue;
        const image = photo(record.display);
        const key = typeof record.mediaId === 'string' && /^[\da-f]{8}(?:-[\da-f]{4}){3}-[\da-f]{12}$/i.test(record.mediaId)
          ? record.mediaId : '';
        if (!image || seen.has(image) || (key && seen.has(key))) continue;
        seen.add(image);
        if (key) seen.add(key);
        const label = typeof record.skuLabel === 'string' ? record.skuLabel.slice(0, 200) : '';
        entries.push({
          id: key || String(entries.length),
          image,
          thumbnail: key && thumbnails.has(key) ? '/qc-thumbnails/' + id + '/' + key + '.webp' : '',
          group: qcGroup(label),
          takenAt: typeof record.takenAt === 'string' ? record.takenAt.match(/^\d{4}-\d{2}-\d{2}/)?.[0] || '' : '',
        });
      }
      if (entries.length) return json({images: entries.map(entry => entry.image), entries, status: 'ready'}, 200, refresh ? 0 : 120);
    }
    status = data.status === 'none' ? 'none'
      : data.status === 'pending' || data.mirrorPending ? 'pending' : 'unavailable';
  } catch {}

  if (status !== 'none') {
    const cache = await asset(env, url, 'qc-photo-cache.json').catch(() => ({}));
    const entries = (cache[id] || []).map(([key, group, takenAt]) => {
      const thumbnail = '/qc-thumbnails/' + id + '/' + key + '.webp';
      return {id: key, image: thumbnail, thumbnail, group, takenAt};
    });
    if (entries.length) {
      return json({images: entries.map(entry => entry.image), entries, status: 'ready', cached: true}, 200, refresh ? 0 : 60);
    }
  }
  return json({images: [], entries: [], status});
}

async function rates(url, env) {
  try {
    const data = await upstream('https://api.frankfurter.dev/v1/latest?base=USD', 3600);
    if (data.base === 'USD' && price(data.rates?.CNY)) return json(data, 200, 3600);
  } catch {}
  return json(await asset(env, url, 'usd-rates.json'), 200, 300);
}

const imageOrigins = new Set(['si.geilicdn.com','img.alicdn.com','cbu01.alicdn.com','findspreadsheet.com']);
const imageTypes = /^image\/(?:jpeg|png|webp|avif|gif)$/i;

async function imageAsset(url) {
  const address = photo(url.searchParams.get('url'));
  if (!address) return new Response(null, {status:404});
  const remote = new URL(address);
  if (remote.port || !imageOrigins.has(remote.hostname) || !/\.(?:jpe?g|png|webp|avif|gif)$/i.test(remote.pathname)
      || (remote.hostname === 'findspreadsheet.com' && !remote.pathname.startsWith('/uploads/'))) {
    return new Response(null, {status:404});
  }
  const response = await fetch(remote, {
    redirect: 'manual', signal: AbortSignal.timeout(8500),
    cf: {cacheEverything:true, cacheTtlByStatus:{'200-299':86400,'300-599':0}},
  });
  const type = response.headers.get('Content-Type')?.split(';')[0] || '';
  const size = Number(response.headers.get('Content-Length'));
  if (!response.ok || !imageTypes.test(type) || size > 10000000) return new Response(null,{status:404});
  return new Response(response.body, {headers:{'Content-Type':type,'Cache-Control':'public, max-age=86400','X-Content-Type-Options':'nosniff'}});
}

const endpoints = new Map([['/api/catalog', search], ['/api/product', product], ['/api/qc', qc], ['/api/rates', rates], ['/api/photo', imageAsset]]);
export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const handler = endpoints.get(url.pathname);
    if (!handler) return env.ASSETS.fetch(request);
    if (request.method !== 'GET') return new Response(null, {status: 405, headers: {Allow: 'GET'}});
    try { return await handler(url, env); }
    catch { return json({error: 'temporarily unavailable'}, 503); }
  },
};
