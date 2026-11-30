const source = 'https://findspreadsheet.com';
const rates = {
  USD:1.0957, EUR:1, CNY:7.2912, GBP:.83504, CAD:1.5608, AUD:1.6431, CHF:.9157,
  SEK:11.208, PLN:4.4678, DKK:7.4737, NOK:10.685, CZK:24.435, RON:5.3437,
  HUF:369.73, BRL:6.0246, MXN:21.3794, JPY:174.81, KRW:1462.65, HKD:8.5774,
  INR:101.904, NZD:1.999, SGD:1.4132,
};
const categories = ['shoes','hoodies-sweaters','t-shirts','jackets','pants-shorts','headwear','accessories','jersey','electronics','other-stuff','ShortSets'];
const icons = [
 'M3 14l5-1 2-6 3 4 3 2 4 1 1 4H3z M3 17h18',
 'M7 8a5 5 0 0110 0l4 3v8h-5v-4H8v4H3v-8z M9 12h6',
 'M8 5l4 3 4-3 5 3-2 5-3-1v8H8v-8l-3 1-2-5z',
 'M9 4h6l3 3 3 12h-5l-1-5v6H9v-6l-1 5H3L6 7z M12 7v13',
 'M6 4h12l2 16h-6l-2-9-2 9H4z M6 7h12',
 'M4 15c0-6 3-9 8-9s8 3 8 8v2H4z M4 16l-2 2h13 M12 8v3',
 'M5 9h14l2 11H3z M9 9V7a3 3 0 016 0v2',
 'M8 4l4 4 4-4 5 4-2 5-3-1v8H8v-8l-3 1-2-5z M10 13h4l-3 5',
 'M4 12a8 8 0 0116 0v5 M4 13h4v6H4z M16 13h4v6h-4z',
 'M4 4h6v6H4z M14 4h6v6h-6z M4 14h6v6H4z M14 14h6v6h-6z',
 'M9 3l3 2 3-2 4 3-2 4-2-1v3H9V9l-2 1-2-4z M6 15h12l1 6h-6l-1-3-1 3H5z',
];
const routes = ['/','/categories/','/products/','/how-it-works/','/image-search/','/faq/'];
const path = location.pathname.replace(/\/?$/, '/');
const params = new URLSearchParams(location.search);
const root = document.getElementById('content');
const $ = (id) => document.getElementById(id);
const cache = new Map();
const esc = value => String(value ?? '').replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
const get = (key) => { try { return localStorage.getItem(key); } catch { return null; } };
const set = (key, value) => { try { localStorage.setItem(key, value); } catch {} };
function load(file) {
  if (!cache.has(file)) {
    const pending = fetch('/data/' + file + '.json').then(response => {
      if (!response.ok) throw new Error(response.status);
      return response.json();
    }).catch(error => {
      cache.delete(file);
      throw error;
    });
    cache.set(file, pending);
  }
  return cache.get(file);
}
const image = url => url && url.startsWith('/') ? source + url : url;
const categoryOf = row => row[3].split('/')[1];
const catalogLink = (category='', query='', page=1) => {
  const search = new URLSearchParams();
  if (category) search.set('category', category);
  if (query) search.set('q', query);
  if (page > 1) search.set('page', String(page));
  return '/products/' + (search.size ? '?' + search : '');
};
const productLink = id => '/product/?id=' + encodeURIComponent(id);
root.addEventListener('error', event => {
  const picture=event.target;
  if (!(picture instanceof HTMLImageElement)) return;
  const style=picture.closest('.style-picture');
  if (style) {
    style.classList.replace('style-picture','style-label');
    style.textContent=style.title;
  } else if (picture.closest('.product-image,.thumbs,.detail-photos')) {
    picture.hidden=true;
  }
}, true);
const normalize = value => value.toLowerCase().normalize('NFKD').replace(/\p{M}/gu, '');
const [locales, articleOrder, imageCopy] = await Promise.all([load('locales'),load('articles'),load('image-search')]);
const saved = get('usfans-language');
let locale = Object.hasOwn(locales,saved) ? saved :
  Object.keys(locales).find(code => code.toLowerCase().startsWith(saved?.toLowerCase() + '-')) || 'en-US';
