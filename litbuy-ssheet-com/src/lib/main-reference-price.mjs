const source = 'https://findspreadsheet.com/api/Goods/getSkuData';
const ttl = 5 * 60 * 1000;
const maxConcurrent = 3;
const pending = [];
const cache = new Map();
let active = 0;

async function releaseRequests() {
  while (active < maxConcurrent && pending.length) {
    const {id, resolve} = pending.shift();
    active++;
    const url = new URL(source);
    url.searchParams.set('weidian_id', id);
    void fetch(url, {credentials: 'omit', signal: AbortSignal.timeout(6500)})
      .then(async response => {
        if (!response.ok) return null;
        const item = await response.json();
        const price = typeof item?.price === 'number' || typeof item?.price === 'string' ? Number(item.price) : NaN;
        return String(item?.weidian_id) === id && Number.isFinite(price) && price > 0 ? price : null;
      })
      .catch(() => null)
      .then(price => {
        if (price === null) cache.delete(id);
        resolve(price);
      })
      .finally(() => {
        active--;
        void releaseRequests();
      });
  }
}

export function mainReferencePrice(id) {
  if (typeof id !== 'string' || !/^\d{10}$/.test(id)) return Promise.resolve(null);
  const cached = cache.get(id);
  if (cached && cached.expires > Date.now()) return cached.price;
  const price = new Promise(resolve => pending.push({id, resolve}));
  cache.set(id, {price, expires: Date.now() + ttl});
  void releaseRequests();
  return price;
}

export function observeMainPrices(root, applyPrice) {
  const selector = '[data-main-weidian-id]';
  const registered = new WeakSet();
  const update = async node => {
    const id = node.dataset.mainWeidianId;
    const price = await mainReferencePrice(id);
    if (price !== null && node.isConnected && node.dataset.mainWeidianId === id) applyPrice(node, price);
  };
  const intersection = typeof IntersectionObserver === 'function' ? new IntersectionObserver(entries => {
    for (const {isIntersecting, target} of entries) {
      if (!isIntersecting) continue;
      intersection.unobserve(target);
      void update(target);
    }
  }, {rootMargin: '120px'}) : null;

  const register = node => {
    if (registered.has(node)) return;
    registered.add(node);
    if (intersection) intersection.observe(node);
    else void update(node);
  };
  const scan = node => {
    if (!(node instanceof Element)) return;
    if (node.matches(selector)) register(node);
    for (const child of node.querySelectorAll(selector)) register(child);
  };
  scan(root);
  new MutationObserver(mutations => {
    for (const {addedNodes} of mutations) for (const node of addedNodes) scan(node);
  }).observe(root, {childList: true, subtree: true});
}
