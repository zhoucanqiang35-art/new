export const registrationUrl = 'https://litbuy.com/register?inviteCode=E32JME4UQ';

const agents = [
  {"name": "USFans", "logo": "/assets/agents/usfans.webp", "template": "https://usfans.com/product/3/{id}"},
  {"name": "HipoBuy", "logo": "/assets/agents/hipobuy.webp", "template": "https://hipobuy.com/product/weidian/{id}"},
  {"name": "Oopbuy", "logo": "/assets/agents/oopbuy.webp", "template": "https://oopbuy.com/product/weidian/{id}"},
  {"name": "OOTDBuy", "logo": "/assets/agents/ootdbuy.webp", "template": "https://ootdbuy.com/goods/details?id={id}&channel=weidian"},
  {"name": "KakoBuy", "logo": "/assets/agents/kakobuy.webp", "template": "https://kakobuy.com/item/details?url={url}"},
  {"name": "LoloBuy", "logo": "/assets/agents/lolobuy.webp", "template": "https://www.lolobuy.com/productDetail/{id}?url={url}"},
  {"name": "PonyBuy", "logo": "/assets/agents/ponybuy.webp", "template": "https://www.ponybuy.com/en-gb/goods?product_id={id}&platform=weidian"},
  {"name": "CNShopper", "logo": "/assets/agents/cnshopper.webp", "template": "https://www.cnshopper.com/product/weidian/{id}"},
  {"name": "Sugargoo", "logo": "/assets/agents/sugargoo.webp", "template": "https://www.sugargoo.com/#/home/productDetail?productLink={url}"},
  {"name": "GTBuy", "logo": "/assets/agents/gtbuy.webp", "template": "https://gtbuy.com/goods/details?id={id}&channel=WEIDIAN"},
  {"name": "BUYCN", "logo": "/assets/agents/buycn.webp", "template": "https://buycn.com/en/detail/weidian?url={url}"},
  {"name": "OrientDig", "logo": "/assets/agents/orientdig.webp", "template": "https://orientdig.com/product/?shop_type=weidian&id={id}"},
  {"name": "EastMallBuy", "logo": "/assets/agents/eastmallbuy.webp", "template": "https://www.eastmallbuy.com/web/#/item/index?tp=micro&tid={id}&searchlang=en"},
  {"name": "FansBuy", "logo": "/assets/agents/fansbuy.webp", "template": "https://fansbuy.com/item-micro-{id}.html?url={url}"},
  {"name": "Fishgoo", "logo": "/assets/agents/fishgoo.webp", "template": "https://fishgoo.com/#/product?productLink={url}"},
  {"name": "iTaoBuy", "logo": "/assets/agents/itaobuy.webp", "template": "https://www.itaobuy.com/product-detail?url={url}"},
  {"name": "ZentBuy", "logo": "/assets/agents/zentbuy.webp", "template": "https://zentbuy.com/product/2/{id}"},
  {"name": "WheeBuy", "logo": "/assets/agents/wheebuy.webp", "template": "https://wheebuy.com/product/weidian/{id}"},
  {"name": "MyCNBox", "logo": "/assets/agents/mycnbox.ico", "template": "https://mycnbox.com/buy?url={url}"},
  {"name": "HubBuyCN", "logo": "/assets/agents/hubbuycn.svg", "template": "https://www.hubbuycn.com/product/item?url={url}"},
];

export function purchaseLinks(weidianId: unknown) {
  const id = String(weidianId ?? '');
  if (!/^\d+$/.test(id)) return null;
  const source = encodeURIComponent(`https://weidian.com/item.html?itemID=${id}`);
  return {
    litbuy: `https://litbuy.com/product/weidian/${id}`,
    alternatives: agents.map(({ name, logo, template }) => ({
      name,
      logo,
      href: template.replaceAll('{id}', id).replaceAll('{url}', source),
    })),
  };
}