let currency = Object.hasOwn(rates, get('usfans-currency')) ? get('usfans-currency') : 'USD';
let text = locales[locale];
let renderId = 0;
let detailState = {};
function price(cny) {
  return cny == null ? '—' : new Intl.NumberFormat(locale,{style:'currency',currency}).format(cny * rates[currency] / rates.CNY);
}
function priceElement(cny, detail = false) {
  return '<strong class="price' + (detail ? ' detail-price' : '') + '" data-price="' + esc(cny) + '">' + esc(price(cny)) + '</strong>';
}
function updatePrices() {
  document.querySelectorAll('[data-price]').forEach(node => {
    node.textContent = price(node.dataset.price === '' ? null : Number(node.dataset.price));
  });
}
function paintHeader() {
  document.documentElement.lang = locale;
  $('navigation').innerHTML = routes.map((route,i) => '<a href="'+route+'"'+ (path===route || i===2 && path==='/product/' ? ' aria-current="page"' : '')+'>'+esc(i === 4 ? imageCopy[locale][0] : text.nav[i])+'</a>').join('');
  $('language-label').textContent = text.short;
  $('language-label').setAttribute('aria-label',text.header[0] + ' · ' + text.label);
  $('language-options').innerHTML = Object.entries(locales).map(([code,pack]) =>
    '<button type="button" lang="'+code+'" data-language="'+code+'" aria-pressed="'+(code===locale)+'">'+esc(pack.label)+'</button>').join('');
  $('currency-label').textContent = currency;
  $('currency-label').setAttribute('aria-label',text.header[1] + ' · ' + currency);
  const names = new Intl.DisplayNames(locale,{type:'currency'});
  $('currency-options').innerHTML = Object.keys(rates).map(code =>
    '<button type="button" title="'+esc(names.of(code))+'" data-currency="'+code+'" aria-pressed="'+(code===currency)+'">'+code+'</button>').join('');
  $('join').textContent = text.header[2];
  $('independent').textContent = text.independent;
}
$('language-options').addEventListener('click', event => {
  const button = event.target.closest('[data-language]');
  if (!button) return;
  locale = button.dataset.language;
  text = locales[locale];
  set('usfans-language', locale);
  $('language-menu').open = false;
  $('language-label').focus();
  paint();
});
$('currency-options').addEventListener('click', event => {
  const button = event.target.closest('[data-currency]');
  if (!button) return;
  currency = button.dataset.currency;
  set('usfans-currency', currency);
  $('currency-menu').open = false;
  paintHeader();
  updatePrices();
  $('currency-label').focus();
});
document.addEventListener('click', event => {
  document.querySelectorAll('.picker[open], .agents[open]').forEach(menu => {
    if (!menu.contains(event.target)) menu.open = false;
  });
});
document.addEventListener('keydown', event => {
  if (event.key !== 'Escape') return;
  document.querySelectorAll('.picker[open], .agents[open]').forEach(menu => {
    menu.open = false;
    menu.querySelector('summary')?.focus();
  });
});
function searchForm(query='', category='') {
  return '<form class="search" action="/products/" role="search">' +
    (category ? '<input type="hidden" name="category" value="'+esc(category)+'">' : '')+
    '<input type="search" name="q" aria-label="'+esc(text.search)+'" placeholder="'+esc(text.placeholder)+'" value="'+esc(query)+'" maxlength="220">' +
    '<button class="button">'+esc(text.search)+'</button></form>';
}
function categoryName(key) { return text.categories[categories.indexOf(key)] || key; }
function categoryTiles() {
  const tiles=categories.map((key,index)=>[categoryName(key),catalogLink(key),icons[index]]);
  tiles.push([text.browse,catalogLink(),'M4 6h2 M10 6h10 M4 12h2 M10 12h10 M4 18h2 M10 18h10']);
  return '<div class="category-grid">'+tiles.map(([name,href,icon])=>
    '<a class="category-card" href="'+esc(href)+'"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+icon+'"/></svg><span>'+esc(name)+'</span></a>'
  ).join('')+'</div>';
}
function categoryGuide(copy, category='') {
  if (!copy) return '';
  if (category) {
    return '<section class="category-guide category-guide-single" aria-labelledby="category-guide-title">'+
      '<h2 id="category-guide-title">'+esc(copy.individual)+'</h2><p>'+esc(copy.descriptions[categories.indexOf(category)])+'</p></section>';
  }
  const descriptions = categories.map((key,index) =>
    '<article><h3><a href="'+esc(catalogLink(key))+'">'+esc(categoryName(key))+'</a></h3><p>'+
    esc(copy.descriptions[index])+'</p></article>').join('');
  return '<section class="category-guide" aria-labelledby="category-guide-title"><h2 id="category-guide-title">'+
    esc(copy.overview)+'</h2><div class="category-guide-grid">'+descriptions+'</div></section>';
}
function cards(rows, coverFor = image) {
  return '<div class="grid">'+rows.map((row,i)=>{
    const [id,,name,,photo,cny] = row;
    const cover = coverFor(photo,id);
    const thumbnail = cover ? '<img src="'+esc(cover)+'" alt="" width="230" height="230" '+(i<6?'':'loading="lazy"')+'>' : '';
    return '<a class="product-card" href="'+productLink(id)+'"><span class="product-image">'+thumbnail+'</span><span class="card-text"><small>'+esc(categoryName(categoryOf(row)))+'</small><h3>'+esc(name)+'</h3>'+priceElement(cny)+'</span></a>';
  }).join('')+'</div>';
}
function faqRows(count) {
  return text.faq.slice(0,count).map(([question,answer])=>'<details class="faq-row"><summary>'+esc(question)+'</summary><p>'+esc(answer)+'</p></details>').join('');
}
function faqPage(data) {
  const chinese = locale === 'zh-CN';
  const english = locale === 'en-US';
  const heading = chinese ? 'USFans 常见问题' : 'USFans FAQ';
  const intro = chinese ? '从搜索和购买，到仓库验货、发货与售后。按主题查看问题及对应官方说明。' :
    'Find answers about shopping, warehouse inspection, international shipping and after-sales support. Platform policies link to the relevant USFans source.';
  const topicLinks = data.topics.map(topic => '<a href="#'+esc(topic.id)+'">'+esc(chinese ? topic.zh : topic.en)+'</a>').join('');
  const topics = data.topics.map(topic => {
    const entries = topic.questions.map(([id,sourceKey,enQuestion,enAnswer,zhQuestion,zhAnswer]) => {
      const reference = data.sources[sourceKey];
      const link = reference ? '<a class="secondary-link faq-source" href="'+esc(reference[2])+'"'+
        (reference[2].startsWith('https://')?' target="_blank" rel="noopener"':'')+'>'+esc(reference[chinese ? 1 : 0])+'</a>' : '';
      return '<details class="faq-row" id="faq-'+esc(id)+'"><summary>'+esc(chinese ? zhQuestion : enQuestion)+'</summary><p>'+
        esc(chinese ? zhAnswer : enAnswer)+'</p>'+link+'</details>';
    }).join('');
    return '<section class="faq-topic" id="'+esc(topic.id)+'"><h2>'+esc(chinese ? topic.zh : topic.en)+'</h2><div class="faq-panel">'+entries+'</div></section>';
  }).join('');
  const localizedOverview = chinese || english ? '' : '<div class="faq-local-summary">'+faqRows()+'</div>';
  return page(chinese || english ? heading : text.faqTitle,localizedOverview+'<div class="faq-detail" lang="'+(chinese ? 'zh-CN' : 'en')+'">'+
    (!chinese && !english ? '<h2>Detailed FAQ (English)</h2>' : '')+
    '<p class="faq-intro">'+esc(intro)+'</p><nav class="faq-topics" aria-label="'+(chinese ? '常见问题主题' : 'FAQ topics')+'">'+topicLinks+'</nav>'+topics+'</div>');
}
function revealFaqFragment() {
  const id=location.hash.slice(1);
  const target=id && $(id);
  if (!target || !target.closest('.faq-detail')) return;
  if (target.tagName==='DETAILS') target.open=true;
  target.scrollIntoView({block:'start'});
}
if (path==='/faq/') addEventListener('hashchange',revealFaqFragment);

