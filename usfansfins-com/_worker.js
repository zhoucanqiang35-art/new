const catalogOrigin = 'https://findspreadsheet.com';

function qcResponse(status, images, ttl) {
  return Response.json({status, images}, {
    headers: { 'Cache-Control': ttl ? 'public, max-age=' + ttl : 'no-store' },
  });
}

async function warehousePhotos(request, ctx) {
  const url = new URL(request.url);
  const item = url.searchParams.get('item');
  if (!/^\d{6,15}$/.test(item ?? '')) return new Response(null, {status: 400});
  url.search = new URLSearchParams({item}).toString();
  const key = new Request(url);
  const cache = globalThis.caches?.default;
  const cached = await cache?.match(key);
  if (cached) return cached;

  try {
    const upstream = await fetch(catalogOrigin + '/qcradar-qc.php?item=' + item, {
      headers: {Accept:'application/json'},
      signal: AbortSignal.timeout(5000),
    });
    if (!upstream.ok) return qcResponse('unavailable', [], 0);
    const result = await upstream.json();
    if (String(result.itemId) !== item) return qcResponse('unavailable', [], 0);
    const photos = [];
    if (result.status === 'ready' && Array.isArray(result.images)) {
      for (const image of result.images) {
        if (photos.length === 24) break;
        if (typeof image?.display !== 'string' || image.isVideo || image.mimeType?.startsWith('video/')) continue;
        try {
          const url = new URL(image.display, catalogOrigin);
          if (url.protocol === 'https:' && !url.username && !url.password && !photos.includes(url.href)) photos.push(url.href);
        } catch {}
      }
    }
    const status = photos.length ? 'ready' : result.status === 'pending' ? 'pending' : 'none';
    const response = qcResponse(status, photos, photos.length ? 3600 : status === 'pending' ? 120 : 600);
    if (cache && ctx?.waitUntil) ctx.waitUntil(cache.put(key, response.clone()).catch(() => {}));
    return response;
  } catch {
    return qcResponse('unavailable', [], 0);
  }
}

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    if (url.pathname === '/api/qc') {
      if (request.method !== 'GET') return new Response(null, {status: 405, headers:{Allow:'GET'}});
      return warehousePhotos(request, ctx);
    }
    const asset = await env.ASSETS.fetch(request);
    if (url.hostname === 'usfansfins.com' || url.hostname === 'www.usfansfins.com') return asset;
    if (!asset.headers.get('Content-Type')?.includes('text/html')) return asset;
    const response = new Response(asset.body, asset);
    response.headers.set('X-Robots-Tag', 'noindex');
    return response;
  },
};
