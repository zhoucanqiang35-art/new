import { cloneElement, type ComponentProps, type ReactElement } from 'react';
import type { Language } from './catalog-language';
import type GuidePage from './guide-page';

const entries = {
  'how-pikobuy-works': () => import('./how-pikobuy-works/page'),
  'qc-guide': () => import('./qc-guide/page'),
  'shipping-guide': () => import('./shipping-guide/page'),
  'buyer-checklist': () => import('./buyer-checklist/page'),
  'how-to-use-pikobuy-spreadsheet': () => import('./how-to-use-pikobuy-spreadsheet/page'),
  'pikobuy-return-policy': () => import('./pikobuy-return-policy/page'),
  'pikobuy-product-links': () => import('./pikobuy-product-links/page'),
  'pikobuy-shipping-calculator': () => import('./pikobuy-shipping-calculator/page'),
  'pikobuy-payment-methods': () => import('./pikobuy-payment-methods/page'),
  'pikobuy-forwarding-guide': () => import('./pikobuy-forwarding-guide/page'),
  'pikobuy-tracking': () => import('./pikobuy-tracking/page'),
  'pikobuy-customs': () => import('./pikobuy-customs/page'),
  'pikobuy-packaging': () => import('./pikobuy-packaging/page'),
  'pikobuy-warehouse': () => import('./pikobuy-warehouse/page'),
  'pikobuy-order-status': () => import('./pikobuy-order-status/page'),
  'pikobuy-parcel-submission': () => import('./pikobuy-parcel-submission/page'),
  'pikobuy-shipping-times': () => import('./pikobuy-shipping-times/page'),
  'pikobuy-parcel-consolidation': () => import('./pikobuy-parcel-consolidation/page'),
  'pikobuy-shipping-insurance': () => import('./pikobuy-shipping-insurance/page'),
  'pikobuy-prohibited-items': () => import('./pikobuy-prohibited-items/page'),
};

export function isEnglishArticle(page: string): page is keyof typeof entries {
  return Object.hasOwn(entries,page);
}

export async function EnglishFallbackArticle({page, lang, intro, embedded}: {
  page: keyof typeof entries;
  lang: Language;
  intro?: string;
  embedded?: boolean;
}) {
  const {default: render} = await entries[page]();
  return cloneElement(render() as ReactElement<ComponentProps<typeof GuidePage>>, {chromeLang: lang, localizedIntro:intro, embedded});
}
