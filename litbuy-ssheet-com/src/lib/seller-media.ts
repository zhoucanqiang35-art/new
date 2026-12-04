const imageHosts = new Set(['si.geilicdn.com', 'img.geilicdn.com', 'findspreadsheet.com']);

interface SellerAttribute {
  attr_title: string;
  attr_values: Array<{ attr_value: string; img?: string }>;
}

function sellerImage(value: unknown) {
  if (typeof value !== 'string') return null;
  try {
    const url = new URL(value, 'https://findspreadsheet.com');
    return url.protocol === 'https:' && imageHosts.has(url.hostname) && !url.username && !url.password
      ? url.href : null;
  } catch {
    return null;
  }
}

export async function getSellerMedia(id: string) {
  const url = new URL('https://findspreadsheet.com/api/Goods/getSkuData');
  url.searchParams.set('weidian_id', id);
  const response = await fetch(url, { signal: AbortSignal.timeout(6500), credentials: 'omit' });
  if (!response.ok) return null;
  const data = await response.json();
  if (String(data.weidian_id) !== id) return null;

  const images = Array.isArray(data.images) ? data.images.map(sellerImage).filter(Boolean) as string[] : [];
  const rawGroups: SellerAttribute[] = Array.isArray(data.specifications?.attrs) ? data.specifications.attrs : [];
  const groups = rawGroups.flatMap((group) => {
    const name = typeof group.attr_title === 'string' ? group.attr_title.trim() : '';
    const values = Array.isArray(group.attr_values) ? group.attr_values : [];
    const options = values.flatMap(({ attr_value, img }) => typeof attr_value === 'string' && attr_value.trim()
      ? [{ label: attr_value.trim(), image: sellerImage(img) }]
      : []);
    return name && options.length ? [{ name, options }] : [];
  });
  return { images, groups };
}
