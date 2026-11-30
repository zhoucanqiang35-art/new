(() => {
  const { escape } = window.USFansShop;
  const officialGuide = 'https://usfans.com/beginner-guide';
  const sample = '/product-detail?source=%2Fshoes%2Fdream-batch-sneakers-6250.html';
  const pictures = [
    ['search.jpg', 1270, 286, 47, 46, '/spreadsheet'],
    ['detail.jpg', 571, 423, 18, 85, sample],
    ['order.webp', 585, 319, 26, 90, 'https://www.usfans.com/product/3/7857789312'],
    ['pay.jpg', 1920, 1026, 54, 50, officialGuide],
    ['qc.webp', 628, 234, 20, 84, officialGuide],
    ['shipping.webp', 1260, 240, 51, 82, officialGuide],
  ];
  const english = [
    ['Find a product', 'Enter a keyword or item ID in this site’s search box, or upload a reference photo in Image Search. Open the matching product.'],
    ['Open the purchase page', 'Review the gallery and reference price. Select Buy on USFans to open the corresponding listing.'],
    ['Choose the variant', 'On USFans, select the size, colour and quantity. Choose Buy now or add the item to your cart.'],
    ['Review and pay for the order', 'Confirm the order details, item price and Chinese domestic delivery fee. Submit the order and follow the payment steps on USFans.'],
    ['Check the warehouse photos', 'After the item reaches the USFans warehouse, open its inspection photos. Check the colour, label, quantity and condition against your order.'],
    ['Submit an international parcel', 'Select the checked items in Warehouse. Confirm the destination and shipping line, then review the estimated fee before submitting the parcel.'],
  ];
  const chinese = [
    ['在子站找商品', '在本站搜索框输入商品关键词或编号，也可以到图片搜索上传参考图。找到对应商品后打开详情。'],
    ['打开购买页', '查看商品轮播和参考价格，点击 Buy on USFans 跳转到对应的官网商品。'],
    ['选择商品规格', '在 USFans 选择尺码、颜色和数量，再点击 Buy now 或加入购物车。'],
    ['核对订单并付款', '核对商品信息、商品金额和中国境内运费，提交订单并在 USFans 完成付款。'],
    ['检查仓库验货图', '商品到达 USFans 仓库后打开验货照片，核对颜色、尺码标签、数量和外观。'],
    ['提交国际包裹', '在仓库选中已验货的商品，确认收货地与运输线路，核对预估运费后再提交包裹。'],
  ];

  window.USFansShop.buyingGuide = locale => {
    const zh = locale === 'zh-CN';
    const steps = zh ? chinese : english;
    const action = zh ? '打开此步骤' : 'Open this step';
    const source = zh ? 'USFans 官网购买指南' : 'Official USFans buying guide';
    return `<section class="section home-buying-guide" id="how-to-buy" lang="${zh ? 'zh-CN' : 'en'}" dir="ltr">
      <div class="section-head"><h2>${zh ? '如何购买' : 'How to buy'}</h2><a class="text-link" href="${officialGuide}" target="_blank" rel="noopener">${source}</a></div>
      <ol class="buying-guide-grid">${steps.map(([title, description], index) => {
        const [file, width, height, x, y, href] = pictures[index];
        return `<li><div class="guide-illustration">
          <a class="guide-shot" href="/guide/${file}" target="_blank" rel="noopener" aria-label="${escape(title)}">
            <img src="/guide/${file}" width="${width}" height="${height}" alt="${escape(title)}" loading="lazy">
            <span style="--x:${x}%;--y:${y}%" class="guide-marker" aria-hidden="true"></span>
          </a>
        </div><div class="guide-text"><h3>${index + 1}. ${escape(title)}</h3>
        <p>${escape(description)}</p><a href="${href}"${index > 1 ? ' target="_blank" rel="noopener"' : ''}>${action}</a></div></li>`;
      }).join('')}</ol></section>`;
  };
})();