function guideLinks(count) {
  return articleOrder.slice(0,count).map(slug=>'<a class="guide-link" href="/articles/'+slug+'/">'+esc(text.articles[slug].title)+'</a>').join('');
}
function sectionHeading(title,label='',href='') {
  return '<div class="section-heading"><h2>'+esc(title)+'</h2>'+(href?'<a class="section-link" href="'+esc(href)+'">'+esc(label)+'</a>':'')+'</div>';
}
function home(featured) {
  return '<section class="wrap hero"><div class="hero-copy"><p class="eyebrow">USFANS FINS</p><h1>'+esc(text.title)+'</h1><p>'+esc(text.intro)+'</p>'+searchForm()+
    '</div><div class="hero-art"><img class="hero-photo" src="/assets/port-logistics-hero-v2.webp" alt="" width="1280" height="768" fetchpriority="high"></div></section>'+
    '<section class="wrap section first-section">'+sectionHeading(text.nav[1])+categoryTiles()+'</section>'+
    '<section class="wrap section home-featured">'+sectionHeading(text.featured)+cards(featured,(_photo,id)=>'/assets/featured/'+id+'.webp')+'</section>'+
    '<div class="wrap home-support"><section class="support"><h2>'+esc(text.nav[4])+'</h2>'+guideLinks(2)+
    '<a class="guide-link secondary-link" href="/guides/">'+esc(text.nav[4])+'</a><a class="guide-link secondary-link" href="/how-it-works/">'+esc(text.nav[3])+'</a></section>'+
    '<section class="support"><h2>'+esc(text.faqTitle)+'</h2>'+faqRows(2)+'<a class="guide-link secondary-link" href="/faq/">FAQ</a></section></div>';
}
function page(title, body, reading=false) {
  return '<section class="wrap page'+(reading?' reading':'')+'"><h1 class="page-title">'+esc(title)+'</h1>'+ body +'</section>';
}
function matches(rows, query, category) {
  const q = normalize(query.trim());
  let reference = /^\d+$/.test(q) ? q : '';
  let listing = q.startsWith('/') ? q : '';
  try {
    const url = new URL(query);
    const host = url.hostname.replace(/^www\./,'');
    if (host === 'findspreadsheet.com') listing = url.pathname;
    if (host === 'weidian.com' || host === 'm.weidian.com') reference = [...url.searchParams].find(([key]) => key.toLowerCase() === 'itemid')?.[1] ?? '';
    if (host === 'usfans.com') reference = url.pathname.match(/^\/product\/3\/(\d+)\/?$/)?.[1] ?? '';
  } catch {}
  const queryCategory = text.categories.findIndex(label => normalize(label) === q);
  const terms = q.split(/[\s-]+/).filter(Boolean);
  return rows.filter(row => {
    if (category && categoryOf(row)!==category) return false;
    if (reference) return row[0] === reference || row[1] === reference;
    if (listing) return row[3] === listing;
    if (q && queryCategory>=0) return categoryOf(row)===categories[queryCategory];
    const haystack = normalize(row[2] + ' ' + row[3] + ' ' + categoryName(categoryOf(row)));
    return terms.every(term => haystack.includes(term));
  });
}
function catalog(rows, copy) {
  const category = categories.includes(params.get('category')) ? params.get('category') : '';
  const query = (params.get('q') || '').slice(0,220).trim();
  const result = matches(rows,query,category);
  const perPage = 30;
  const pageCount = Math.max(1, Math.ceil(result.length/perPage));
  const current = Math.min(pageCount,Math.max(1,parseInt(params.get('page'),10)||1));
  const format = new Intl.NumberFormat(locale);
  const filters = ['',...categories].map(key => '<a href="'+esc(catalogLink(key,query))+'"'+
    (key===category ? ' aria-current="page"' : '')+'>'+esc(key ? categoryName(key) : text.browse)+'</a>').join('');
  const pagination = pageCount>1?'<div class="pagination">'+
    (current>1?'<a href="'+esc(catalogLink(category,query,current-1))+'" rel="prev">‹ '+(current-1)+'</a>':'')+
    '<span>'+current+' / '+pageCount+'</span>'+
    (current<pageCount?'<a href="'+esc(catalogLink(category,query,current+1))+'" rel="next">'+(current+1)+' ›</a>':'')+'</div>':'';
  return page(category ? categoryName(category) : text.nav[2],searchForm(query,category)+
    '<div class="catalog-summary"><p class="result-count" role="status">'+format.format(result.length)+'</p>'+
    '<nav class="category-strip" aria-label="'+esc(text.nav[1])+'">'+filters+'</nav></div>'+
    (result.length ? cards(result.slice((current-1)*perPage,current*perPage)) : '<a class="secondary-link" href="/products/">'+esc(text.browse)+'</a>')+
    pagination+(category ? categoryGuide(copy,category) : ''));
}
function photoUrl(value, hostOnly = false) {
  if (typeof value !== 'string') return null;
  try {
    const url = new URL(value,source);
    if (url.protocol !== 'https:' || url.username || url.password) return null;
    if (hostOnly && !(url.hostname === 'si.geilicdn.com' || url.origin === source && url.pathname.startsWith('/uploads/'))) return null;
    return url.href;
  } catch { return null; }
}
async function upstream(pathname, item, param='item') {
  const url = new URL(pathname, source);
  url.searchParams.set(param, item);
  const response = await fetch(url,{signal:AbortSignal.timeout(6500)});
  if (!response.ok) throw new Error(response.status);
  return response.json();
}
function specsFor(data, item) {
  if (String(data?.weidian_id) !== item) return null;
  const gallery = (data.images ?? []).slice(0,24).map(pic=>photoUrl(pic,true)).filter(Boolean);
  const attr = data.specifications?.attrs;
  if (!Array.isArray(attr) || attr.length > 2 || !attr.length) return {gallery};
  const sizeGroup = attr.findIndex(group=>/size|尺[寸码碼]|规格尺寸/i.test(group.attr_title || ''));
  const styleGroup = sizeGroup < 0 ? 0 : attr.length === 2 ? 1-sizeGroup : -1;
  const options = index => (attr[index]?.attr_values ?? []).filter(x=>x.attr_id != null && x.attr_value?.trim()).slice(0,180);
  const styles = options(styleGroup);
  const sizes = options(sizeGroup);
  const styleMap = new Map(styles.map((x,i)=>[String(x.attr_id),i]));
  const sizeMap = new Map(sizes.map((x,i)=>[String(x.attr_id),i]));
  const availablePrices = {};
  for (const sku of Object.values(data.specifications?.skus ?? {}).slice(0,5000)) {
    const ids = String(sku.attr_ids ?? '').split('-');
    const style = styleGroup < 0 ? 0 : styleMap.get(ids[styleGroup]);
    const size = sizeGroup < 0 ? 0 : sizeMap.get(ids[sizeGroup]);
    const cost = Number(sku.price);
    if (style == null || size == null || !(Number(sku.stock)>0) || !Number.isFinite(cost) || cost<=0) continue;
    (availablePrices[style] ??= {})[size] = cost;
  }
  return Object.keys(availablePrices).length ? {
    gallery, styles:styles.map(x=>[x.attr_value.trim(),photoUrl(x.img,true)]), sizes:sizes.map(x=>x.attr_value.trim()),availablePrices,
  } : {gallery};
}
let productData;
function patchProduct() {
  if (!productData || path !== '/product/') return;
  const {row,photos,snapshot,live,agents,qc} = productData;
  const [id,item,name,sourcePath,cover,cny] = row;
  const labels = text.detail;
  const styleData = live?.styles ? live : snapshot;
  const styles = styleData?.styles ?? [];
  const sizes = styleData?.sizes ?? [];
  const available = styleData?.availablePrices ?? {};
  const seller = /^\d{6,15}$/.test(item) ? 'https://weidian.com/item.html?itemID='+item : '';
  const gallery = [...new Set([...(live?.gallery ?? []),...(snapshot?.gallery ?? []),...photos,cover].map(pic=>photoUrl(pic)).filter(Boolean))];
  const activeImage = detailState.image || gallery[0];
  const variantPrice = (styles.length && detailState.style == null || sizes.length && detailState.size == null)
    ? cny : available[detailState.style ?? 0]?.[detailState.size ?? 0] ?? cny;
  const styleHtml = styles.length ? '<fieldset class="options-field"><legend>'+esc(labels[4])+(detailState.style==null?'':' · '+esc(styles[detailState.style]?.[0]))+'</legend><div class="styles">' + styles.map(([name,url],index)=>
   '<button type="button" class="tile-button'+(url?' style-picture':'')+'" data-style="'+index+'" title="'+esc(name)+'" aria-label="'+esc(name)+'" aria-pressed="'+(detailState.style===index)+'"'+(!available[index]?' disabled':'')+'>'+(url?'<img src="'+esc(url)+'" alt="" width="65" height="65">':esc(name))+'</button>').join('')+'</div></fieldset>' : '';
  const sizesHtml = sizes.length ? '<fieldset class="options-field"><legend>'+esc(labels[5])+'</legend><div class="sizes">' + sizes.map((size,index)=>
   '<button type="button" class="tile-button" data-size="'+index+'" aria-pressed="'+(detailState.size===index)+'"'+
   ((detailState.style!=null ? available[detailState.style]?.[index] == null : !Object.values(available).some(row=>row[index]!=null))?' disabled':'')+'>'+esc(size)+'</button>').join('')+'</div></fieldset>' : '';
  const agentMenu = '<details class="agents"><summary class="secondary-button">'+esc(labels[1])+'</summary><div class="agent-grid">'+agents.map(([name,logo,link])=>
    '<a href="'+esc(link.replace('{item}',item))+'" target="_blank" rel="noopener nofollow"><img src="'+esc(logo)+'" alt="">'+esc(name)+'</a>').join('')+
    '<a href="'+esc(seller)+'" target="_blank" rel="noopener nofollow">Weidian</a></div></details>';
  const photosToShow = qc?.length ? qc : gallery;
  const index = Math.max(0,gallery.indexOf(activeImage));
  const scroll = $('product-thumbs')?.scrollLeft ?? 0;
  const variantScroll = $('product-styles')?.scrollTop ?? 0;
  root.innerHTML = '<article class="wrap page"><nav class="crumbs"><a href="/products/">'+esc(text.nav[2])+'</a><span aria-hidden="true">/</span><a href="'+catalogLink(categoryOf(row))+'">'+esc(categoryName(categoryOf(row)))+'</a></nav>'+
   '<div class="detail-columns"><div>'+ (activeImage?'<a class="main-picture" href="'+esc(activeImage)+'" target="_blank" rel="noopener"><img src="'+esc(activeImage)+'" alt="'+esc(name)+'" fetchpriority="high"></a>':'')+
   (gallery.length>1?'<div class="gallery-controls"><button class="secondary-button" data-gallery="'+((index+gallery.length-1)%gallery.length)+'" aria-label="‹ '+esc(labels[6])+'">‹</button><div class="thumbs" id="product-thumbs">'+gallery.map((url,i)=>
    '<button type="button" data-gallery="'+i+'" aria-label="'+esc(labels[6])+' '+(i+1)+'" aria-pressed="'+(url===activeImage)+'"><img src="'+esc(url)+'" alt="" width="58" height="58"></button>').join('')+
    '</div><button class="secondary-button" data-gallery="'+((index+1)%gallery.length)+'" aria-label="'+esc(labels[6])+' ›">›</button></div>':'')+'</div>'+
   '<div class="detail-info"><h1>'+esc(name)+'</h1><p class="subtle">'+(seller?'Weidian ID '+esc(item):'#'+esc(id))+'</p>'+
   (variantPrice!=null?priceElement(variantPrice,true)+'<p class="subtle">'+esc(text.header[3])+' · ECB 2026-11-27</p>':'')+
   (seller?'<a class="button buy" href="https://www.usfans.com/product/3/'+item+'" rel="noopener sponsored" target="_blank">'+esc(labels[0])+'</a>'+
   '<div class="actions">'+agentMenu+'<button type="button" class="secondary-button" id="copy-product">'+esc(labels[2])+'</button></div>':'')+
   styleHtml.replace('class="styles"','class="styles" id="product-styles"')+sizesHtml+
   ((styles.length || sizes.length)?'<p class="subtle">'+esc(labels[7])+'</p>':'')+
   '<a class="secondary-link" href="'+esc(source+sourcePath)+'" rel="noopener" target="_blank">'+esc(text.source)+'</a></div></div>'+
   (photosToShow.length?'<section class="detail-photos-wrap"><h2>'+esc(qc?.length ? 'QC' : labels[6])+' <small>· '+photosToShow.length+'</small></h2><div class="detail-photos">'+photosToShow.map((url,i)=>'<a href="'+esc(url)+'" target="_blank" rel="noopener"><img src="'+esc(url)+'" alt="'+esc(name)+' · '+(i+1)+'" width="135" height="135"></a>').join('')+'</div></section>':'')+'</article>';
  if ($('product-thumbs')) $('product-thumbs').scrollLeft = scroll;
  if ($('product-styles')) $('product-styles').scrollTop = variantScroll;
  root.querySelectorAll('[data-gallery]').forEach(button=>button.onclick=()=>{
    detailState.image=gallery[Number(button.dataset.gallery)];
    patchProduct();
    const selected = $('product-thumbs')?.querySelector('[aria-pressed=true]');
    if (selected) {
      selected.focus({preventScroll:true});
      selected.scrollIntoView({block:'nearest',inline:'nearest'});
    }
  });
  root.querySelectorAll('[data-style]').forEach(button=>button.onclick=()=>{
    detailState.style = Number(button.dataset.style);
    if (available[detailState.style]?.[detailState.size] == null) detailState.size=null;
    detailState.image=styles[detailState.style][1] || gallery[0];
    patchProduct();
    root.querySelector('[data-style="'+detailState.style+'"]')?.focus({preventScroll:true});
  });
  root.querySelectorAll('[data-size]').forEach(button=>button.onclick=()=>{
    detailState.size=Number(button.dataset.size);
    patchProduct();
    root.querySelector('[data-size="'+detailState.size+'"]')?.focus({preventScroll:true});
  });
  if ($('copy-product')) $('copy-product').onclick=async()=>{
    const button=$('copy-product');
    try { await navigator.clipboard.writeText(seller); button.textContent=labels[3]; }
    catch {
      if ($('manual-copy')) { $('manual-copy').select(); return; }
      const input=document.createElement('input');
      input.id='manual-copy';
      input.className='manual-copy';
      input.value=seller;
      input.readOnly=true;
      input.setAttribute('aria-label',labels[8]);
      button.parentNode.after(input);
      input.focus();
      input.select();
    }
  };
}
async function product(id, turn) {
  if (!/^\d{1,12}$/.test(id)) return false;
  if (productData) { patchProduct(); return true; }
  const [bucket,agents,snaps] = await Promise.all([load('details-'+(Number(id)%16)),load('agents'),load('snapshot')]);
  if (!Object.hasOwn(bucket,id) || turn!==renderId) return false;
  const [row,photos] = bucket[id];
  const item = row[1];
  productData={row,photos,agents,snapshot:snaps[item]};
  document.title=row[2]+' | USFans Fins';
  patchProduct();
  if (/^\d{6,15}$/.test(item)) {
    upstream('/api/Goods/getSkuData',item,'weidian_id').then(data=>{
      const latest=specsFor(data,item);
      if (latest && (detailState.style != null || detailState.size != null)) {
        productData.live={gallery:latest.gallery};
      } else productData.live=latest;
      if (productData.live) patchProduct();
    }).catch(()=>{});
    fetch('/api/qc?item='+encodeURIComponent(item),{signal:AbortSignal.timeout(6500)})
      .then(response=>response.ok ? response.json() : null)
      .then(result=>{
        if (!Array.isArray(result?.images) || !result.images.length) return;
        productData.qc=[...new Set(result.images.map(pic=>photoUrl(pic)).filter(Boolean))];
        if (productData.qc.length) patchProduct();
      }).catch(()=>{});
  }
  return true;
}
const uploadTypes = ['image/jpeg','image/png','image/webp','image/avif'];
const uploadLimit = 10 * 1024 * 1024;
let imageRequest = 0;
let imageState = {url:'',status:'',result:null};
function clearImage() {
  imageRequest += 1;
  if (imageState.url) URL.revokeObjectURL(imageState.url);
  imageState = {url:'',status:'',result:null};
}
async function selectImage(file) {
  if (!file) return;
  clearImage();
  if (!uploadTypes.includes(file.type) || !file.size || file.size > uploadLimit) {
    imageState.status='invalid';
    updateImageResults();
    return;
  }
  const request=imageRequest;
  const url=URL.createObjectURL(file);
  imageState={url,status:'searching',result:null};
  updateImageResults();
  try {
    const query=new Image();
    query.src=url;
    await query.decode();
    if (query.naturalWidth*query.naturalHeight>36_000_000) throw new Error('Image too large');
    if (request!==imageRequest) return;
    const {searchImage}=await import('./image-match.js');
    const result=await searchImage(query);
    if (request!==imageRequest) return;
    imageState={url,status:'',result};
  } catch {
    if (request!==imageRequest) return;
    clearImage();
    imageState.status='error';
  }
  updateImageResults();
}
function updateImageResults() {
  if (!$('image-results')) return;
  const labels=imageCopy[locale];
  const {url,status,result}=imageState;
  const message={searching:labels[5],invalid:labels[8],error:labels[9]}[status];
  const preview=$('image-query');
  preview.hidden=!url;
  if (url) $('image-thumbnail').src=url;
  else $('image-thumbnail').removeAttribute('src');
  $('image-status').textContent=message || '';
  $('image-results').innerHTML=result ?
    '<h2>'+esc(labels[6])+'</h2><p class="subtle">'+esc(labels[10])+' · '+result.compared.toLocaleString(locale)+'</p>'+cards(result.matches) : '';
}
function paintImageSearch() {
  const labels=imageCopy[locale];
  root.innerHTML = page(labels[0],'<label class="image-drop" id="image-drop" for="image-file">'+
    '<span class="upload-icon" aria-hidden="true">⇧</span><strong>'+esc(labels[1])+'</strong><span>'+esc(labels[2])+
    '</span><small id="image-file-types">'+esc(labels[3])+'</small>'+
    '<input type="file" id="image-file" aria-label="'+esc(labels[1])+'" aria-describedby="image-file-types" accept="'+uploadTypes.join(',')+'"></label>'+
    '<p class="subtle">'+esc(labels[4])+'</p><div class="image-query" id="image-query" hidden><img id="image-thumbnail" alt="'+esc(labels[1])+
    '"><button class="secondary-button" id="clear-image" type="button">'+esc(labels[7])+'</button></div>'+
    '<p id="image-status" class="subtle" role="status"></p><section id="image-results" class="image-results" aria-label="'+esc(labels[6])+'"></section>');
  const drop=$('image-drop');
  const input=$('image-file');
  input.onchange=()=>selectImage(input.files[0]);
  drop.ondragover=event=>{event.preventDefault();drop.classList.add('dragging');};
  drop.ondragleave=event=>{if (!drop.contains(event.relatedTarget)) drop.classList.remove('dragging');};
  drop.ondrop=event=>{
    event.preventDefault();
    drop.classList.remove('dragging');
    input.value='';
    selectImage(event.dataTransfer.files[0]);
  };
  $('clear-image').onclick=()=>{
    clearImage();
    input.value='';
    updateImageResults();
    input.focus();
  };
  updateImageResults();
}

