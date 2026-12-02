import { labels } from './assets/catalog-language.mjs';
import { escape, localePath, productPath, purchaseUrl, registerUrl } from './assets/catalog-shared.mjs';
import { translations } from './guide-translations.mjs';

export const translate = (lang, text) => translations[lang]?.[text] ?? text;
const helpUrl = 'https://www.lolobuy.com/doc?code=1242296499766165';
const freightUrl = 'https://www.lolobuy.com/estimate';
const exampleId = '7854796979';
const title = 'Shopping Guide';
const introduction = 'Follow the steps from finding a product on this spreadsheet to receiving your parcel. The screenshots show the public pages you will use, and the official instructions explain the steps inside your LoloBuy account.';

const steps = [
  {
    title: 'Find a product on this spreadsheet',
    description: 'Search by product name, Weidian link or product ID. Open a result to review the photos and copy the original listing link. Use Image Search if you only have a photo.',
    image: ['spreadsheet-search.jpg', 'Product ID search results on this spreadsheet'],
    mark: [42, 30],
    link: ['Browse products', '/search'],
  },
  {
    title: 'Open the LoloBuy product page',
    description: 'Select Buy on LoloBuy from the detail page. You can also paste the original listing link into the official LoloBuy search box.',
    image: ['official-search.jpg', 'LoloBuy search box and shopping process'],
    mark: [37, 24],
    link: ['Open LoloBuy', exampleId],
  },
  {
    title: 'Confirm the style, size and quantity',
    description: 'On LoloBuy, compare the listing photo with the selected style and size. Confirm quantity and enter any notes for the purchasing agent before adding the item to your cart.',
    image: ['official-options.jpg', 'Style and size choices on the LoloBuy product page'],
    mark: [35, 28],
    link: ['View the example product', '/product/' + exampleId],
  },
  {
    title: 'Pay for the product and domestic delivery',
    description: 'Review the item price and the China domestic delivery charge in the order summary. This payment covers the order before it reaches the LoloBuy warehouse. International shipping is charged later.',
    image: ['official-payment.jpg', 'Price and payment stages on the official product page'],
    mark: [30, 69],
  },
  {
    title: 'Track the purchase and check warehouse photos',
    description: 'Follow the order in My LoloBuy. After the product arrives, open My Warehouse to check the inspection photos against the ordered style, size and quantity. Contact support if anything differs.',
    image: ['official-warehouse.jpg', 'Official instructions for warehouse inspection and storage'],
    link: ['Read the official instructions', helpUrl],
  },
  {
    title: 'Estimate international freight',
    description: 'In Freight estimate, choose your destination and enter the package weight and dimensions when known. Compare the displayed routes, time estimates and restrictions before submitting a parcel.',
    image: ['official-freight.jpg', 'Public LoloBuy freight estimate form'],
    mark: [35, 27],
    link: ['Open LoloBuy', freightUrl],
  },
  {
    title: 'Select items and submit a parcel',
    description: 'In My Warehouse, select the stored items to ship. Confirm the address, available logistics route and packaging options. Review the parcel estimate and pay the international shipping deposit.',
    image: ['official-parcel.jpg', 'Official instructions for parcel submission and international freight'],
    link: ['Read the official instructions', helpUrl],
  },
  {
    title: 'Track the shipment and confirm delivery',
    description: 'Open Parcels in your LoloBuy account to see dispatch and tracking updates. Once the parcel arrives, check the contents and use the parcel’s after-sales option if you need help.',
    image: ['official-tracking.jpg', 'Official instructions for tracking and confirming delivery'],
    link: ['Read the official instructions', helpUrl],
  },
];

export function shoppingGuide(lang) {
  const t = labels(lang);
  const copy = text => escape(translate(lang, text));
  const link = destination => destination === exampleId ? purchaseUrl(exampleId)
    : destination.startsWith('/product/') ? productPath(exampleId, lang)
    : destination.startsWith('/') ? localePath(destination, lang) : destination;
  return `<main class="wrap shop guide-page">
    <h1>${copy(title)}</h1><p class="lead">${copy(introduction)}</p>
    <div class="guide-top-actions"><a class="button" href="${localePath('/search', lang)}">${escape(t.catalog)}</a><a href="${helpUrl}" target="_blank" rel="noopener">${copy('LoloBuy official shopping instructions')} ↗</a></div>
    <ol class="guide-steps">${steps.map(({title, description, image, mark, link: action}) => `<li class="guide-step">
      <div><h2>${copy(title)}</h2><p>${copy(description)}</p>${action ? `<a href="${escape(link(action[1]))}"${action[1].startsWith('/') ? '' : ' target="_blank" rel="noopener"'}>${copy(action[0])} ↗</a>` : ''}</div>
      <figure><a href="/assets/guide/${image[0]}" target="_blank" rel="noopener"><img src="/assets/guide/${image[0]}" alt="${copy(image[1])}" loading="lazy" decoding="async">${mark ? `<span class="guide-arrow" aria-hidden="true" style="--arrow-x:${mark[0]}%;--arrow-y:${mark[1]}%">↓</span>` : ''}</a><figcaption>${copy(image[1])}</figcaption></figure>
    </li>`).join('')}</ol>
    <a class="button" href="${registerUrl}" target="_blank" rel="sponsored noopener">${escape(t.join)}</a>
  </main>`;
}
