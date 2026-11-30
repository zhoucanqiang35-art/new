const main = 'https://findspreadsheet.com';
const usfans = 'https://www.usfans.com';
const storefrontBudgetMs = 1200;
const qcBudgetMs = 1600;
const categories = {
  AllProducts: 42, shoes: 3, 'hoodies-sweaters': 68, 't-shirts': 69,
  jackets: 70, 'pants-shorts': 71, headwear: 72, accessories: 1,
  jersey: 21, ShortSets: 74, electronics: 40, 'other-stuff': 2,
};

const decode = text => text.replace(/&(?:amp|quot|apos|lt|gt|#0*39|#x27);/gi, entity =>
  ({'&amp;':'&', '&quot;':'"', '&apos;':"'", '&lt;':'<', '&gt;':'>'})[entity.toLowerCase()] ?? "'");
const attribute = (html, name) => decode(html?.match(new RegExp('(?:^|\\s)' + name + '="([^"]*)"'))?.[1] ?? '');

function photo(value, origin = main) {
  if (typeof value !== 'string' || !value) return '';
  try {
    const url = new URL(value, origin);
    if (url.protocol === 'https:' && !url.username && !url.password) return url.href;
  } catch {}
  return '';
}

function listing(value) {
  if (!value) return null;
  let url;
  try { url = new URL(value, main); } catch { return null; }
  const match = url.pathname.match(/^\/([\w-]+)\/[\w-]+-(\d+)\.html$/);
  return url.origin === main && match && Object.hasOwn(categories, match[1])
    ? { source: url.pathname, category: match[1], id: match[2] }
    : null;
}

async function upstream(url, json, signal) {
  const response = await fetch(url, {
    headers: json
      ? (new URL(url).origin === usfans ? { Accept: 'application/json', Language: 'en', Currency: 'USD' } : { Accept: 'application/json' })
      : { Accept: 'text/html' },
    signal,
    cf: { cacheEverything: true, cacheTtlByStatus: { '200-299': 180, '400-599': 0 } },
  });
  if (!response.ok) throw new Error('Source returned ' + response.status);
  return json ? response.json() : response.text();
}

function parseCards(html) {
  const products = new Map();
  for (const match of html.matchAll(/<div\s+class="product-card\b/g)) {
    const card = html.slice(match.index + match[0].length, match.index + 4500).split(/<div\s+class="product-card\b/)[0];
    const link = listing(attribute(card, 'href'));
    if (!link) continue;
    const title = decode(card.match(/<h3 class="product-name"[^>]*>([^<]*)<\/h3>/)?.[1]?.trim() ?? '');
    if (!title) continue;
    products.set(link.id, {
      ...link, title, image: photo(attribute(card, 'data-src')),
      cny: Number(card.match(/class="product-price"[^>]*>\s*([\d.]+)/)?.[1]) || null,
    });
  }
  return [...products.values()];
}

async function catalog(url, signal) {
  const q = (url.searchParams.get('q') || '').trim().slice(0, 160);
  const category = url.searchParams.get('category') || 'AllProducts';
  if (!Object.hasOwn(categories, category)) return Response.json({}, { status: 404 });
  const page = Math.min(500, Math.max(1, parseInt(url.searchParams.get('page'), 10) || 1));
  const externalId = q.match(/(?:itemID=|\/product\/\d+\/)(\d{6,15})/i)?.[1];
  const keyword = externalId || q;
  if (/^\d{4,15}$/.test(keyword) && page === 1) {
    try {
      const result = await upstream('https://usfansfindsheet.com/api/search?' + new URLSearchParams({ q: keyword }), true, signal);
      const rows = (result.products || []).filter(p => String(p.productId) === keyword || String(p.id) === keyword)
        .flatMap(p => {
          const link = listing(new URL(p.href, main).searchParams.get('source'));
          return link ? [{ ...link, title: p.title, image: photo(p.image), usd: p.priceUsd || null }] : [];
        });
      if (rows.length) return Response.json({ products: rows, page, hasNext: false });
    } catch {}
  }
  const path = q
    ? '/search.html?' + new URLSearchParams({ keywords: keyword, channelid: '2', page: String(page) })
    : '/' + category + '/' + (page > 1 ? `list_${categories[category]}_${page}/` : '');
  const html = await upstream(main + path, false, signal);
  const products = parseCards(html);
  const pager = html.match(/class="pagination"[^>]*>([\s\S]*?)<\/div>/)?.[1] || '';
  const pageNumbers = [...pager.matchAll(/(?:list_\d+_|[?&](?:amp;)?page=)(\d+)/g)].map(match => Number(match[1]));
  if (!products.length && !q && page === 1) throw new Error('Catalog unavailable');
  if (!products.length && !/product-card|product-grid|product-list|pagination/.test(html)) throw new Error('Search unavailable');
  return Response.json({ products, page, hasNext: pageNumbers.some(number => number > page) });
}

async function qualityPhotos(id, signal) {
  if (!id) return [];
  const data = await upstream(main + '/qcradar-qc.php?item=' + id, true, signal);
  if (data.platform !== 'weidian' || String(data.itemId) !== id) throw new Error('QC item mismatch');
  if (data.status === 'none' && !data.degraded) return [];
  if (data.status !== 'ready') throw new Error('QC source has not confirmed availability');
  const photos = [...new Set((data.images || [])
    .filter(image => !image.isVideo && !image.mimeType?.startsWith('video/'))
    .map(image => photo(image.display)).filter(Boolean))];
  const current = photos.filter(currentQc);
  if (photos.length && !current.length) throw new Error('QC photo links expired');
  return current.slice(0, 24);
}

async function purchaseData(channel, id, signal) {
  const query = new URLSearchParams({ channel, goodsId: id });
  const result = await upstream(usfans + '/api/goods/info?' + query, true, signal);
  const data = result.code === 200 ? result.data : null;
  if (!data || String(data.goodsId) !== id) return null;
  const prices = (data.skuList || []).filter(sku => sku.stock !== 0)
    .map(sku => Number(sku.convertedDiscountPrice || sku.convertedPrice)).filter(price => price > 0);
  return {
    images: (data.images || []).map(image => photo(image, usfans)).filter(Boolean),
    usd: prices.length ? Math.min(...prices) : Number(data.convertedPrice) || null,
    from: prices.length > 1 && Math.max(...prices) > Math.min(...prices),
  };
}

async function product(url, signal, env) {
  const link = listing(url.searchParams.get('source'));
  if (!link) return Response.json({}, { status: 404 });
  const html = await upstream(main + link.source, false, signal);
  const info = html.split('<!-- Right side product info -->')[1]?.split('<!-- SKU选择器 -->')[0];
  const cart = info?.match(/<button\b[^>]*data-cart-add[^>]*>/)?.[0];
  if (attribute(cart, 'data-cart-id') !== link.id) throw new Error('Product listing not recognised');
  const title = attribute(cart, 'data-cart-title');
  const weidian = attribute(cart, 'data-cart-weidian');
  const itemId = /^\d{6,15}$/.test(weidian) ? weidian : '';
  const explicitBuy = info?.match(/https:\/\/(?:www\.)?usfans\.com\/product\/(\d+)\/(\d{6,15})/)?.slice(1);
  const [channel, purchaseId] = explicitBuy || ['3', itemId];
  const mainGallery = html.split('<!-- Right side product info -->')[0].split('<div class="product-gallery">').at(-1);
  const sourceImages = [...new Set([...mainGallery.matchAll(/\bdata-src="([^"]+)"/g)]
    .map(match => photo(decode(match[1]))).filter(Boolean))];
  if (!sourceImages.length) {
    const thumbnail = photo(attribute(cart, 'data-cart-image'));
    if (thumbnail) sourceImages.push(thumbnail);
  }
  const [official, qc] = await Promise.allSettled([
    purchaseId ? purchaseData(channel, purchaseId, signal) : null,
    qualityPhotos(itemId, signal),
  ]);
  const matched = official.status === 'fulfilled' ? official.value : null;
  const images = matched?.images.length ? [...new Set(matched.images)] : sourceImages;
  return Response.json({
    ...link, title, itemId: itemId || purchaseId, images,
    cny: Number(attribute(cart, 'data-cart-price')) || null,
    usd: matched?.usd ?? null, from: matched?.from ?? false,
    buy: purchaseId ? usfans + '/product/' + channel + '/' + purchaseId : main + link.source,
    hasBuy: Boolean(purchaseId),
    qc: qc.status === 'fulfilled' ? qc.value : await verifiedQc(url, env, itemId),
    qcUnavailable: qc.status === 'rejected',
  });
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (!['/api/catalog', '/api/product', '/api/product-qc'].includes(url.pathname)) return env.ASSETS.fetch(request);
    if (request.method !== 'GET') return new Response(null, { status: 405, headers: { Allow: 'GET' } });
    if (url.pathname === '/api/product-qc') return catalogQc(url, env);
    try {
      const signal = AbortSignal.timeout(storefrontBudgetMs);
      return await (url.pathname === '/api/catalog' ? catalog(url, signal) : product(url, signal, env));
    } catch {
      return await snapshotResponse(url, env).catch(() => Response.json({ error: 'upstream unavailable' }, { status: 503, headers: { 'Cache-Control': 'no-store' } }));
    }
  },
};

async function snapshotAsset(url, env, file) {
  const response = await env.ASSETS.fetch(new Request(new URL('/preview-data/' + file, url)));
  if (!response.ok) throw new Error('Snapshot unavailable');
  return response.json();
}

async function snapshotProduct(url, env, link) {
  const records = await snapshotAsset(url, env, 'catalog.json');
  return records.find(item => item.id === link.id && item.source === link.source);
}

async function catalogQc(url, env) {
  const link = listing(url.searchParams.get('source'));
  if (!link) return Response.json({}, { status: 404 });
  try {
    const item = await snapshotProduct(url, env, link);
    const productId = item?.productId;
    if (!/^\d{6,15}$/.test(productId || '')) return Response.json({}, { status: 404 });
    let images;
    try {
      images = await qualityPhotos(productId, AbortSignal.timeout(qcBudgetMs));
    } catch (error) {
      images = await verifiedQc(url, env, productId);
      if (!Array.isArray(images) || !images.length) throw error;
    }
    return Response.json({ images, productId }, { headers:{ 'Cache-Control':'private, max-age=60' } });
  } catch {
    return Response.json({ error:'QC source unavailable' }, { status:503, headers:{ 'Cache-Control':'no-store' } });
  }
}

async function verifiedQc(url, env, productId) {
  if (!productId) return [];
  try {
    const backup = await snapshotAsset(url, env, 'verified-qc.json');
    const images = backup[productId];
    return Array.isArray(images) ? images.filter(path => path.startsWith('/preview-data/verified-qc/' + productId + '/')) : [];
  } catch {
    return [];
  }
}

function currentQc(value) {
  const image = photo(value);
  if (!image) return false;
  const query = new URL(image).searchParams;
  const stamp = query.get('X-Amz-Date');
  if (!stamp) return true;
  const match = stamp.match(/^(\d{4})(\d\d)(\d\d)T(\d\d)(\d\d)(\d\d)Z$/);
  return match && Date.UTC(+match[1], +match[2] - 1, +match[3], +match[4], +match[5], +match[6]) +
    Number(query.get('X-Amz-Expires')) * 1000 > Date.now() + 30000;
}

async function snapshotResponse(url, env) {
  if (url.pathname === '/api/product') {
    const link = listing(url.searchParams.get('source'));
    if (!link) return Response.json({}, { status: 404 });
    const item = await snapshotProduct(url, env, link);
    if (!item) return Response.json({}, { status: 404 });
    const itemId = /^\d{6,15}$/.test(item.productId || '') ? item.productId : '';
    const buy = itemId ? usfans + '/product/3/' + itemId : '';
    const image = photo(item.image);
    const images = image ? [image] : [];
    const backupQc = await verifiedQc(url, env, itemId);
    return Response.json({
      ...link, title:item.title, itemId, hasBuy: Boolean(buy), buy: buy || main + link.source,
      images, cny:Number(item.sourcePrice) || null,
      qc:backupQc, qcUnavailable:true,
    });
  }
  const products = await snapshotAsset(url, env, 'catalog.json');
  const category = url.searchParams.get('category') || 'AllProducts';
  const raw = (url.searchParams.get('q') || '').trim().slice(0, 160);
  const query = raw.match(/(?:itemID=|\/product\/\d+\/)(\d{6,15})/i)?.[1] || raw;
  const terms = query.toLowerCase().split(/\s+/).filter(Boolean);
  const limit = 30;
  const page = Math.min(500, Math.max(1, parseInt(url.searchParams.get('page'), 10) || 1));
  const matching = products.filter(item => {
    const path = listing(item.source);
    if (!path || (!terms.length && category !== 'AllProducts' && path.category !== category)) return false;
    const text = [item.title, item.id, item.productId, path.category].join(' ').toLowerCase();
    return terms.every(term => text.includes(term));
  });
  return Response.json({
    products:matching.slice((page - 1) * limit, page * limit).map(item => ({
      ...listing(item.source), title:item.title, image:photo(item.image), cny:Number(item.sourcePrice) || null,
    })),
    page, hasNext:matching.length > page * limit,
  });
}
