import { currencies, labels, languages } from './catalog-language.mjs';
import { catalogCategories, spreadsheetNames } from './catalog-categories.mjs';
import { parseOfficialOptions } from './listing-options.mjs';
import { featuredLabels } from './featured-language.mjs';

const registration = 'https://www.pikobuy.com/register?invitedCode=KPNJVF&inviteUserId=1109716';
const mainSite = 'https://findspreadsheet.com';
const url = new URL(location.href);
const productIdPattern = /^\d{6,16}$/;
const directProductId = url.pathname.match(/^\/product\/(\d{6,16})\/?$/)?.[1];
const previewProductId = /^\/product\/?$/.test(url.pathname) ? url.searchParams.get('id') : '';
const productId = directProductId || (productIdPattern.test(previewProductId || '') ? previewProductId : '');
const productPath = id => '/product/?id=' + id;
const isImageSearch = /^\/image-search\/?$/.test(url.pathname);
const isSearch = /^\/search\/?$/.test(url.pathname);
const spreadsheetPath = '/spreadsheet/';
const productsPerPage = 28;
const isCatalogPage = Boolean(productId || isImageSearch || isSearch);
const languageKey = 'pikobuysheet-language';
const currencyKey = 'pikobuysheet-currency';

function saved(key) {
  try { return localStorage.getItem(key); } catch { return null; }
}

function remember(key, value) {
  try { localStorage.setItem(key, value); } catch {}
}

const requestedLanguage = url.searchParams.get('lang') || saved(languageKey) || saved('ps-language');
const language = Object.hasOwn(languages, requestedLanguage) ? requestedLanguage : 'en';
let currency = currencies.includes(saved(currencyKey)) ? saved(currencyKey) : 'USD';
const t = labels(language);
const spreadsheet = spreadsheetNames[language];
const navRoutes = {
  '/': t.home,
  [spreadsheetPath]: spreadsheet,
  '/image-search/': t.image,
  '/seo-articles/': t.articles,
  '/faq/': t.faq,
};
const navLabels = {
  en: ['Brands', 'Styles', 'Guides', 'Menu'],
  de: ['Marken', 'Stile', 'Anleitungen', 'Menü'],
  fr: ['Marques', 'Styles', 'Guides', 'Menu'],
  es: ['Marcas', 'Estilos', 'Guías', 'Menú'],
  it: ['Marchi', 'Stili', 'Guide', 'Menù'],
  pt: ['Marcas', 'Estilos', 'Guias', 'Menu'],
  nl: ['Merken', 'Stijlen', 'Gidsen', 'Menu'],
  pl: ['Marki', 'Style', 'Poradniki', 'Menu'],
  zh: ['品牌', '风格', '购买指南', '菜单'],
  ja: ['ブランド', 'スタイル', 'ガイド', 'メニュー'],
  ko: ['브랜드', '스타일', '안내', '메뉴'],
  ar: ['العلامات التجارية', 'الأنماط', 'الأدلة', 'القائمة'],
  ru: ['Бренды', 'Стили', 'Руководства', 'Меню'],
  tr: ['Markalar', 'Stiller', 'Rehberler', 'Menü'],
  sv: ['Varumärken', 'Stilar', 'Guider', 'Meny'],
  da: ['Mærker', 'Stilarter', 'Guider', 'Menu'],
  no: ['Merker', 'Stiler', 'Guider', 'Meny'],
  fi: ['Merkit', 'Tyylit', 'Oppaat', 'Valikko'],
  cs: ['Značky', 'Styly', 'Průvodci', 'Nabídka'],
  ro: ['Mărci', 'Stiluri', 'Ghiduri', 'Meniu'],
  hu: ['Márkák', 'Stílusok', 'Útmutatók', 'Menü'],
  el: ['Μάρκες', 'Στυλ', 'Οδηγοί', 'Μενού'],
};

function element(tag, text, className) {
  const node = document.createElement(tag);
  if (text) node.textContent = text;
  if (className) node.className = className;
  return node;
}

function href(path, values = {}) {
  const destination = new URL(path, location.origin);
  for (const [key, value] of Object.entries(values)) {
    if (value) destination.searchParams.set(key, value);
    else destination.searchParams.delete(key);
  }
  if (language !== 'en') destination.searchParams.set('lang', language);
  else destination.searchParams.delete('lang');
  return destination.pathname + destination.search + destination.hash;
}

function link(text, path, className) {
  const anchor = element('a', text, className);
  anchor.href = path;
  return anchor;
}

function button(text, action, className = 'button') {
  const control = element('button', text, className);
  control.type = 'button';
  control.addEventListener('click', action);
  return control;
}

