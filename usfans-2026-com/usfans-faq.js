(() => {
  const guide = 'https://usfans.com/beginner-guide';
  const support = 'https://usfans.com/help/category/all';
  const inspection = 'https://www.usfans.com/help/HCON_STATIC_014';
  const storage = 'https://usfans.com/help/HCON_STATIC_071';
  const billing = 'https://www.usfans.com/help/HCON_STATIC_053';
  const returns = 'https://www.usfans.com/help/HCON_STATIC_006';

  const en = [
    ['What does this USFans spreadsheet do?', 'This independent catalog lets you search by keyword, item ID or photo, compare available images and open the matching listing on USFans. USFans handles checkout, payment, warehouse management and parcel tracking for orders placed there.', guide],
    ['How do I place my first order on USFans?', 'Open a product here and choose Buy on USFans. On the purchase page, select the actual colour, size and quantity, then review the listing and any seller terms. You can also paste a supported seller link into the USFans search bar.', guide],
    ['Why can the same listing show different prices here and on USFans?', 'This catalog displays an indicative item price in your selected currency. The price may vary by size, colour or exchange rate. USFans shows the payable amount for your selection and the seller’s domestic delivery charge before you confirm.', guide],
    ['Where do I find my USFans warehouse QC photos?', 'In your USFans account, open Warehouse after your own item has been checked in. Photos on this spreadsheet are references for the listing. Compare the photos in your own order against the colour, size label and condition you expected.', inspection],
    ['Does warehouse inspection test electronics?', 'USFans describes its electronics check as an external inspection and an accessory check. It does not power on electronics to test whether they work. Ask support about the available inspection options if a test matters to you.', inspection],
    ['How long can USFans hold my items?', 'USFans currently lists 90 days for shopping-agent items and 60 days for forwarding items, starting when the order is marked Warehoused. Check the deadline on your order before waiting to combine purchases.', storage],
    ['Can I ship orders from multiple sellers together?', 'Once the items you want are in Warehouse, select them and submit them for delivery together. Enter your destination, review the offered routes and choose any packaging services before paying the international shipping deposit.', guide],
    ['How does USFans calculate international shipping?', 'The deposit uses the estimate for your parcel and selected route. After packing, the warehouse or carrier confirms the parcel’s measurements. A route that bills by dimensional weight can charge more for a large, lightweight box. Review any postage adjustment in your parcel details.', billing],
    ['What if my item cannot be sent on the route I want?', 'Available routes depend on the destination and what is inside the parcel. Check the route restrictions in your account and ask USFans support about any restricted item before committing to the order.', support],
    ['Can I return or exchange an item after reviewing QC?', 'Open the relevant order’s after-sales option as soon as you find the issue. Eligibility depends on the seller, the item’s condition and packaging, and the applicable time window. Review the seller’s terms and the fees displayed before submitting the request.', returns],
    ['Where do I track a parcel or report a delivery problem?', 'After dispatch, open Parcels in your USFans account and select the shipment to see its tracking status. If something is missing or damaged, keep the packaging and photos and use the after-sales option on that parcel.', guide],
  ];

  const zh = [
    ['这个 USFans 商品表格站可以做什么？', '你可以在本站按关键词、商品编号或图片找商品，查看参考价格和图片，再打开对应的 USFans 商品。实际下单、付款、仓库管理和物流查询在 USFans 账户内完成。', guide],
    ['第一次怎么在 USFans 下单？', '打开本站商品详情，点击 Buy on USFans。到购买页核对商品后，选择实际要买的颜色、尺码和数量，并查看卖家条款。你也可以把受支持的卖家商品链接粘贴到 USFans 搜索框。', guide],
    ['为什么本站和 USFans 显示的价格不同？', '本站按所选币种显示参考商品价。规格和汇率都可能影响金额。确认订单前，以 USFans 对应规格的付款金额及卖家的中国境内运费为准。', guide],
    ['在哪里看我自己订单的仓库验货图？', '商品入库后，在 USFans 账户内进入仓库查看对应订单的验货照片。本站展示的是商品参考图。发货前请以你自己订单的照片核对颜色、尺码标签和外观。', inspection],
    ['仓库会给电子产品通电测试吗？', 'USFans 说明电子产品的常规检查包括外观和配件，不包含通电功能测试。如果这一项对你重要，下单前可向客服确认是否有相应服务。', inspection],
    ['货品可以在 USFans 仓库存放多久？', 'USFans 目前列出的期限为代购商品 90 天、转运商品 60 天，均从订单显示已入库起算。准备合单前请查看订单自己的到期时间。', storage],
    ['不同卖家的订单可以合成一个包裹吗？', '所需商品全部入库后，在仓库选中商品并一并提交发货。填写目的地，核对可选线路和包装服务，再支付国际运费预付款。', guide],
    ['USFans 的国际运费怎么算？', '预付款由包裹预估数据和所选线路决定。包装后，仓库或承运商会确认重量与尺寸。使用体积重计费的线路可能对较大但较轻的包裹收取更高费用，差额可在包裹详情查看。', billing],
    ['想用的运输线路不收某件商品怎么办？', '线路是否可用取决于目的地和包裹里的物品。下单前在账户中查看线路限制，并向 USFans 客服确认受限品是否有可用线路。', support],
    ['看验货图发现问题，可以退换货吗？', '发现问题后尽快从对应订单进入售后。是否可退换取决于卖家、商品状况、包装和适用期限。提交前请核对卖家条款和页面显示的费用。', returns],
    ['在哪里查物流或反馈包裹问题？', '发出后到 USFans 账户的包裹页面选择对应包裹即可查看物流。到货如有缺件或破损，保留包装和照片，再从该包裹发起售后。', guide],
  ];

  window.usfansNewFaq = locale => ({
    lang: locale === 'zh-CN' ? 'zh-CN' : 'en',
    source: locale === 'zh-CN' ? 'USFans 官方说明' : 'USFans official guidance',
    items: locale === 'zh-CN' ? zh : en,
  });
})();
