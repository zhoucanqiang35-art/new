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
  const shard = Number(internal) % 16;
  const [pack, indexed] = row ? await Promise.all([
    asset(env, url, 'details-' + shard + '.json'),
    asset(env, url, 'indexed-listing-' + shard + '.json'),
  ]) : [{}, {}];
  const listingPhotos = photos([...(pack[internal]?.[1] || []), image]);
  const indexedPhotos = new Set([...listingPhotos, ...(indexed[internal] || [])]);
  const gallery = photos(listing?.images || []).filter(image => indexedPhotos.has(image));
  const detailUrls = [...(listing?.description || '').matchAll(/<img\b[^>]*\bsrc=["']([^"']+)["']/gi)].map(match => match[1]);
  const detail = photos(detailUrls).filter(image => indexedPhotos.has(image));
  const {options, skus} = parseOfficialOptions(listing);
  for (const group of options) {
    for (const option of group.values) {
      if (!indexedPhotos.has(option.image)) option.image = '';
    }
  }
  return json({
    id, title: title || listing?.titleEn || listing?.title || id, gallery: gallery.length ? gallery : listingPhotos,
    detail: detail.length ? detail.slice(0, 32) : listingPhotos,
    options, skus, cny: positive(listing?.discountPrice) || positive(listing?.price) || positive(cny),
    source: source ? new URL(source, main).href : '',
  }, 200, 120);
}

async function getRates(url, env) {
  try {
    const data = await upstream('https://api.frankfurter.dev/v1/latest?base=USD', 3600);
    if (data.base === 'USD' && positive(data.rates?.CNY)) return json(data, 200, 3600);
  } catch {}
  return json(await asset(env, url, 'usd-rates.json'), 200, 300);
}

const routes = new Map([['/api/catalog-product', getProduct], ['/api/catalog-rates', getRates]]);
export async function catalogResponse(request, env, url) {
  const handler = routes.get(url.pathname);
  if (!handler) return null;
  if (request.method !== 'GET') return new Response(null, {status:405, headers:{Allow:'GET'}});
  try { return await handler(url, env); }
  catch { return json({error:'temporarily unavailable'}, 503); }
}
