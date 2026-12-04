export const registrationUrl = 'https://litbuy.com/register?inviteCode=E32JME4UQ';

export function purchaseLinks(weidianId: unknown) {
  const id = String(weidianId ?? '');
  if (!/^\d+$/.test(id)) return null;
  return {
    litbuy: `https://litbuy.com/product/weidian/${id}`,
    alternatives: [
      ['USFans', `https://www.usfans.com/product/3/${id}`],
      ['Hipobuy', `https://hipobuy.com/product/weidian/${id}`],
      ['Oopbuy', `https://oopbuy.com/product/weidian/${id}`],
      ['Joyagoo', `https://joyagoo.com/product?id=${id}&platform=WEIDIAN`],
      ['Pikobuy', `https://pikobuy.com/product/detail?productUrl=${encodeURIComponent(`https://weidian.com/item.html?itemID=${id}`)}`],
      ['LoloBuy', `https://lolobuy.com/productDetail/${id}?url=${encodeURIComponent(`https://weidian.com/item.html?itemID=${id}`)}`],
    ],
  };
}
