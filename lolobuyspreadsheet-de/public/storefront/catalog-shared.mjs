const source = 'https://findspreadsheet.com';

export const productIdPattern = /^\d{6,16}$/;
export const registerUrl = 'https://www.lolobuy.com/index?inviteCode=199df';
export const localePath = (path, lang) => `${path}?lang=${lang}`;
export const homePhoto = id => `/storefront/home/product-${id}.webp`;
export const productPath = (id, lang) => localePath(`/product/${id}`, lang);
export const listingUrl = id => `https://weidian.com/item.html?itemID=${id}`;
export const purchaseUrl = id => `https://www.lolobuy.com/productDetail/1783404849631986?url=${encodeURIComponent(listingUrl(id))}`;
const underwear = /\b(?:under[-\s]?(?:wear|pants|garments?)|boxers?|briefs|panties|bralettes?)\b/i;
export const categoryOf = row => {
  const [category, slug] = row[3].split('/').slice(1);
  const sourceName = row[2] + ' ' + (slug ?? '').replace(/-/g, ' ');
  return underwear.test(sourceName) ? 'underwear' : category;
};
export function sellerImageUrl(value) {
  if (typeof value !== 'string' || !value) return '';
  try {
    const url = new URL(value, 'https://si.geilicdn.com');
    return url.protocol === 'https:' && !url.port && !url.username && !url.password
      && (url.hostname === 'geilicdn.com' || url.hostname.endsWith('.geilicdn.com')) ? url.href : '';
  } catch {
    return '';
  }
}

export function imageUrl(path) {
  if (typeof path !== 'string') return '';
  if (path.startsWith('/uploads/')) return source + path;
  return path.startsWith('https://') ? sellerImageUrl(path) : '';
}
export function formatPrice(price, currency, lang, rates) {
  const rate = currency === 'USD' ? 1 : rates[currency];
  if (!Number.isFinite(price) || price <= 0 || !rate || !rates.CNY) return '';
  return new Intl.NumberFormat(lang, { style: 'currency', currency, currencyDisplay: 'code' })
    .format(price * rate / rates.CNY);
}

export const escape = value => String(value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
