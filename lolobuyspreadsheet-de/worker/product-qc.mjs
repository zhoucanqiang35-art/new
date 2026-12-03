const source = 'https://findspreadsheet.com';
const mirror = 'a3146e426bcaaac6c813bbc910619829.eu.r2.cloudflarestorage.com';

export async function productQcPhotos(id) {
  const url = new URL('/qcradar-qc.php', source);
  url.searchParams.set('item', id);
  const response = await fetch(url, {
    redirect: 'error',
    headers: { accept: 'application/json' },
    signal: AbortSignal.timeout(7500),
  });
  if (!response.ok) throw new Error('QC source unavailable');
  const result = await response.json();
  if (String(result.itemId) !== id || result.platform !== 'weidian' || result.degraded) {
    throw new Error('QC source did not confirm this item');
  }
  if (result.status === 'none') return [];
  if (result.status !== 'ready' || !Array.isArray(result.images)) {
    throw new Error('QC photos unavailable');
  }

  const photos = result.images.flatMap(image => {
    if (image?.isVideo || typeof image?.display !== 'string') return [];
    try {
      const photo = new URL(image.display, source);
      if (photo.protocol !== 'https:' || photo.username || photo.password || photo.port) return [];
      if (photo.origin === source) return [photo.href];
      if (photo.hostname === mirror && photo.pathname.startsWith(`/repsradar-img/qc/weidian-${id}/`)) return [photo.href];
    } catch {
      return [];
    }
    return [];
  });
  return [...new Set(photos)];
}