function image(source, alt = '', loading = 'eager') {
  const photo = element('img');
  photo.alt = alt;
  photo.loading = loading;
  try {
    const resolved = new URL(source, mainSite);
    if (resolved.protocol === 'https:') photo.src = resolved.href;
  } catch {}
  return photo;
}

function chooseLanguage(code) {
  remember(languageKey, code);
  remember('ps-language', code);
  url.searchParams.set('lang', code);
  location.assign(url);
}

function picker(items, selected, accessibleLabel, choose) {
  const control = element('details', '', 'sheet-picker');
  const caption = element('summary', selected);
  caption.setAttribute('aria-label', accessibleLabel + ': ' + selected);
  const menu = element('div', '', 'sheet-menu');
  menu.setAttribute('aria-label', accessibleLabel);
  for (const [value, label] of items) {
    const option = button(label, () => {
      choose(value);
      mark(value);
      control.open = false;
      caption.focus();
    }, '');
    option.dataset.value = value;
    menu.append(option);
  }
  function mark(value) {
    const name = items.find(item => item[0] === value)[1];
    caption.textContent = selected === language ? value.toUpperCase() : value;
    caption.setAttribute('aria-label', accessibleLabel + ': ' + name);
    for (const option of menu.children) option.setAttribute('aria-pressed', String(option.dataset.value === value));
  }
  mark(selected);
  control.append(caption, menu);
  control.addEventListener('toggle', () => {
    if (!control.open) return;
    for (const other of control.parentElement.querySelectorAll('.sheet-picker[open]')) {
      if (other !== control) other.open = false;
    }
    const current = menu.querySelector('[aria-pressed="true"]');
    menu.scrollTop = Math.max(0, current.offsetTop - menu.clientHeight / 2);
  });
  control.addEventListener('keydown', event => {
    if (event.key !== 'Escape') return;
    control.open = false;
    caption.focus();
  });
  document.addEventListener('click', event => { if (!control.contains(event.target)) control.open = false; });
  return control;
}

function initHeader() {
  remember(languageKey, language);
  document.documentElement.lang = language;
  document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
  const header = document.querySelector('.topin, .site-header');
  if (!header) return;
  const brand = header.querySelector('.brand');
  if (brand) {
    const logo = element('img');
    logo.src = '/assets/pikobuy-logo.png';
    logo.alt = 'PikoBuy Sheet';
    brand.replaceChildren(logo);
  }
  for (const old of header.querySelectorAll('#language, .language-picker')) old.hidden = true;
  for (const anchor of document.querySelectorAll('a[href]')) {
    const target = new URL(anchor.href);
    if (target.origin !== location.origin) continue;
    if ((anchor.getAttribute('href') || '').startsWith('#')) continue;
    anchor.href = href(target.pathname + target.search + target.hash);
  }
  const nav = header.querySelector('nav');
  if (nav) {
    const [, , guides, menu] = navLabels[language];
    const destinations = { ...navRoutes, '/guides/': language === 'en' ? 'Shopping Guide' : guides };
    for (const anchor of nav.querySelectorAll('a[href]')) {
      const target = new URL(anchor.href);
      anchor.textContent = destinations[target.pathname] || anchor.textContent;
      const inSpreadsheet = productId || isSearch || url.pathname === '/product-details/';
      const current = target.pathname === url.pathname || Boolean(inSpreadsheet && target.pathname === spreadsheetPath);
      anchor.classList.toggle('active', current);
      if (current) anchor.setAttribute('aria-current', 'page');
      else anchor.removeAttribute('aria-current');
    }
    const toggle = header.querySelector('.nav-toggle');
    if (toggle) {
      toggle.textContent = menu;
      toggle.addEventListener('click', () => {
        toggle.setAttribute('aria-expanded', String(nav.classList.toggle('open')));
      });
    }
  }
  const tools = element('div', '', 'sheet-tools');
  const languageLabels = 'Language|Sprache|Langue|Idioma|Lingua|Idioma|Taal|Język|语言|言語|언어|اللغة|Язык|Dil|Språk|Sprog|Språk|Kieli|Jazyk|Limbă|Nyelv|Γλώσσα';
  const languageLabel = languageLabels.split('|')[Object.keys(languages).indexOf(language)];
  tools.append(picker(Object.entries(languages), language, languageLabel, chooseLanguage));
  tools.append(picker(currencies.map(code => [code, code]), currency, t.currency, code => {
    currency = code;
    remember(currencyKey, code);
    refreshPrices();
  }));
  tools.append(link(t.join, registration, 'sheet-join'));
  header.append(tools);
}

