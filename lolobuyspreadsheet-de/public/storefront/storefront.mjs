import "./analytics.mjs";
import { observeMainPrices } from './main-reference-price.mjs';
import { currencies, labels } from './catalog-language.mjs';
import { productPath, imageUrl, formatPrice } from './catalog-shared.mjs';

const lang = document.querySelector('main[lang]')?.lang || document.documentElement.lang;
const t = labels(lang === 'zh-tw' ? 'zh' : lang === 'uk' ? 'en' : lang);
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

observeMainPrices(document.body, async (node, yuan) => {
  node.dataset.cny = String(yuan);
  const snapshot = await rates().catch(() => undefined);
  if (!snapshot) return;
  const formatted = formatPrice(yuan, activeCurrency, lang, snapshot);
  if (formatted) node.textContent = formatted;
});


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
let refreshGallery;
if (gallery) {
  let main;
  let mainImage;
  let thumbnails;
  let active = 0;
  let photoRequest = 0;

  async function display(photo) {
    if (!mainImage || !photo) return false;
    const request = ++photoRequest;
    const image = new Image();
    image.src = photo;
    try {
      await image.decode();
    } catch {
      return false;
    }
    if (request !== photoRequest) return false;
    main.href = photo;
    mainImage.src = photo;
    return true;
  }

  async function show(position, scroll = true) {
    if (!(await display(thumbnails[position]?.href))) return;
    active = position;
    thumbnails.forEach((thumb, index) => {
      if (index === active) thumb.setAttribute('aria-current', 'true');
      else thumb.removeAttribute('aria-current');
    });
    for (const button of document.querySelectorAll('[data-variant-photo][aria-pressed="true"]')) {
      button.setAttribute('aria-pressed', 'false');
    }
    if (scroll) thumbnails[active].scrollIntoView({ block: 'nearest', inline: 'nearest' });
  }

  function recoverMain() {
    const alternative = thumbnails.findIndex(thumb => {
      const image = thumb.querySelector('img');
      return image?.naturalWidth > 0 && thumb.href !== main?.href;
    });
    if (alternative !== -1) show(alternative, false);
  }

  refreshGallery = () => {
    main = gallery.querySelector('.shop-photo');
    mainImage = main?.querySelector('img');
    thumbnails = [...gallery.querySelectorAll('[data-gallery]')];
    active = 0;
    photoRequest++;
    mainImage?.addEventListener('error', recoverMain);
    for (const thumb of thumbnails) {
      const image = thumb.querySelector('img');
      image?.addEventListener('load', () => {
        if (mainImage?.complete && !mainImage.naturalWidth) recoverMain();
      });
      function hideBrokenThumbnail() { thumb.hidden = true; }
      image?.addEventListener('error', hideBrokenThumbnail);
      if (image?.complete && !image.naturalWidth) hideBrokenThumbnail();
    }
    if (mainImage?.complete && !mainImage.naturalWidth) recoverMain();
  };
  refreshGallery();

  document.addEventListener('click', async event => {
    const choice = event.target.closest('[data-variant-group] button');
    if (!choice || choice.disabled) return;
    const group = choice.closest('[data-variant-group]');
    const photo = choice.dataset.variantPhoto;
    if (photo && !(await display(photo))) return;
    for (const option of group.querySelectorAll('button')) option.setAttribute('aria-pressed', String(option === choice));
    if (photo) {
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
      const usable = thumbnails.filter(item => !item.hidden);
      if (!usable.length) return;
      const direction = Number(step.dataset.step);
      const index = usable.indexOf(thumbnails[active]);
      const next = index === -1 ? (direction > 0 ? 0 : usable.length - 1) : (index + direction + usable.length) % usable.length;
      show(Number(usable[next].dataset.gallery));
    }
  });
}

