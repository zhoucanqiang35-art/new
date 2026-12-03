import { purchaseUrl } from "../../public/storefront/catalog-shared.mjs";
import type { Locale } from "./locales";
import { catalogPath } from "./storefront";
import { officialHelpUrl } from "./shopping-guide-copy";

const estimateUrl = "https://www.lolobuy.com/estimate";
const exampleId = "7854796979";
const officialProduct = purchaseUrl(exampleId);

export function shoppingSteps(locale: Locale) {
  const results = catalogPath(locale, "/search", new URLSearchParams({ q: exampleId }));
  const imageSearch = catalogPath(locale, "/image-search");
  const example = catalogPath(locale, `/product/${exampleId}`);

  return [
    {
      title: "Find a product on this spreadsheet",
      featured: true,
      summary: "Search by product name, Weidian link or product ID. Open a result to review the photos and copy the original listing link. Use Image Search if you only have a photo.",
      screenshot: "find-product.webp",
      width: 1078,
      height: 526,
      alt: "Product ID search results on this spreadsheet",
      mark: [8, 21],
      href: results,
      action: "Browse products",
    },
    {
      title: "image-search",
      screenshot: "find-by-image.webp",
      width: 1078,
      height: 545,
      mark: [43, 33],
      href: imageSearch,
      action: "image-search",
    },
    {
      title: "Open the LoloBuy product page",
      featured: true,
      summary: "Select Buy on LoloBuy from the detail page. You can also paste the original listing link into the official LoloBuy search box.",
      screenshot: "buy-on-lolobuy.webp",
      width: 1078,
      height: 565,
      alt: "Detail photos",
      mark: [52, 34],
      href: example,
      action: "View the example product",
    },
    {
      title: "Confirm the style, size and quantity",
      summary: "On LoloBuy, compare the listing photo with the selected style and size. Confirm quantity and enter any notes for the purchasing agent before adding the item to your cart.",
      screenshot: "official-options.jpg",
      width: 853,
      height: 479,
      alt: "Style and size choices on the LoloBuy product page",
      mark: [29, 9],
      href: officialProduct,
      action: "Open LoloBuy",
    },
    {
      title: "Pay for the product and domestic delivery",
      summary: "Review the item price and the China domestic delivery charge in the order summary. This payment covers the order before it reaches the LoloBuy warehouse. International shipping is charged later.",
      screenshot: "official-payment.jpg",
      width: 854,
      height: 245,
      alt: "Price and payment stages on the official product page",
      mark: [23, 77],
      href: officialProduct,
      action: "Open LoloBuy",
    },
    {
      title: "Track the purchase and check warehouse photos",
      summary: "Follow the order in My LoloBuy. After the product arrives, open My Warehouse to check the inspection photos against the ordered style, size and quantity. Contact support if anything differs.",
      screenshot: "official-warehouse.jpg",
      width: 904,
      height: 274,
      alt: "Official instructions for warehouse inspection and storage",
      href: officialHelpUrl,
      action: "Read the official instructions",
    },
    {
      title: "Estimate international freight",
      featured: true,
      summary: "In Freight estimate, choose your destination and enter the package weight and dimensions when known. Compare the displayed routes, time estimates and restrictions before submitting a parcel.",
      screenshot: "official-freight.jpg",
      width: 1228,
      height: 322,
      alt: "Public LoloBuy freight estimate form",
      mark: [18, 32],
      href: estimateUrl,
      action: "Open LoloBuy",
    },
    {
      title: "Select items and submit a parcel",
      summary: "In My Warehouse, select the stored items to ship. Confirm the address, available logistics route and packaging options. Review the parcel estimate and pay the international shipping deposit.",
      screenshot: "official-parcel.jpg",
      width: 904,
      height: 435,
      alt: "Official instructions for parcel submission and international freight",
      href: officialHelpUrl,
      action: "Read the official instructions",
    },
    {
      title: "Track the shipment and confirm delivery",
      summary: "Open Parcels in your LoloBuy account to see dispatch and tracking updates. Once the parcel arrives, check the contents and use the parcel’s after-sales option if you need help.",
      screenshot: "official-tracking.jpg",
      width: 904,
      height: 486,
      alt: "Official instructions for tracking and confirming delivery",
      href: officialHelpUrl,
      action: "Read the official instructions",
    },
  ];
}