async function json(path) {
  const response = await fetch(path);
  if (!response.ok) throw new Error(path);
  return response.json();
}

let catalogRequest;
const catalog = () => catalogRequest ??= json('/data/index.json');
let rates;
let ratesRequest;
function refreshPrices() {
  if (!ratesRequest) {
    ratesRequest = json('/data/usd-rates.json').then(snapshot => {
      rates = snapshot.rates;
      updatePrices();
      return fetch('https://api.frankfurter.dev/v1/latest?base=USD', { signal: AbortSignal.timeout(4500) })
        .then(response => response.ok ? response.json() : null)
        .then(live => {
          if (live?.base !== 'USD' || !live.rates.CNY) return;
          rates = { ...snapshot.rates, ...live.rates };
          updatePrices();
        }).catch(() => {});
    }).catch(() => { ratesRequest = undefined; });
  }
  updatePrices();
}

function updatePrices() {
  const formatter = new Intl.NumberFormat(language, {style:'currency', currency, currencyDisplay:'code'});
  const rate = currency === 'USD' ? 1 : rates?.[currency];
  for (const node of document.querySelectorAll('[data-sheet-price]')) {
    const cny = Number(node.dataset.sheetPrice);
    const value = currency === 'CNY' ? cny : cny / rates?.CNY * rate;
    node.textContent = value > 0 ? formatter.format(value) : (node.dataset.empty || '');
  }
}

function configureSearch(form) {
  const input = form.querySelector('input:not([type="hidden"])');
  if (!input) return;
  form.action = '/search/';
  form.method = 'get';
  input.name = 'q';
  input.placeholder = t.hint;
  input.setAttribute('aria-label', t.search);
  const submit = form.querySelector('button');
  if (submit) submit.textContent = t.search;
  form.addEventListener('submit', event => {
    event.preventDefault();
    event.stopImmediatePropagation();
    const query = input.value.trim();
    if (!query) return;
    const id = parseProductId(query);
    const category = url.searchParams.get('category');
    const path = form.closest('[data-sheet-products]') ? spreadsheetPath : '/search/';
    location.assign(id ? href(productPath(id)) : href(path, {q:query, category}));
  }, {capture:true});
}

function parseProductId(query) {
  const value = query.trim();
  if (productIdPattern.test(value)) return value;
  try {
    let listing = new URL(value);
    if (listing.hostname === 'www.pikobuy.com' || listing.hostname === 'pikobuy.com') {
      listing = new URL(listing.searchParams.get('productUrl'));
    }
    const id = listing.searchParams.get('itemID');
    if (['weidian.com', 'www.weidian.com'].includes(listing.hostname) && productIdPattern.test(id || '')) return id;
  } catch {}
  return '';
}

function searchForm(query = '') {
  const form = element('form', '', 'sheet-finder search');
  const input = element('input');
  input.type = 'search';
  input.value = query;
  const submit = element('button', t.search, 'button');
  submit.type = 'submit';
  form.append(input, submit);
  configureSearch(form);
  return form;
}

function catalogGrid(rows) {
  const list = element('div', '', 'sheet-results');
  for (const [, id, title, , thumbnail, cny] of rows) {
    const card = link('', href(productPath(id)), 'sheet-tile');
    if (thumbnail) card.append(image(thumbnail, '', 'lazy'));
    card.append(element('span', title || id));
    const price = element('b');
    price.dataset.sheetPrice = cny ?? '';
    card.append(price);
    list.append(card);
  }
  return list;
}

const aliases = {
  sneakers:'shoes', shoes:'shoes', '运动鞋':'shoes', 'スニーカー':'shoes', '운동화':'shoes',
  hoodies:'hoodies-sweaters', '卫衣':'hoodies-sweaters', 'パーカー':'hoodies-sweaters', '후드티':'hoodies-sweaters',
  pants:'pants-shorts', bags:'accessories', jerseys:'jersey', watches:'electronics',
  'hoodies-jackets':'hoodies-sweaters',
};

const suggestedCategories = new Map([
  ...'sneaker,sneakers,trainers,baskets,zapatillas,sapatilhas,lenkkarit,sportcipő,adidași,joggesko,tenisky,运动鞋,スニーカー,운동화,кроссовки,αθλητικά παπούτσια,spor ayakkabı,أحذية رياضية'.split(',').map(word => [word, 'shoes']),
  ...'hoodie,hoodies,sweats,sudaderas,felpe,camisolas,huvtröjor,hættetrøjer,hettegensere,huppareita,mikiny,hanorace,kapucnis pulóver,φούτερ,卫衣,パーカー,후드티,худи,kapüşonlu,سترات'.split(',').map(word => [word, 'hoodies-sweaters']),
]);

