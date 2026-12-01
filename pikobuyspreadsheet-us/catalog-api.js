import { parseOfficialOptions } from './lib/listing-options.js';

const main = 'https://findspreadsheet.com';
const weidianId = /^\d{6,16}$/;
const json = (body, status = 200, ttl = 0) => Response.json(body, {
  status, headers: {'Cache-Control': ttl ? 'public, max-age=' + ttl : 'no-store'},
});
const asset = async (env, url, file) => {
  const response = await env.ASSETS.fetch(new Request(new URL('/data/' + file, url)));
  if (!response.ok) throw new Error('Missing catalog asset');
  return response.json();
};

async function upstream(url, ttl = 240) {
  const response = await fetch(url, {
    signal: AbortSignal.timeout(5200),
    headers: {Accept: 'application/json', Language: 'en', Currency: 'USD'},
    cf: {cacheEverything: true, cacheTtlByStatus: {'200-299': ttl, '400-599': 0}},
  });
  if (!response.ok) throw new Error('Upstream unavailable');
  return response.json();
}

function photo(value) {
  if (typeof value !== 'string' || !value) return '';
  try {
    const url = new URL(value, main);
    return url.protocol === 'https:' && !url.username && !url.password ? url.href : '';
  } catch { return ''; }
}

const photos = values => [...new Set(values.map(photo).filter(Boolean))];
function positive(value) {
  const amount = Number(value);
  return Number.isFinite(amount) && amount > 0 ? amount : null;
}

async function getProduct(url, env) {
  const id = url.searchParams.get('id') || '';
  if (!weidianId.test(id)) return json({error:'product'}, 404);
  const [index, listing] = await Promise.all([
    asset(env, url, 'index.json'),
    upstream('https://www.usfans.com/api/goods/info?channel=3&goodsId=' + id)
      .then(result => {
        const data = result.data;
        return String(data?.goodsId) === id && (data.channel == null || String(data.channel) === '3') ? data : null;
      }).catch(() => null),
  ]);
  const row = index.find(entry => entry[1] === id);
  if (!row && !listing) return json({error:'product'}, 404);
  const [internal, , title, source, image, cny] = row || [];
  const pack = row ? await asset(env, url, 'details-' + (Number(internal) % 16) + '.json').catch(() => ({})) : {};
  const gallery = photos(listing?.images || []);
  const storedPhotos = photos([...(pack[internal]?.[1] || []), image]);
  const supplements = row && storedPhotos.length < 2
    ? await asset(env, url, 'listing-photo-supplements.json').catch(() => ({}))
    : {};
  const listingPhotos = photos([...storedPhotos, ...(supplements[id] || [])]);
  const detail = photos([...(listing?.description || '').matchAll(/<img\b[^>]*\bsrc=["']([^"']+)["']/gi)].map(match => match[1]));
  const {options, skus} = parseOfficialOptions(listing);
  return json({
    id, title: title || listing?.titleEn || listing?.title || id, gallery: photos([...gallery, ...listingPhotos]),
    detail: detail.length ? detail.slice(0, 32) : listingPhotos,
    options, skus, cny: positive(listing?.discountPrice) || positive(listing?.price) || positive(cny),
    source: source ? new URL(source, main).href : '',
  }, 200, 120);
}

async function getQc(url, env) {
  const id = url.searchParams.get('id') || '';
  if (!weidianId.test(id)) return json({error:'product'}, 404);
  try {
    const data = await upstream(main + '/qcradar-qc.php?item=' + id, 120);
    if (String(data.itemId) !== id || data.platform !== 'weidian') throw new Error('Wrong QC item');
    if (data.status === 'none') return json({images:[], status:'none'}, 200, 120);
    const images = photos((data.images || []).filter(item => !item.isVideo && !item.mimeType?.startsWith('video/')).map(item => item.display));
    if (images.length) return json({images, status:'ready'}, 200, 120);
  } catch {}
  const cache = await asset(env, url, 'qc-photo-cache.json').catch(() => ({}));
  const images = (cache[id] || []).map(([key]) => '/qc-thumbnails/' + id + '/' + key + '.webp');
  return json({images, status: images.length ? 'ready' : 'unavailable'}, 200, 60);
}

async function getRates(url, env) {
  try {
    const data = await upstream('https://api.frankfurter.dev/v1/latest?base=USD', 3600);
    if (data.base === 'USD' && positive(data.rates?.CNY)) return json(data, 200, 3600);
  } catch {}
  return json(await asset(env, url, 'usd-rates.json'), 200, 300);
}

const routes = new Map([['/api/catalog-product', getProduct], ['/api/catalog-qc', getQc], ['/api/catalog-rates', getRates]]);
export async function catalogResponse(request, env, url) {
  const handler = routes.get(url.pathname);
  if (!handler) return null;
  if (request.method !== 'GET') return new Response(null, {status:405, headers:{Allow:'GET'}});
  try { return await handler(url, env); }
  catch { return json({error:'temporarily unavailable'}, 503); }
}