const workflowImages=[
  ['search',1255,174,57,37,155], ['detail',613,272,72,61,129],
  ['order',585,319,83,79,108], ['arrival',1000,94,59,25,115],
  ['qc',628,234,42,69,158], ['shipping',1260,240,30,12,151],
  ['tracking',1000,93,37,25,138],
];
function paintWorkflow(copy) {
  const guide=copy[locale] || copy['en-US'];
  const targets=['/products/','/product/?id=1025','https://usfans.com/product/3/7688954752',
    'https://usfans.com/help/HCON_STATIC_009','https://usfans.com/product/1/783198063419',
    copy.shippingUrl,'https://usfans.com/help/HCON_STATIC_009'];
  const cards=guide.steps.map(([title,body],index)=>{
    const [name,width,height,x,y,angle]=workflowImages[index];
    const url='/assets/workflow/'+name+'.webp';
    return '<li class="workflow-step"><span class="step-number">'+(index+1)+'</span><div class="step-body"><h2>'+esc(title)+'</h2><p>'+esc(body)+'</p>'+
      '<a class="secondary-link" href="'+esc(targets[index])+'"'+(index>1?' target="_blank" rel="noopener"':'')+'>'+esc(guide.open)+'</a></div>'+
      '<a class="step-shot" href="'+url+'" target="_blank" rel="noopener"><img src="'+url+'" width="'+width+'" height="'+height+'" loading="'+(index<2?'eager':'lazy')+
      '" alt="'+esc(title)+'"><span class="shot-arrow" aria-hidden="true" style="--x:'+x+'%;--y:'+y+'%;--angle:'+angle+'deg"></span></a></li>';
  }).join('');
  root.innerHTML=page(text.nav[3],'<p class="workflow-intro">'+esc(guide.intro)+'</p><ol class="workflow-timeline">'+cards+'</ol>'+
    '<p class="subtle"><a class="secondary-link" href="https://usfans.com/help/HCON_STATIC_009" target="_blank" rel="noopener">'+esc(guide.source)+'</a></p>');
}