function categoryMatches(row, category) {
  const group = row[3].split('/')[1];
  if (category === 'bags') return group === 'accessories' && /\b(?:bags?|satchels?|back[ -]?packs?|totes?|cross[ -]?bod(?:y|ies)|duff(?:el|le)s?)\b/i.test(row[2] + ' ' + row[3]);
  if (category === 'watches') return group === 'electronics' && /\b(?:(?:smart|wrist)[ -]?)?watch(?:es)?\b/i.test(row[2] + ' ' + row[3]);
  if (category === 'hoodies-jackets') return ['hoodies-sweaters','jackets'].includes(group);
  return group === (Object.hasOwn(aliases, category) ? aliases[category] : category);
}

function categoryLinks() {
  const category = url.pathname.match(/^\/categories\/([a-z-]+)\/?$/)?.[1];
  if (category) {
    const panel = document.querySelector('.action-panel') || document.querySelector('.cta') || document.querySelector('main');
    const browse = panel?.querySelector('a.button[href^="https://findspreadsheet.com"]');
    const destination = href(spreadsheetPath, {category});
    if (browse) {
      browse.href = destination;
      browse.textContent = t.catalog;
    } else {
      panel?.append(link(t.catalog, destination, 'button sheet-catalog-link'));
    }
  }
}

async function renderSearch(page, status) {
  const query = (url.searchParams.get('q') || '').trim();
  const category = url.searchParams.get('category') || '';
  const path = page.hasAttribute('data-sheet-products') ? spreadsheetPath : '/search/';
  page.insertBefore(searchForm(query), status);
  const filters = element('nav', '', 'sheet-category-row');
  filters.setAttribute('aria-label', t.categories);
  for (const [key, label] of catalogCategories(language)) {
    const filter = link(label, href(path, {q:query, category:key}));
    if (key === category) filter.setAttribute('aria-current', 'true');
    filters.append(filter);
  }
  page.insertBefore(filters, status);
  filters.querySelector('[aria-current]')?.scrollIntoView({block:'nearest', inline:'nearest'});
  const id = parseProductId(query);
  const normalized = query.toLocaleLowerCase(language);
  const words = suggestedCategories.has(normalized) ? [normalized] : normalized.split(/\s+/).filter(Boolean);
  const seen = new Set();
  const rows = (await catalog()).filter(row => {
    if (!productIdPattern.test(row[1]) || seen.has(row[1])) return false;
    if (category && !categoryMatches(row, category)) return false;
    const haystack = (row[2] + ' ' + row[3].replaceAll('-', ' ')).toLocaleLowerCase(language);
    if (id ? row[1] !== id : !words.every(word => haystack.includes(word) ||
      (suggestedCategories.has(word) && categoryMatches(row, suggestedCategories.get(word))))) return false;
    seen.add(row[1]);
    return true;
  });
  if (!rows.length) {
    status.textContent = t.empty;
    if (id) page.append(link(t.details + ' · ' + id, href(productPath(id)), 'button'));
    return;
  }
  const pages = Math.ceil(rows.length / productsPerPage);
  const requested = Number.parseInt(url.searchParams.get('page'), 10) || 1;
  const current = Math.max(1, Math.min(requested, pages));
  status.textContent = new Intl.NumberFormat(language).format(rows.length) + ' · ' + t.results;
  page.append(catalogGrid(rows.slice((current - 1) * productsPerPage, current * productsPerPage)));
  if (pages > 1) {
    const pager = element('nav', '', 'sheet-pager');
    const pageLink = (text, next) => link(text, href(path, {q:query, category, page:next}), 'button');
    if (current > 1) pager.append(pageLink(t.previous, current - 1));
    pager.append(element('span', current + ' / ' + pages));
    if (current < pages) pager.append(pageLink(t.next, current + 1));
    page.append(pager);
  }
  refreshPrices();
}

function initProductIndex(page) {
  const status = element('p', t.loading, 'sheet-status');
  status.setAttribute('role', 'status');
  const category = url.searchParams.get('category');
  const name = category && catalogCategories(language).find(([key]) => key === category)?.[1];
  const title = name || spreadsheet;
  page.replaceChildren(element('h1', title), status);
  document.title = title + ' | PikoBuy Sheet';
  renderSearch(page, status).catch(() => { status.textContent = t.error; });
}

