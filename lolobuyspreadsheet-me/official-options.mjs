import { listingUrl } from './assets/catalog-shared.mjs';

const crawler = 'https://www.lolobuy.com/prod-api/user/crawler/';
const pending = new Map();
const cache = new Map();
const preparing = new Map();
let pauseUntil = 0;

function photoUrl(value) {
  if (typeof value !== 'string' || !value) return '';
  try {
    const url = new URL(value, 'https://si.geilicdn.com');
    return url.protocol === 'https:' && !url.port && !url.username && !url.password
      && (url.hostname === 'geilicdn.com' || url.hostname.endsWith('.geilicdn.com')) ? url.href : '';
  } catch {
    return '';
  }
}

function readGroups(product) {
  const groups = Array.isArray(product.propNameValues) ? product.propNameValues : [];
  const photos = product.propImages ?? {};
  return groups.flatMap(group => {
    if (!group || typeof group.propName !== 'string' || !Array.isArray(group.valueList)) return [];
    const choices = group.valueList.flatMap(value => {
      if (!value || typeof value.valueName !== 'string') return [];
      return [[value.valueName, photoUrl(photos[`${group.propId}:${value.valueId}`])]];
    });
    return choices.length ? [{ name: group.propName, choices }] : [];
  });
}

async function officialRequest(path, params, signal) {
  const url = new URL(path, crawler);
  url.search = new URLSearchParams(params);
  const response = await fetch(url, { signal, redirect: 'manual', headers: { Accept: 'application/json' } });
  if (response.status === 429 || response.status === 403) pauseUntil = Date.now() + 60_000;
  if (!response.ok) throw new Error(`LoloBuy ${path} returned HTTP ${response.status}`);
  const result = await response.json();
  if (result.code === 429 || result.code === 403) pauseUntil = Date.now() + 60_000;
  if (result.code !== 200) throw new Error(`LoloBuy ${path} returned code ${Number(result.code) || 'unknown'}`);
  return result.data;
}

async function retrieve(id) {
  const signal = AbortSignal.timeout(13_000);
  try {
    const query = () => officialRequest('detailQuery', { shopSource: 'wd', itemId: id }, signal);
    let item = await query();
    if (!item) {
      if ((preparing.get(id) ?? 0) <= Date.now()) {
        if (preparing.size >= 256) preparing.delete(preparing.keys().next().value);
        preparing.set(id, Date.now() + 20_000);
        const accepted = await officialRequest('itemGet', { url: listingUrl(id) }, signal);
        if (String(accepted?.itemId) !== id || accepted.shopSource !== 'wd') {
          preparing.delete(id);
          return [];
        }
      }
      for (const delay of [400, 900, 1800]) {
        await new Promise(resolve => setTimeout(resolve, delay));
        item = await query();
        if (item) break;
      }
      if (!item) return null;
    }
    preparing.delete(id);
    if (String(item.itemId) !== id || (item.shopSource && item.shopSource !== 'wd')) return [];
    return readGroups(item);
  } catch (error) {
    if (signal.aborted) return null;
    preparing.delete(id);
    throw error;
  }
}

export async function officialOptions(id) {
  const cached = cache.get(id);
  if (cached && cached.expires > Date.now()) return cached.groups;
  cache.delete(id);
  if (!pending.has(id)) {
    if (pending.size >= 4 || Date.now() < pauseUntil) throw new Error('LoloBuy options are temporarily unavailable');
    pending.set(id, retrieve(id).then(groups => {
      if (groups) {
        if (cache.size >= 256) cache.delete(cache.keys().next().value);
        cache.set(id, { groups, expires: Date.now() + (groups.length ? 900_000 : 120_000) });
      }
      return groups;
    }).finally(() => pending.delete(id)));
  }
  return pending.get(id);
}
