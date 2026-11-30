(() => {
  const shop = window.USFansShop;
  const { escape } = shop;
  const allowed = new Set(['image/jpeg', 'image/png', 'image/webp', 'image/avif']);
  let selected = null;
  let matches = [];
  let status;
  let job = 0;

  function paintResults() {
    const root = document.querySelector('[data-image-search]');
    if (!root) return;
    const d = shop.languages[window.usfansActiveLocale].copy.image;
    const preview = root.querySelector('[data-image-preview]');
    preview.hidden = !selected;
    if (selected) preview.querySelector('img').src = selected.url;
    else preview.querySelector('img').removeAttribute('src');
    root.querySelector('[data-image-status]').textContent = status ? d[status] : '';
    root.querySelector('[data-image-matches]').innerHTML = matches.length
      ? `<h2>${escape(d[6])}</h2><div class="shop-grid">${matches.map(item => shop.card({
          ...item, image: new URL(item.image, 'https://findspreadsheet.com').href, cny:Number(item.sourcePrice),
        })).join('')}</div>`
      : '';
    shop.formatPrices(root);
  }

  function clear() {
    job++;
    if (selected) URL.revokeObjectURL(selected.url);
    selected = null;
    matches = [];
    status = undefined;
    paintResults();
  }

  async function choose(file) {
    clear();
    if (!file) return;
    if (!allowed.has(file.type) || file.size > 10 * 1024 * 1024) {
      status = 8;
      paintResults();
      return;
    }
    const id = job;
    selected = {url: URL.createObjectURL(file)};
    status = 5;
    paintResults();
    try {
      const image = new Image();
      image.src = selected.url;
      const [engine] = await Promise.all([import('/image-match.js'), image.decode()]);
      if (id !== job) return;
      const result = await engine.searchImage(image);
      if (id !== job) return;
      matches = result.matches;
      shop.track('image_search');
      status = matches.length ? undefined : 9;
    } catch {
      if (id !== job) return;
      status = 9;
    }
    paintResults();
  }

  shop.renderImageSearch = () => {
    const root = document.querySelector('[data-image-search]');
    if (!root) return;
    const d = shop.languages[window.usfansActiveLocale].copy.image;
    root.innerHTML = `<div class="shop-catalog-head photo-search-head"><h1>${escape(d[0])}</h1>
      <p>${escape(d[1])}</p></div>
      <label class="image-drop" data-upload-box><span class="upload-symbol" aria-hidden="true">↑</span>
      <strong>${escape(d[2])}</strong><small>${escape(d[3])}</small>
      <input type="file" accept="image/jpeg,image/png,image/webp,image/avif" aria-label="${escape(d[1])}"></label>
      <p class="image-privacy">${escape(d[4])}</p>
      <div class="image-selection" data-image-preview hidden>
        <img alt="${escape(d[1])}"><button type="button">${escape(d[7])}</button></div>
      <p role="status" aria-live="polite" data-image-status></p><section data-image-matches></section>`;
    const box = root.querySelector('[data-upload-box]');
    const input = box.querySelector('input');
    input.addEventListener('change', () => {
      const file = input.files[0];
      input.value = '';
      choose(file);
    });
    box.addEventListener('dragover', e => { e.preventDefault(); box.classList.add('is-dragging'); });
    box.addEventListener('dragleave', () => box.classList.remove('is-dragging'));
    box.addEventListener('drop', e => {
      e.preventDefault();
      box.classList.remove('is-dragging');
      choose(e.dataTransfer.files[0]);
    });
    root.querySelector('[data-image-preview] button').addEventListener('click', clear);
    paintResults();
  };
})();