function renderImageSearch(page, status) {
  const drop = element('div', '', 'sheet-upload');
  const field = element('input');
  field.type = 'file';
  field.accept = 'image/*';
  field.hidden = true;
  const preview = element('img');
  preview.alt = '';
  preview.hidden = true;
  const actions = element('div', '', 'sheet-upload-actions');
  const results = element('div');
  let objectUrl;
  let generation = 0;
  function reset() {
    ++generation;
    if (objectUrl) URL.revokeObjectURL(objectUrl);
    objectUrl = undefined;
    preview.removeAttribute('src');
    preview.hidden = true;
    clear.hidden = true;
    status.textContent = '';
    results.replaceChildren();
  }
  async function select(file) {
    if (!file) return;
    reset();
    clear.hidden = false;
    if (!file.type.startsWith('image/') || file.size > 15_000_000) {
      status.textContent = t.error;
      return;
    }
    const selected = generation;
    objectUrl = URL.createObjectURL(file);
    preview.src = objectUrl;
    preview.hidden = false;
    status.textContent = t.loading;
    try {
      await preview.decode();
      const {searchImage} = await import('./image-match.v3.mjs');
      const matches = await searchImage(preview, productsPerPage);
      if (generation !== selected) return;
      status.textContent = matches.length ? '' : t.empty;
      if (matches.length) results.append(element('h2', t.related), catalogGrid(matches));
      refreshPrices();
    } catch {
      if (generation === selected) status.textContent = t.error;
    }
  }
  const clear = button(t.clear, reset);
  clear.hidden = true;
  actions.append(button(t.upload, () => field.click()), clear);
  field.addEventListener('change', () => {
    select(field.files[0]);
    field.value = '';
  });
  drop.addEventListener('dragover', event => event.preventDefault());
  drop.addEventListener('drop', event => {
    event.preventDefault();
    select(event.dataTransfer.files[0]);
  });
  drop.append(field, preview, element('p', t.drop), actions);
  page.insertBefore(drop, status);
  page.append(results);
  status.textContent = '';
}

function externalLink(label, destination, className) {
  const anchor = link(label, destination, className);
  anchor.target = '_blank';
  anchor.rel = 'noopener noreferrer';
  return anchor;
}

function platformMenu(id, source) {
  const menu = element('details', '', 'sheet-platforms');
  const summary = element('summary', t.other, 'button');
  const items = element('div', '', 'sheet-platform-list');
  const status = element('p', '', 'sheet-status');
  let ready = false;
  let loading = false;

  menu.append(summary, status, items);
  menu.addEventListener('toggle', async () => {
    if (!menu.open || ready || loading) return;
    loading = true;
    status.textContent = t.loading;
    try {
      const platforms = await json('/data/purchase-agents.json');
      for (const {id:slug, name, template} of platforms) {
        const destination = template.replaceAll('{id}', id).replaceAll('{url}', encodeURIComponent(source));
        const card = externalLink('', destination);
        const logo = element('img');
        logo.src = '/agent-logos/' + slug + '.webp';
        logo.alt = '';
        logo.loading = 'lazy';
        card.append(logo, element('span', name));
        items.append(card);
      }
      ready = true;
      status.textContent = '';
    } catch {
      status.textContent = t.error;
    } finally {
      loading = false;
    }
  });
  menu.addEventListener('keydown', event => {
    if (event.key !== 'Escape' || !menu.open) return;
    menu.open = false;
    summary.focus();
  });
  return menu;
}

async function copyProductLink(source, control) {
  try {
    await navigator.clipboard.writeText(source);
    control.textContent = t.copied;
    setTimeout(() => { control.textContent = t.copy; }, 2400);
  } catch {
    window.prompt(t.copy, source);
  }
}

function photoLightbox() {
  const dialog = element('dialog', '', 'sheet-lightbox');
  const photo = element('img');
  dialog.setAttribute('aria-label', t.photos);
  dialog.append(button(t.close, () => dialog.close()), photo);
  dialog.addEventListener('click', event => { if (event.target === dialog) dialog.close(); });
  return {dialog, open(url, alt) {
    photo.src = url;
    photo.alt = alt;
    dialog.showModal();
  }};
}