function setupDetailPhotos(section) {
  const heading = section.querySelector('[data-photo-heading]');
  const count = section.querySelector('[data-photo-count]');
  const status = section.querySelector('[data-qc-status]');
  const detailGrid = section.querySelector('[data-detail-images]');
  const qcGrid = section.querySelector('[data-qc-images]');
  const number = new Intl.NumberFormat(lang);
  let showingQc = false;

  function updateHeading() {
    const size = (showingQc ? qcGrid : detailGrid).childElementCount;
    heading.textContent = showingQc ? t.qc : t.photos;
    detailGrid.hidden = showingQc;
    qcGrid.hidden = !showingQc;
    count.textContent = number.format(size);
    count.hidden = !size;
    status.hidden = !!size;
  }

  function fill(grid, photos, label) {
    grid.replaceChildren();
    for (const [index, url] of photos.entries()) {
      const link = document.createElement('a');
      link.href = url;
      link.target = '_blank';
      link.rel = 'noopener';
      const image = document.createElement('img');
      image.alt = `${label} ${index + 1}`;
      image.width = image.height = 220;
      image.loading = 'lazy';
      image.decoding = 'async';
      image.src = url;
      link.append(image);
      grid.append(link);
    }
  }

  detailGrid.addEventListener('error', event => {
    event.target.closest('a')?.remove();
    updateHeading();
  }, true);
  for (const image of detailGrid.querySelectorAll('img')) {
    if (image.complete && !image.naturalWidth) image.closest('a')?.remove();
  }
  updateHeading();

  qcGrid.addEventListener('load', () => {
    showingQc = true;
    updateHeading();
  }, true);
  qcGrid.addEventListener('error', event => {
    event.target.closest('a')?.remove();
    if (!qcGrid.childElementCount) showingQc = false;
    if (!showingQc) qcGrid.querySelector('img')?.setAttribute('loading', 'eager');
    updateHeading();
  }, true);

  async function loadQc() {
    try {
      const response = await fetch(`/api/product-qc/${section.dataset.qcProduct}`);
      if (!response.ok) return;
      const photos = await response.json();
      if (!photos.length) return;
      fill(qcGrid, photos, t.qc);
      // A hidden grid's lazy images wait until the first valid QC photo is ready.
      qcGrid.querySelector('img')?.setAttribute('loading', 'eager');
    } catch {
      // Product detail photos remain available when the QC source fails.
    }
  }
  loadQc();

  return photos => {
    fill(detailGrid, photos, t.photos);
    updateHeading();
  };
}

const photoSection = document.querySelector('[data-qc-product]');
const replaceDetailPhotos = photoSection && setupDetailPhotos(photoSection);

const productOptions = document.querySelector('.shop-product-options');
if (productOptions) {
  const official = productOptions.querySelector('[data-official-options]');
  const listing = productOptions.querySelector('[data-listing-options]');

  function checkPhotos() {
    for (const image of productOptions.querySelectorAll('button img')) {
      if (image.complete && !image.naturalWidth) {
        const button = image.closest('button');
        image.hidden = true;
        button.querySelector('span').hidden = false;
        delete button.dataset.variantPhoto;
      }
    }
    const officialImages = [...official.querySelectorAll('img')];
    if (officialImages.some(image => image.naturalWidth > 0)) listing.hidden = true;
    else if (officialImages.every(image => image.complete)) listing.hidden = false;
  }

  productOptions.addEventListener('load', checkPhotos, true);
  productOptions.addEventListener('error', checkPhotos, true);
  checkPhotos();

  if (productOptions.dataset.productOptions) {
    const url = `/api/product-options/${productOptions.dataset.productOptions}?lang=${encodeURIComponent(lang)}`;
    async function updateOptions() {
      try {
        let response = await fetch(url);
        if (response.status === 202) {
          await new Promise(resolve => setTimeout(resolve, 2000));
          response = await fetch(url);
        }
        if (response.status !== 200) return;
        const media = await response.json();
        if (media.options) {
          official.innerHTML = media.options;
          checkPhotos();
        }
        if (media.gallery && gallery && refreshGallery) {
          const updated = document.createElement('template');
          updated.innerHTML = media.gallery;
          const cover = updated.content.querySelector('.shop-photo img');
          if (!cover) return;
          const image = new Image();
          image.src = cover.src;
          await image.decode();
          gallery.replaceChildren(updated.content);
          refreshGallery();
          const photos = [...gallery.querySelectorAll('[data-gallery]')].map(thumb => thumb.href);
          if (photos.length) replaceDetailPhotos?.(photos);
        }
      } catch {
        // Keep the catalog photos visible when the official listing is unavailable.
      }
    }
    updateOptions();
  }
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
  price.dataset.mainWeidianId = row[1];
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
  const sample = imageSearch.querySelector('[data-sample-image]');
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

  async function match(source) {
    if (!source) return;
    reset();
    const file = typeof source === 'string' ? null : source;
    if (file && (file.size > 15_000_000 || (file.type && !file.type.startsWith('image/')))) {
      status.textContent = t.error;
      return;
    }
    const request = generation;
    if (file) currentBlob = URL.createObjectURL(file);
    preview.src = currentBlob ?? source;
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
  sample?.addEventListener('click', () => match(sample.dataset.sampleImage));
  input.addEventListener('change', () => match(input.files[0]));
  drop.addEventListener('dragover', event => event.preventDefault());
  drop.addEventListener('drop', event => {
    event.preventDefault();
    match(event.dataTransfer.files[0]);
  });
}