async function paint() {
  const turn=++renderId;
  paintHeader();
  const routeIndex=routes.indexOf(path);
  document.title=(routeIndex>0?text.nav[routeIndex]:text.title)+' | USFans Fins';
  const back='<a class="secondary-link" href="/products/">'+esc(text.browse)+'</a>';
  try {
    if (path==='/') {
      const featured=await load('featured');
      if (turn===renderId) root.innerHTML=home(featured);
    } else if (path==='/categories/') {
      const copy=await load('category-copy');
      if (turn===renderId) root.innerHTML=page(text.nav[1],categoryTiles()+categoryGuide(copy[locale]));
    } else if (path==='/products/') {
      if (!root.hasChildNodes()) root.innerHTML=page(text.nav[2],'<p role="status">…</p>');
      const category=params.get('category');
      const [rows,copy]=await Promise.all([load('index'),categories.includes(category)?load('category-copy'):null]);
      if (turn!==renderId) return;
      root.innerHTML=catalog(rows,copy?.[locale]);
      const active = root.querySelector('.category-strip [aria-current]');
      if (active) {
        const strip=active.parentElement;
        if (active.offsetLeft+active.offsetWidth>strip.clientWidth) strip.scrollLeft=active.offsetLeft;
      }
    } else if (path==='/product/') {
      if (!root.hasChildNodes()) root.innerHTML=page(text.nav[2],'<p role="status">…</p>');
      const rendered=await product(params.get('id') || '',turn);
      if (turn===renderId && !rendered) root.innerHTML=page(text.nav[2],back);
    } else if (path==='/image-search/') {
      document.title=imageCopy[locale][0]+' | USFans Fins';
      paintImageSearch();
    } else if (path==='/how-it-works/') {
      const guide=await load('workflow');
      if (turn===renderId) paintWorkflow(guide);
    }
    else if (path==='/guides/') root.innerHTML=page(text.nav[4],guideLinks(),true);
    else if (path==='/faq/') {
      const data=await load('faq');
      if (turn===renderId) {
        root.innerHTML=faqPage(data);
        revealFaqFragment();
      }
    }
    else if (path.startsWith('/articles/')) {
      const article=text.articles[path.split('/')[2]];
      if (!article) { root.innerHTML=page('404',back); return; }
      document.title=article.title+' | USFans Fins';
      root.innerHTML=page(article.title,'<div lang="'+esc(article.lang || locale)+'">'+article.paragraphs.map(part=>'<p>'+esc(part)+'</p>').join('')+'</div><a class="secondary-link" href="/guides/">'+esc(text.nav[4])+'</a>',true);
      if (article.lang) root.querySelector('h1').lang=article.lang;
    } else root.innerHTML=page('404',back);
  } catch (error) {
    if (turn===renderId) root.innerHTML=page(text.nav[2],back);
    console.error(error);
  }
}
paint();
