import { currencies, labels, languages } from './catalog-language.mjs';

const registration = 'https://www.pikobuy.com/register?invitedCode=KPNJVF&inviteUserId=1109716';
const mainSite = 'https://findspreadsheet.com';
const url = new URL(location.href);
const productIdPattern = /^\d{6,16}$/;
const productRoute = url.pathname.match(/^\/product\/(\d{6,16})\/?$/);
const isImageSearch = /^\/image-search\/?$/.test(url.pathname);
const isSearch = /^\/search\/?$/.test(url.pathname);
const isCatalogPage = Boolean(productRoute || isImageSearch || isSearch);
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
const navRoutes = {
  '/': t.home,
  '/categories/': t.categories,
  '/product-details/': t.details,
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
    const [brands, styles, guides, menu] = navLabels[language];
    const destinations = { ...navRoutes, '/brands/': brands, '/styles/': styles, '/guides/': guides };
    for (const anchor of nav.querySelectorAll('a[href]')) {
      const target = new URL(anchor.href);
      anchor.textContent = destinations[target.pathname] || anchor.textContent;
      const current = target.pathname === url.pathname || Boolean(productRoute && target.pathname === '/product-details/');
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
    location.assign(id ? href('/product/' + id + '/') : href('/search/', {q:query}));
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
    const card = link('', href('/product/' + id + '/'), 'sheet-tile');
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
  if (category === 'bags') return group === 'accessories' && /\b(bags?|satchels?|backpacks?|totes?)\b/i.test(row[2] + row[3]);
  if (category === 'watches') return group === 'electronics' && /\b(watch(?:es)?|wristwatch(?:es)?)\b/i.test(row[2] + row[3]);
  if (category === 'hoodies-jackets') return ['hoodies-sweaters','jackets'].includes(group);
  return group === (Object.hasOwn(aliases, category) ? aliases[category] : category);
}

function categoryLinks() {
  const category = url.pathname.match(/^\/categories\/([a-z-]+)\/?$/)?.[1];
  if (category) {
    const panel = document.querySelector('.action-panel') || document.querySelector('.cta') || document.querySelector('main');
    const browse = panel?.querySelector('a.button[href^="https://findspreadsheet.com"]');
    const destination = href('/search/', {category});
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
  page.insertBefore(searchForm(query), status);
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
    if (id) page.append(link(t.details + ' · ' + id, href('/product/' + id + '/'), 'button'));
    return;
  }
  const size = 24;
  const pages = Math.ceil(rows.length / size);
  const requested = Number.parseInt(url.searchParams.get('page'), 10) || 1;
  const current = Math.max(1, Math.min(requested, pages));
  status.textContent = new Intl.NumberFormat(language).format(rows.length) + ' · ' + t.results;
  page.append(catalogGrid(rows.slice((current - 1) * size, current * size)));
  if (pages > 1) {
    const pager = element('nav', '', 'sheet-pager');
    const pageLink = (text, next) => link(text, href(url.pathname, {q:query, category, page:next}), 'button');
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
  page.replaceChildren(element('h1', t.details), status);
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
      const {searchImage} = await import('./image-match.mjs');
      const matches = await searchImage(preview);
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

function gallery(photos, title) {
  const frame = element('div', '', 'sheet-gallery');
  const active = image(photos[0], title);
  frame.append(active);
  if (photos.length > 1) {
    const thumbs = element('div', '', 'sheet-thumbs');
    const tools = element('div', '', 'sheet-pager');
    let current = 0;
    function show(index) {
      current = (index + photos.length) % photos.length;
      active.src = new URL(photos[current], mainSite);
      for (const [position, thumb] of [...thumbs.children].entries()) {
        thumb.setAttribute('aria-pressed', String(position === current));
      }
    }
    photos.forEach((photo, index) => {
      const control = button('', () => show(index), '');
      control.setAttribute('aria-label', t.photos + ' ' + (index + 1));
      control.append(image(photo, '', 'lazy'));
      thumbs.append(control);
    });
    tools.append(button(t.previous, () => show(current - 1)), button(t.next, () => show(current + 1)));
    frame.append(thumbs, tools);
    show(0);
  }
  return frame;
}

async function renderProduct(page, status, id) {
  const source = 'https://weidian.com/item.html?itemID=' + id;
  const buy = 'https://www.pikobuy.com/product/detail?' + new URLSearchParams({productUrl:source});
  const layout = element('div', '', 'sheet-product');
  const panel = element('section', '', 'sheet-purchase');
  const title = element('h1', t.details);
  const price = element('span', '', 'sheet-price');
  price.dataset.empty = t.priceUnavailable;
  const buyLink = link(t.buy, buy, 'button');
  buyLink.target = '_blank';
  buyLink.rel = 'noopener noreferrer';
  panel.append(title, element('p', t.id + ': ' + id), price, buyLink, link(t.source, source, 'sheet-source'));
  layout.append(panel);
  page.append(layout);
  const row = (await catalog()).find(row => row[1] === id);
  const titleText = row?.[2] || t.details + ' · ' + id;
  let photos = row?.[4] ? [row[4]] : [];
  if (row) {
    const shard = Number(row[0]) % 16;
    const pack = await json('/data/details-' + shard + '.json').catch(() => ({}));
    photos = [...new Set([...(pack[row[0]]?.[1] || []), ...photos])].filter(Boolean);
  }
  title.textContent = titleText;
  document.title = titleText + ' | PikoBuy Sheet';
  if (photos.length) layout.prepend(gallery(photos, titleText));
  price.dataset.sheetPrice = row?.[5] ?? '';
  refreshPrices();
  status.textContent = row ? '' : t.empty;
}

async function initCatalog() {
  const main = document.querySelector('main');
  if (!main) return;
  const page = element('section', '', 'wrap sheet-page');
  const title = isImageSearch ? t.image : isSearch ? t.results : t.details;
  if (!productRoute) page.append(element('h1', title));
  const status = element('p', t.loading, 'sheet-status');
  status.setAttribute('role', 'status');
  page.append(status);
  main.replaceChildren(page);
  document.title = title + ' | PikoBuy Sheet';
  const canonical = document.querySelector('link[rel="canonical"]');
  if (canonical) canonical.href = 'https://pikobuysheet.me' + location.pathname;
  if (isSearch) document.querySelector('meta[name="robots"]')?.setAttribute('content', 'noindex,follow');
  try {
    if (isImageSearch) renderImageSearch(page, status);
    else if (productRoute) await renderProduct(page, status, productRoute[1]);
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

async function localizeContent() {
  if (language === 'en') return;
  const hero = document.querySelector('.mast h1');
  const heading = heroHeadings[language];
  if (hero && heading) hero.replaceChildren(heading[0], element('em', heading[1]), heading[2]);
  try {
    const copy = await json('/assets/locales/' + language + '.json');
    if (Object.hasOwn(copy, document.title)) document.title = copy[document.title];
    for (const root of document.querySelectorAll('main, footer')) {
      const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
      while (walker.nextNode()) {
        const node = walker.currentNode;
        if (node.parentElement.closest('script,style,template,option,select')) continue;
        const source = node.nodeValue.trim();
        if (Object.hasOwn(copy, source)) node.nodeValue = node.nodeValue.replace(source, () => copy[source]);
      }
    }
  } catch { /* Keep the original content available if a translation cannot load. */ }
}

function start() {
  initHeader();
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