function gallery(photos, title, lightbox) {
  const frame = element('section', '', 'sheet-gallery');
  frame.setAttribute('aria-label', t.photos);
  const active = image(photos[0], title);
  const enlarge = button('', () => lightbox.open(active.src, title), 'sheet-main-photo');
  enlarge.setAttribute('aria-label', t.photos);
  enlarge.append(active);
  frame.append(enlarge);

  let current = 0;
  const thumbs = element('div', '', 'sheet-thumbs');
  function display(photo, selected = -1) {
    active.src = photo;
    Array.from(thumbs.children).forEach((control, index) => {
      control.setAttribute('aria-pressed', String(index === selected));
    });
  }
  function show(index) {
    current = (index + photos.length) % photos.length;
    display(photos[current], current);
  }

  if (photos.length > 1) {
    photos.forEach((photo, index) => {
      const control = button('', () => show(index), '');
      control.setAttribute('aria-label', t.photos + ' ' + (index + 1));
      control.append(image(photo, '', 'lazy'));
      thumbs.append(control);
    });
    const previous = button('‹', () => show(current - 1), 'sheet-gallery-arrow');
    previous.setAttribute('aria-label', t.previous);
    const next = button('›', () => show(current + 1), 'sheet-gallery-arrow');
    next.setAttribute('aria-label', t.next);
    const controls = element('div', '', 'sheet-gallery-controls');
    controls.append(previous, thumbs, next);
    frame.append(controls);
    show(0);
  }
  return {frame, display, reset:() => show(current)};
}

function safePhotos(values) {
  const photos = new Set();
  for (const value of values) {
    if (typeof value !== 'string' || !value.trim()) continue;
    try {
      const photo = new URL(value, mainSite);
      if (photo.protocol === 'https:' && !photo.username && !photo.password) photos.add(photo.href);
    } catch {}
  }
  return [...photos];
}

async function liveListing(id) {
  try {
    const endpoint = new URL('https://www.usfans.com/api/goods/info');
    endpoint.searchParams.set('channel', '3');
    endpoint.searchParams.set('goodsId', id);
    const response = await fetch(endpoint, {signal:AbortSignal.timeout(4000)});
    if (!response.ok) return null;
    const {data} = await response.json();
    return String(data?.goodsId) === id && String(data.channel) === '3' ? data : null;
  } catch { return null; }
}

function variantControls({options, skus}, gallery, price, basePrice) {
  const block = element('div', '', 'sheet-options');
  const selections = new Map();
  const controls = [];
  function update() {
    for (const {control, group, option} of controls) {
      const otherValues = [...selections].filter(([key]) => key !== group).map(([,value]) => value.id);
      control.disabled = option.unavailable || Boolean(skus.length && !skus.some(sku =>
        [option.id, ...otherValues].every(value => sku.values.includes(value))
      ));
      control.setAttribute('aria-pressed', String(selections.get(group)?.id === option.id));
    }
    const chosen = [...selections.values()];
    const matchingAmounts = chosen.length
      ? skus.filter(sku => chosen.every(option => sku.values.includes(option.id))).map(sku => sku.cny).filter(amount => amount > 0)
      : [];
    price.dataset.sheetPrice = matchingAmounts.length ? Math.min(...matchingAmounts) : basePrice;
    refreshPrices();
    const selectedPhoto = chosen.find(option => option.image)?.image;
    if (selectedPhoto) gallery?.display(selectedPhoto);
    else gallery?.reset();
  }

  for (const [group, {name, values}] of options.entries()) {
    const field = element('fieldset');
    const isSize = /size|尺码|尺寸/i.test(name || '');
    const isStyle = /style|color|colour|款式|颜色/i.test(name || '');
    const choices = element('div', '', 'sheet-option-grid' + (isStyle ? ' sheet-style-grid' : ''));
    field.append(element('legend', isSize ? t.size : isStyle ? t.style : name), choices);
    for (const option of values) {
      const control = button(option.name, () => {
        if (selections.get(group)?.id === option.id) selections.delete(group);
        else selections.set(group, option);
        update();
      }, 'sheet-option');
      if (option.image) {
        control.replaceChildren(image(option.image, '', 'lazy'));
        control.setAttribute('aria-label', option.name);
        control.title = option.name;
      }
      choices.append(control);
      controls.push({control, group, option});
    }
    block.append(field);
  }
  update();
  return block;
}

function detailPhotos(photos, lightbox) {
  const section = element('section', '', 'sheet-detail-photos');
  const grid = element('div', '', 'sheet-detail-photo-grid');
  photos.forEach((photo, index) => {
    const alt = t.photos + ' ' + (index + 1);
    const control = button('', () => lightbox.open(photo, alt), '');
    control.setAttribute('aria-label', alt);
    control.append(image(photo, '', 'lazy'));
    grid.append(control);
  });
  section.append(element('h2', t.photos), grid);
  return section;
}

