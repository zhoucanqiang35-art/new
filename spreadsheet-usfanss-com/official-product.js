function linkPhoto(value) {
  if (!value || typeof value !== 'string') return '';
  try {
    const url = new URL(value, 'https://www.usfans.com');
    return url.protocol === 'https:' && !url.username && !url.password ? url.href : '';
  } catch { return ''; }
}

const amount = value => Number(value) > 0 ? Number(value) : null;

export function parseOfficialOptions(data) {
  const offers = (data?.skuList || []).map(sku => ({
    values: (sku.valueIds || []).map(value => String(value).split(':').at(-1)),
    img: linkPhoto(sku.imgUrl),
    available: sku.stock == null || Number(sku.stock) !== 0,
    usd: amount(sku.convertedDiscountPrice) || amount(sku.convertedPrice),
    cny: amount(sku.discountPrice) || amount(sku.price),
  }));
  const availability = new Map();
  for (const offer of offers) {
    for (const value of offer.values) {
      availability.set(value, (availability.get(value) || false) || offer.available);
    }
  }

  const options = (data?.properties || []).filter(group => group.valuesList?.length).map(group => {
    const name = group.propNameEn || group.propName;
    const isVisual = /style|colour|color|款式|颜色|顏色|型号|型號/i.test([name, group.propName].join(' '));
    return {
      name,
      localName: group.propName,
      values: group.valuesList.map(value => {
        const id = String(value.valueId);
        const skuPhoto = isVisual ? offers.find(offer => offer.img && offer.values.includes(id))?.img : '';
        return {
          id,
          name: value.valueNameEn || value.valueName,
          localName: value.valueName,
          image: linkPhoto(value.picUrl) || skuPhoto || '',
          unavailable: availability.get(id) === false,
        };
      }),
    };
  });
  return {
    options,
    skus: offers.filter(offer => offer.available).map(({values, usd, cny}) => ({values, usd, cny})),
  };
}

export function matchesListing(data, channel, itemId) {
  return String(data?.goodsId) === itemId && (data.channel == null || String(data.channel) === channel);
}

export function officialGallery(data) {
  const images = Array.isArray(data?.images) ? data.images : [];
  return [...new Set(images.map(linkPhoto).filter(Boolean))];
}
