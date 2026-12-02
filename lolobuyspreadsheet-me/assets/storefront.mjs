import { currencies, labels } from './catalog-language.mjs';
import { productPath, imageUrl, formatPrice } from './catalog-shared.mjs';

const lang = document.documentElement.lang;
const t = labels(lang);
const currencyKey = 'lolobuyspreadsheet-currency';
let stored;
try { stored = localStorage.getItem(currencyKey); } catch {}
let activeCurrency = currencies.includes(stored) ? stored : 'USD';
let ratesPromise;

function rates() {
  ratesPromise ??= fetch('/data/usd-rates.json').then(response => {
    if (!response.ok) throw new Error('Exchange rates unavailable');
    return response.json();
  }).then(snapshot => snapshot.rates).catch(error => {
    ratesPromise = undefined;
    throw error;
  });
  return ratesPromise;
}

const requestedCurrency = document.querySelector('[data-currency-label]');
async function updatePrices() {
  const prices = document.querySelectorAll('[data-cny]');
  if (!prices.length) return;
  try {
    const snapshot = await rates();
    for (const price of prices) {
      price.textContent = formatPrice(Number(price.dataset.cny), activeCurrency, lang, snapshot) || t.priceUnavailable;
    }
  } catch {
    if (activeCurrency !== 'USD') requestedCurrency.textContent = 'USD';
  }
}

function chooseCurrency(code) {
  activeCurrency = code;
  requestedCurrency.textContent = code;
  for (const option of document.querySelectorAll('[data-currency]')) {
    option.setAttribute('aria-pressed', String(option.dataset.currency === code));
  }
  try { localStorage.setItem(currencyKey, code); } catch {}
  updatePrices();
}

for (const option of document.querySelectorAll('[data-currency]')) {
  option.addEventListener('click', () => {
    chooseCurrency(option.dataset.currency);
    const menu = option.closest('details');
    menu.open = false;
    menu.querySelector('summary').focus();
  });
}
if (activeCurrency !== 'USD') chooseCurrency(activeCurrency);

const menus = [...document.querySelectorAll('.shop-setting')];
for (const menu of menus) {
  menu.addEventListener('toggle', () => {
    if (menu.open) for (const other of menus) if (other !== menu) other.open = false;
  });
  menu.addEventListener('keydown', event => {
    if (event.key === 'Escape' && menu.open) {
      menu.open = false;
      menu.querySelector('summary').focus();
    }
  });
}
document.addEventListener('click', event => {
  for (const menu of menus) if (!menu.contains(event.target)) menu.open = false;
});

const gallery = document.querySelector('[data-shop-gallery]');
const productOptions = document.querySelector('[data-product-options]');
if (productOptions) {
  const officialOptions = productOptions.querySelector('[data-official-options]');
  const photoFallback = productOptions.querySelector('[data-product-photo-fallback]');
  function showFallbackUntilPhotosLoad() {
    if (!photoFallback) return;
    const officialPhotos = [...officialOptions.querySelectorAll('.shop-variant-swatches img')];
    photoFallback.hidden = officialPhotos.some(photo => photo.complete && photo.naturalWidth > 0);
  }
  officialOptions.addEventListener('load', showFallbackUntilPhotosLoad, true);
  officialOptions.addEventListener('error', showFallbackUntilPhotosLoad, true);
  showFallbackUntilPhotosLoad();
  const url = `/api/product-options/${productOptions.dataset.productOptions}?lang=${lang}`;
  async function refreshOptions() {
    const request = () => fetch(url, { signal: AbortSignal.timeout(16_000) });
    let response = await request();
    for (let retry = 0; response.status === 202 && retry < 2; retry += 1) {
      await new Promise(resolve => setTimeout(resolve, 2_000));
      response = await request();
    }
    if (!response.ok || response.status === 202) return;
    const options = await response.text();
    if (!options || officialOptions.querySelector('[aria-pressed="true"]')) return;
    officialOptions.innerHTML = options;
    showFallbackUntilPhotosLoad();
  }
  refreshOptions().catch(() => {});
}
if (gallery) {
  const main = gallery.querySelector('.shop-photo');
  const thumbnails = [...gallery.querySelectorAll('[data-gallery]')];
  let active = 0;
  function display(photo) {
    if (!main || !photo) return;
    main.href = photo;
    main.querySelector('img').src = main.href;
  }
  function show(position) {
    active = (position + thumbnails.length) % thumbnails.length;
    display(thumbnails[active].href);
    thumbnails.forEach((thumb, index) => {
      if (index === active) thumb.setAttribute('aria-current', 'true');
      else thumb.removeAttribute('aria-current');
    });
    thumbnails[active].scrollIntoView({ block: 'nearest', inline: 'nearest' });
  }
  productOptions?.addEventListener('click', event => {
    const choice = event.target.closest('button');
    const group = choice?.closest('[data-variant-group]');
    if (!group) return;
    for (const option of group.querySelectorAll('button')) option.setAttribute('aria-pressed', String(option === choice));
    if (choice.dataset.variantPhoto) {
      display(choice.dataset.variantPhoto);
      for (const thumb of thumbnails) thumb.removeAttribute('aria-current');
    }
  });
  gallery.addEventListener('click', event => {
    const thumb = event.target.closest('[data-gallery]');
    const step = event.target.closest('[data-step]');
    if (thumb && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey) {
      event.preventDefault();
      show(Number(thumb.dataset.gallery));
    } else if (step) {
      show(active + Number(step.dataset.step));
    }
  });
}

