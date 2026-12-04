import { euroRates, languages } from "./preferences";

export const CNY_PER_USD_REFERENCE = 6.6814;

export const formatUsd = (price: string | number) =>
  new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(Number(price) / CNY_PER_USD_REFERENCE);

export const currencyReferenceNote = `Market reference: ¥${CNY_PER_USD_REFERENCE.toFixed(4)} per US$1`;

export function formatSelectedPrice(price: string | number) {
  const preferences = new URLSearchParams(location.search);
  const currency = preferences.get('currency') || 'USD';
  if (currency === 'USD' || !Object.hasOwn(euroRates, currency)) return formatUsd(price);
  const locale = languages.find((entry) => entry[2] === preferences.get('lang'))?.[2] || 'en';
  const amount = Number(price);
  const converted = currency === 'CNY' ? amount
    : amount / CNY_PER_USD_REFERENCE * euroRates[currency] / euroRates.USD;
  return new Intl.NumberFormat(locale, { style: 'currency', currency, currencyDisplay: 'code' }).format(converted);
}