async function renderProduct(page, status, id) {
  const source = 'https://weidian.com/item.html?itemID=' + id;
  const buy = 'https://www.pikobuy.com/product/detail?' + new URLSearchParams({productUrl:source});
  const layout = element('div', '', 'sheet-product');
  const panel = element('section', '', 'sheet-purchase');
  const title = element('h1', t.details, 'sheet-product-title');
  const productCode = element('p', t.id, 'sheet-product-id');
  productCode.append(' ', element('bdi', id));
  const price = element('span', '', 'sheet-price');
  price.dataset.empty = t.priceUnavailable;
  const copy = button(t.copy, () => copyProductLink(source, copy), 'button sheet-copy-link');
  const actions = element('div', '', 'sheet-product-actions');
  actions.append(platformMenu(id, source), copy);
  panel.append(productCode, price, externalLink(t.buy, buy, 'button sheet-buy'), actions);
  const lightbox = photoLightbox();
  const photosSlot = element('div', '', 'sheet-gallery-slot');
  const photoRegion = element('div');
  photosSlot.append(title, photoRegion);
  layout.append(photosSlot, panel);
  page.append(layout, lightbox.dialog);

  const live = liveListing(id);
  const row = (await catalog().catch(() => [])).find(row => row[1] === id);
  const loadPack = row
    ? json('/data/details-' + Number(row[0]) % 16 + '.json').then(pack => pack[row[0]]?.[1] || []).catch(() => [])
    : Promise.resolve([]);
  const initialTitle = row?.[2] || t.details + ' · ' + id;
  title.textContent = initialTitle;
  document.title = initialTitle + ' | PikoBuy Sheet';
  price.dataset.sheetPrice = row?.[5] ?? '';
  refreshPrices();

  const cached = safePhotos([row?.[4], ...(await loadPack)]);
  if (cached.length) photoRegion.append(gallery(cached, initialTitle, lightbox).frame);

  const listing = await live;
  const titleText = row?.[2] || listing?.titleEn || listing?.title || initialTitle;
  title.textContent = titleText;
  document.title = titleText + ' | PikoBuy Sheet';
  const sellerPhotos = safePhotos(Array.isArray(listing?.images) ? listing.images : []);
  const photos = sellerPhotos.length ? sellerPhotos : cached;
  const listingDetails = [...String(listing?.description || '').matchAll(/<img\b[^>]*\bsrc=["']([^"']+)["']/gi)]
    .map(match => match[1]);
  const details = safePhotos(listingDetails);
  const productGallery = photos.length ? gallery(photos, titleText, lightbox) : null;
  if (productGallery) photoRegion.replaceChildren(productGallery.frame);
  else {
    panel.prepend(title);
    photosSlot.remove();
  }

  const variants = parseOfficialOptions(listing);
  const amounts = variants.skus.map(sku => sku.cny).filter(amount => amount > 0);
  const basePrice = Number(listing?.discountPrice) || Number(listing?.price) || (amounts.length ? Math.min(...amounts) : row?.[5]) || '';
  price.dataset.sheetPrice = basePrice;
  if (variants.options.length) panel.append(variantControls(variants, productGallery, price, basePrice));
  else panel.append(externalLink(t.style + ' / ' + t.size + ' · ' + t.source, source, 'sheet-source'));
  refreshPrices();

  const detail = details.length ? details.slice(0, 32) : cached;
  if (detail.length) page.insertBefore(detailPhotos(detail, lightbox), lightbox.dialog);
  status.textContent = row || listing ? '' : t.empty;
}

async function initCatalog() {
  const main = document.querySelector('main');
  if (!main) return;
  const page = element('section', '', 'wrap sheet-page');
  const title = isImageSearch ? t.image : isSearch ? t.results : t.details;
  if (!productId) page.append(element('h1', title));
  const status = element('p', t.loading, 'sheet-status');
  status.setAttribute('role', 'status');
  page.append(status);
  main.replaceChildren(page);
  document.title = title + ' | PikoBuy Sheet';
  const canonical = document.querySelector('link[rel="canonical"]');
  if (canonical) canonical.href = 'https://pikobuysheet.me' + (productId ? '/product/' + productId + '/' : location.pathname);
  if (isSearch) document.querySelector('meta[name="robots"]')?.setAttribute('content', 'noindex,follow');
  try {
    if (isImageSearch) renderImageSearch(page, status);
    else if (productId) await renderProduct(page, status, productId);
    else await renderSearch(page, status);
  } catch {
    status.textContent = t.error;
  }
}