const copyLink = document.querySelector('[data-copy-link]');
copyLink?.addEventListener('click', async () => {
  const value = copyLink.dataset.copyLink;
  const status = document.querySelector('[data-copy-status]');
  try {
    await navigator.clipboard.writeText(value);
    status.textContent = t.copied;
  } catch {
    status.textContent = value;
  }
});

function imageCard(row) {
  const card = document.createElement('a');
  card.className = 'shop-card';
  card.href = productPath(row[1], lang);
  const photoUrl = imageUrl(row[4]);
  if (photoUrl) {
    const photo = document.createElement('img');
    photo.src = photoUrl;
    photo.alt = '';
    photo.width = photo.height = 240;
    photo.loading = 'lazy';
    card.append(photo);
  }
  const title = document.createElement('span');
  title.className = 'shop-card-title';
  title.textContent = row[2];
  const price = document.createElement('span');
  price.className = 'shop-price';
  price.dataset.cny = row[5];
  card.append(title, price);
  return card;
}

const imageSearch = document.querySelector('[data-image-search]');
if (imageSearch) {
  const drop = imageSearch.querySelector('.shop-upload');
  const input = drop.querySelector('input');
  const preview = drop.querySelector('img');
  const status = imageSearch.querySelector('[role="status"]');
  const results = imageSearch.querySelector('.shop-grid');
  const clear = imageSearch.querySelector('[data-clear]');
  let currentBlob;
  let generation = 0;

  function reset() {
    generation++;
    if (currentBlob) URL.revokeObjectURL(currentBlob);
    currentBlob = undefined;
    preview.hidden = true;
    preview.removeAttribute('src');
    input.value = '';
    clear.hidden = true;
    status.textContent = '';
    results.replaceChildren();
  }

  async function match(file) {
    if (!file) return;
    reset();
    if (file.size > 15_000_000 || (file.type && !file.type.startsWith('image/'))) {
      status.textContent = t.error;
      return;
    }
    const request = generation;
    currentBlob = URL.createObjectURL(file);
    preview.src = currentBlob;
    clear.hidden = false;
    status.textContent = t.loading;
    try {
      await preview.decode();
      if (request !== generation) return;
      preview.hidden = false;
      const { searchImage } = await import('./image-match.v3.mjs');
      const matches = await searchImage(preview);
      if (request !== generation) return;
      status.textContent = matches.length ? '' : t.empty;
      results.replaceChildren(...matches.map(imageCard));
      updatePrices();
    } catch {
      if (request === generation) status.textContent = t.error;
    }
  }
  clear.addEventListener('click', reset);
  input.addEventListener('change', () => match(input.files[0]));
  drop.addEventListener('dragover', event => event.preventDefault());
  drop.addEventListener('drop', event => {
    event.preventDefault();
    match(event.dataTransfer.files[0]);
  });
}
