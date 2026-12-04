export const registrationUrl = 'https://litbuy.com/register?inviteCode=E32JME4UQ';

export function purchaseLinks(weidianId: unknown) {
  const id = String(weidianId ?? '');
  if (!/^\d+$/.test(id)) return null;
  const source = encodeURIComponent(`https://weidian.com/item.html?itemID=${id}`);
  return {
    litbuy: `https://litbuy.com/product/weidian/${id}`,
    alternatives: [
      ['USFans', `https://www.usfans.com/product/3/${id}`],
      ['Hipobuy', `https://hipobuy.com/product/weidian/${id}`],
      ['Oopbuy', `https://oopbuy.com/product/weidian/${id}`],
      ['Ootdbuy', `https://ootdbuy.com/goods/details?id=${id}&channel=weidian`],
      ['KakoBuy', `https://kakobuy.com/item/details?url=${source}`],
      ['LoloBuy', `https://lolobuy.com/productDetail/${id}?url=${source}`],
    ],
  };
}