const heroHeadings = {
  zh: ['从这里', '找到合适的商品', '。'],
  ja: ['気になる商品を', '見つける', '。'],
  ko: ['살펴볼 만한 ', '상품을 찾아보세요', '.'],
  ar: ['اعثر على ', 'المنتجات التي تهمك', '.'],
  ru: ['Найдите ', 'товары, которые вам интересны', '.'],
  tr: ['İlginizi çeken ', 'ürünleri bulun', '.'],
  da: ['Find ', 'varer, der er værd at se nærmere på', '.'],
  no: ['Finn ', 'produkter du vil se nærmere på', '.'],
  fi: ['Löydä ', 'kiinnostavia tuotteita', '.'],
  cs: ['Najděte ', 'zboží, které vás zajímá', '.'],
  ro: ['Găsește ', 'produse care merită o privire', '.'],
  hu: ['Találd meg ', 'az érdekes termékeket', '.'],
  el: ['Βρείτε ', 'προϊόντα που αξίζει να δείτε', '.'],
};

let localeCopyRequest;
function localeCopy() {
  if (language === 'en') return Promise.resolve({});
  return localeCopyRequest ??= Promise.all([
    json('/assets/locales/' + language + '.json').catch(() => ({})),
    json('/assets/locales/supplement/' + language + '.json').catch(() => ({})),
  ]).then(([base, supplement]) => ({...base, ...supplement}));
}

function initFeaturedProducts(section) {
  const track = section.querySelector('[data-featured-track]');
  const previous = section.querySelector('[data-featured-previous]');
  const next = section.querySelector('[data-featured-next]');
  const toggle = section.querySelector('[data-featured-toggle]');
  let playing = !matchMedia('(prefers-reduced-motion: reduce)').matches;
  let visible = false;
  let hover = false;
  const [heading, pause, resume] = featuredLabels(language);
  section.querySelector('h2').textContent = heading;
  const direction = language === 'ar' ? -1 : 1;

  function move(step) {
    const maximum = track.scrollWidth - track.clientWidth;
    if (maximum <= 1) return;
    const offset = Math.abs(track.scrollLeft);
    const item = track.firstElementChild;
    const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
    const distance = (item.getBoundingClientRect().width + gap) * step;
    const wrap = (step > 0 && offset > maximum - 2) || (step < 0 && offset < 2);
    const target = wrap ? (step > 0 ? 0 : maximum) : Math.max(0, Math.min(maximum, offset + distance));
    track.scrollTo({left: target * direction, behavior: wrap || matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth'});
  }

  function updateToggle() {
    toggle.textContent = playing ? pause : resume;
  }

  previous.textContent = t.previous;
  next.textContent = t.next;
  previous.addEventListener('click', () => move(-1));
  next.addEventListener('click', () => move(1));
  toggle.addEventListener('click', () => {
    playing = !playing;
    updateToggle();
  });
  section.addEventListener('pointerenter', () => { hover = true; });
  section.addEventListener('pointerleave', () => { hover = false; });
  new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; }, {threshold:.3}).observe(track);
  setInterval(() => {
    if (playing && visible && !hover && !document.hidden && !track.matches(':focus-within')) move(1);
  }, 3000);
  updateToggle();
}

async function localizeContent() {
  if (language === 'en') return;
  const hero = document.querySelector('.mast h1');
  const heading = heroHeadings[language];
  if (hero && heading) hero.replaceChildren(heading[0], element('em', heading[1]), heading[2]);
  try {
    const copy = await localeCopy();
    if (Object.hasOwn(copy, document.title)) document.title = copy[document.title];
    for (const root of document.querySelectorAll('main, footer')) {
      const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
      while (walker.nextNode()) {
        const node = walker.currentNode;
        if (node.parentElement.closest('script,style,template,option,select,[data-featured-products]')) continue;
        const source = node.nodeValue.trim();
        if (Object.hasOwn(copy, source)) node.nodeValue = node.nodeValue.replace(source, () => copy[source]);
      }
    }
  } catch { /* Keep the original content available if a translation cannot load. */ }
}

function revealFaqQuestion() {
  const question = document.getElementById(location.hash.slice(1));
  if (question?.matches('.sheet-faq-group details')) question.open = true;
}

function start() {
  initHeader();
  const featured = document.querySelector('[data-featured-products]');
  if (featured) initFeaturedProducts(featured);
  if (document.querySelector('.sheet-faq-page')) {
    revealFaqQuestion();
    window.addEventListener('hashchange', revealFaqQuestion);
  }
  for (const action of document.querySelectorAll('[data-sheet-category-action]')) action.textContent = t.catalog;
  if (isCatalogPage) initCatalog();
  else {
    for (const form of document.querySelectorAll('form.search, form[data-main-search]')) configureSearch(form);
    categoryLinks();
    const productIndex = document.querySelector('[data-sheet-products]');
    if (productIndex) initProductIndex(productIndex);
    localizeContent();
  }
}

if (document.readyState === 'complete') start();
else document.addEventListener('DOMContentLoaded', start, {once:true});
