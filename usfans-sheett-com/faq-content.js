(() => {
  const references = {
    catalog: ['/product-catalog', 'Browse the catalog', '浏览商品目录'],
    images: ['/image-search', 'Open Image Search', '打开图片搜索'],
    guide: ['/#buying-guide', 'View the illustrated buying guide', '查看图文购物指南'],
    official: ['https://usfans.com/beginner-guide', 'USFans beginner’s guide', 'USFans 官网新手指南'],
    support: ['https://usfans.com/help/category/all', 'USFans Help Center', 'USFans 官网帮助中心'],
    qc: ['https://www.usfans.com/help/HCON_STATIC_014', 'USFans inspection policy', 'USFans 官网验货说明'],
    processing: ['https://www.usfans.com/help/HCON_STATIC_022', 'USFans processing times', 'USFans 官网处理时效'],
    returns: ['https://www.usfans.com/help/HCON_STATIC_006', 'USFans return and exchange policy', 'USFans 官网退换货规则'],
    shipping: ['https://usfans.com/estimation', 'USFans shipping estimator', 'USFans 官网运费估算'],
    terms: ['https://www.usfans.com/page/serviceAgreement', 'USFans service agreement', 'USFans 官网服务协议'],
  };

  const groups = [
    ['catalog', 'Finding products', '查找商品', [
      ['What does this site do?', '这个网站能做什么？',
        ['USFans Sheett is an independent catalog for finding and comparing products. Use keyword or image search to open an item, then review the listing, available options and reference price before continuing to the purchasing agent.', 'USFans handles registration, checkout, orders, warehouse services and parcel support on its own site. Keep your order and tracking numbers there.'],
        ['USFans Sheett 是独立的商品目录。你可以用关键词或图片找商品，打开详情后比较图片、可选规格和参考价格，再前往代购平台。','注册、付款、订单、仓库和包裹售后在 USFans 官网处理。请在官网保存订单号和物流单号。'], 'guide'],
      ['How do I search by name, item number or category?', '怎么按名称、商品编号或类别搜索？',
        ['Use the search box on the home page or in the product catalog. Try a short product description, such as “zip hoodie,” or enter the exact product ID from a listing. The category row narrows the result and shows the number of matches.', 'If the results are empty, switch to all products, remove extra words or check the item ID for missing digits. Searching by ID is useful when a title has several translations.'],
        ['在首页或商品目录输入简短关键词，例如“连帽拉链卫衣”的英文 zip hoodie，或者输入准确的商品编号。目录的分类栏可缩小结果范围，并显示匹配数量。','找不到时，先切回全部商品，减少关键词或检查编号是否漏了一位。商品名称有不同译法时，优先用编号搜索。'], 'catalog'],
      ['How does image search work?', '图片搜索怎么用？',
        ['Open Image Search and click or drag an image into the upload box. It accepts JPEG, PNG, WebP and AVIF up to 10 MB. A clear photo centered on one item gives the search a better reference than a collage or a screenshot filled with text.', 'The matching runs in your browser against indexed catalog photos. Results rank visual similarity, so open the detail page and verify the model, seller and size before buying.'],
        ['打开「以图搜索」，点击上传框或拖入照片。支持 JPEG、PNG、WebP 和 AVIF，最大 10 MB。尽量使用主体清楚、只包含一件商品的图片。','匹配在你的浏览器里完成，范围是已编入索引的目录图片。结果按外观相似度排序，购买前仍要打开详情核对型号、卖家和尺码。'], 'images'],
      ['What do language and currency settings change?', '切换语言和币种分别会改变什么？',
        ['The language menu changes the site interface. Product names and option labels can retain the seller’s wording. The currency menu separately converts the reference amount shown on this site.', 'Changing the displayed currency does not set the billing currency on USFans. Check its order summary for the transaction currency and amount before paying.'],
        ['语言菜单用于切换本站界面。商品名称和款式标签可能保留卖家的原文。币种菜单独立切换，只换算本站显示的参考金额。','本站选定的币种不会代替 USFans 的结算设置。付款前，请在官网订单确认页核对结算币种和实际应付金额。'], null],
    ]],
    ['order', 'Options and ordering', '款式、尺码与下单', [
      ['How do I confirm the style and size?', '怎样确认要买的款式和尺码？',
        ['Select a style thumbnail on the detail page to see its image. Read the option label and compare it with the label on the USFans purchase page, especially when the gallery shows several similar colors.', 'Check the seller’s measurements against an item that already fits you. For clothing, compare the relevant width and length. For shoes, compare the seller’s size chart and insole measurement when available. Confirm style, size and quantity again on USFans.'],
        ['点击详情页的款式缩略图查看对应图片，同时记下款式标签。遇到颜色很接近的款式，要和 USFans 购买页的具体选项逐项核对。','用一件合身的衣服或鞋作参照，对比卖家尺寸表，例如衣宽、衣长或鞋垫长度。付款前在 USFans 再确认款式、尺码和数量。'], 'guide'],
      ['What if an option is missing or unavailable?', '款式没显示、变灰或无法选择怎么办？',
        ['Available options depend on the data supplied for the matching USFans listing and its current stock. If an option is disabled, unavailable or absent, reopen the USFans listing and check the exact style and size there.', 'Record the product ID and option label when asking support. Similar images may represent different seller codes and prices.'],
        ['可用规格取决于对应 USFans 商品提供的数据和当前库存。如果款式变灰、缺失或无法选择，打开 USFans 对应购买页核对具体款式与尺码。','咨询时提供商品编号和规格标签。相似图片可能对应不同的卖家款式编码，价格也可能不同。'], 'official'],
      ['What happens after I click Buy on USFans?', '点击「前往 USFans 购买」之后要做什么？',
        ['The button opens the matching listing on USFans when a purchase link is available. On USFans, choose the style, size and quantity, then add it to your cart or proceed to the order review screen.', 'Before paying, verify the seller, item number, option labels, domestic delivery fee and any requested services. If the page has changed or the item is unavailable, consult the live listing or USFans support.'],
        ['有对应购买链接时，按钮会打开 USFans 的商品页。在该页面选择款式、尺码、数量，再加入购物车或进入订单确认。','付款前核对卖家、商品编号、规格、境内运费和附加服务。如页面已改动或商品不可买，以官网购买页和客服答复为准。'], 'official'],
      ['What are the other platforms and copy buttons for?', '「其他代购平台」和「复制商品链接」怎么用？',
        ['The platforms menu opens available agent listings for the same seller item when a matching link exists. Check the item ID, selected option, listed price, service terms and fees on the destination page.', 'Copy product link shares this site’s detail page so another person can review the same item. They can then choose their preferred purchasing route.'],
        ['存在对应链接时，「其他代购平台」会打开同一卖家商品在其他代购平台的页面。跳转后请核对商品编号、规格、价格、服务条款和费用。','「复制商品链接」分享的是本站详情页，收件人可以打开同一商品，再选择自己要用的购买入口。'], null],
    ]],
    ['prices', 'Prices and payments', '价格与付款', [
      ['Does the displayed price include shipping?', '详情页上的价格包含运费吗？',
        ['Treat the catalog price as an item reference. A different style or size can cost a different amount, and the site may show an approximate price when it uses a converted reference.', 'Check separate charges in USFans for delivery from the seller to the warehouse, any selected services, and international shipping. International fees are calculated using the packed parcel and chosen route.'],
        ['商品详情页显示的是商品参考价。部分款式或尺码可能另有价格，换算后的金额也可能显示为估算值。','请在 USFans 核对卖家发到仓库的境内运费、所选附加服务，以及后续的国际运费。国际运费取决于打包后的包裹和所选线路。'], 'official'],
      ['Why did the amount change at checkout?', '为什么到结算页面价格变了？',
        ['Checkout reflects the selected SKU and quantity, live seller pricing, applicable currency, and any fees or discounts shown in the order review. A catalog card may show a starting price or use a different conversion rate.', 'If you see a difference, compare the SKU label, quantity, item subtotal, domestic freight and the currency code line by line before proceeding.'],
        ['官网结算金额会按当前选中的 SKU、数量、卖家售价、结算币种，以及订单页显示的费项或优惠计算。目录卡片可能显示起步价或使用不同的汇率。','金额有差异时，请逐项对照规格标签、数量、商品小计、境内运费和币种，再决定是否付款。'], 'official'],
      ['When do I pay for the item and the international parcel?', '商品款和国际运费分别什么时候支付？',
        ['In the normal purchasing flow, review and pay for the products and applicable domestic delivery first. USFans then handles purchasing and warehouse receipt according to the order status.', 'When stored items are ready, create a parcel, choose a shipping line and review the international shipping total before submitting payment. Use the current options and charges displayed in your account.'],
        ['通常先确认并支付商品款和适用的境内运费，随后 USFans 按订单状态安排代购和入仓。','商品入仓后，再勾选要发的商品、创建包裹、选择国际线路，并核对国际运费后付款。可用方式和金额以账户页面为准。'], 'official'],
      ['My payment is pending or appears twice. What should I check?', '付款待确认或看起来重复扣款，怎么办？',
        ['Check the order status and payment record in your USFans account before trying a second time. A pending authorization in your payment app can look different from the status shown by USFans.', 'Contact USFans support with the order number, payment reference, timestamp and amount if the records disagree. Share only the details needed to identify the transaction.'],
        ['在再次付款前，先打开 USFans 的订单状态和付款记录核对。支付工具显示的待处理授权，可能和 USFans 订单显示的状态不同。','两边记录不一致时，通过 USFans 官方客服提供订单号、付款参考编号、时间和金额。只提交用于核对这笔交易的信息。'], 'support'],
    ]],
    ['warehouse', 'Warehouse and quality checks', '仓库与验货', [
      ['Where can I see warehouse arrival and inspection status?', '在哪里看入仓和验货状态？',
        ['Open the relevant order in USFans. Seller dispatch, warehouse arrival, inspection and storage are separate stages, so an item can reach the warehouse before its inspection photos are ready.', 'Once stored, open the item in your USFans warehouse inventory. If the timeline stalls, send the order number and the latest status to USFans support.'],
        ['打开 USFans 中对应的订单。卖家发货、仓库签收、验货和入库是不同环节，因此仓库已经签收时，验货图仍可能在处理中。','商品完成入库后，在 USFans 的仓库库存中打开对应商品。状态长时间无变化时，向官网客服提供订单号和最后一次更新状态。'], 'processing'],
      ['What is the difference between gallery images and QC photos?', '轮播图、细节图和 QC 验货图有什么区别？',
        ['Gallery and detail images generally come from the product listing, so they explain how the seller presents the item and its options. The QC section shows warehouse or reference inspection photos when the catalog source has them.', 'For an item you already ordered, check the QC photos attached to your own USFans warehouse item. Reference photos can differ in color, size, batch and condition.'],
        ['轮播图和细节图通常来自商品资料，用于了解卖家展示的商品和款式。QC 区显示目录来源提供的仓库验货图或参考验货图。','如果你已经下单，要查看自己 USFans 仓库商品对应的验货图。参考图可能属于不同的颜色、尺码或批次，实物状态也可能不同。'], 'qc'],
      ['What should I check before approving shipment?', '确认发货前应该怎么看验货图？',
        ['Compare the color, size label, quantity, measurements if provided, and visible condition with your order. Also check important accessories and packaging if those matter for your item.', 'If an angle is missing or a photo looks unclear, ask USFans which additional inspection photos or measurements are available before submitting the parcel. Standard checks have limits and may not include functional testing.'],
        ['对照订单检查颜色、尺码标签、数量、可见瑕疵，以及已有的实测尺寸。有重要配件或包装要求时，也要单独确认。','照片角度不足或不清楚时，提交国际包裹前向 USFans 确认可否补拍或测量。标准验货有范围限制，例如电子产品不一定包含通电测试。'], 'qc'],
      ['Why is the QC section empty or showing an error?', '为什么验货图为空或显示暂时无法加载？',
        ['The catalog may not yet have reference photos for the exact item, or the image source may be temporarily unavailable. Try opening the detail page again or checking another image for the same listing.', 'If your purchase is already stored, open that exact item in your USFans warehouse account and check its inspection record there.'],
        ['目录可能还没收到这件商品的参考验货图，或者图片来源暂时不可用。可以重新打开详情页，也可以先查看对应商品已有的细节图。','如果你购买的商品已经入仓，请去 USFans 仓库里打开该笔订单对应的商品，查看它自己的验货记录。'], 'official'],
    ]],
    ['returns', 'Returns and support', '退换货与售后', [
      ['Can I cancel after paying?', '付款后还能取消订单吗？',
        ['Open the order in USFans and check its current stage. The available actions can differ before purchasing, after the seller has shipped and after the item is stored.', 'Use the order’s cancellation or after-sales entry when it is available. If you cannot see it, contact USFans support with the order number and why you want to cancel.'],
        ['在 USFans 打开订单，先看是尚未代购、卖家已发货，还是已经入库。不同阶段能操作的选项可能不同。','有取消或售后入口时，从对应订单发起。如果页面没有入口，请带上订单号和取消原因联系官网客服。'], 'support'],
      ['How do warehouse returns and exchanges work?', '仓库商品怎么申请退换货？',
        ['If you spot a wrong item, unsuitable size or visible damage, open after-sales for the exact order before submitting it for international shipping. Attach clear images and describe what you expected versus what arrived.', 'Check the request deadline, seller eligibility, any handling charges and who pays the local return freight. These can vary by item, order stage and reason.'],
        ['发现错发、尺码不合适或有明显瑕疵时，在提交国际发货前，打开该订单的售后入口。提供清晰图片，并说明下单规格和收到的实物有何差异。','在申请页核对截止时间、卖家是否支持退换、可能的处理费及境内退回运费由谁承担。这些条件会随商品、订单阶段和退换原因变化。'], 'returns'],
      ['What if an item has been stored for a while?', '商品入仓后放了一段时间怎么办？',
        ['Check the storage information shown for the warehouse item and confirm whether it is still eligible to ship or return. If you are waiting to combine several orders, compare their individual deadlines before delaying the parcel.', 'Ask USFans support about any extension option or related fees for the exact item.'],
        ['打开仓库里对应商品的存储信息，确认目前还能否发货或申请退换。等多单一起寄时，先核对每件商品自己的期限。','如需延长存放时间，向 USFans 客服确认这件商品是否支持延期以及对应费用。'], 'support'],
      ['What evidence helps when I report a problem?', '联系售后时准备哪些资料最有效？',
        ['Save the USFans order number or parcel number, seller product ID, selected options, issue description and relevant photos. For a delivery dispute, keep the outer package, label and tracking updates while support reviews it.', 'Use the official support channel tied to your order. Include dates and a clear description of the help you need.'],
        ['保存 USFans 订单号或包裹号、卖家商品编号、所选规格、问题说明和相关照片。如涉及签收争议，在客服核查期间保留外包装、面单和物流记录。','从官网订单对应的渠道联系售后，并写明发生时间和希望如何处理。'], 'support'],
    ]],
    ['shipping', 'International shipping', '国际集运与物流', [
      ['How do I combine items and submit a parcel?', '如何合并商品并提交集运包裹？',
        ['In the USFans warehouse, select the stored items you want to send together and confirm the recipient details. Compare packing choices, available lines, restrictions and service fees for that parcel.', 'Before submitting, cross-check the selected items against their QC records, confirm the address and review the total for the chosen line.'],
        ['在 USFans 仓库勾选要一起寄出的已入库商品，确认收件信息，再比较打包选项、可用线路、限制和费用。','提交前将勾选的商品逐件和验货记录对照，确认地址，并查看所选线路的应付总额。'], 'official'],
      ['What is actual weight versus volumetric weight?', '实重和体积重有什么区别？',
        ['Actual weight is the packed parcel’s measured weight. Volumetric weight estimates the space it occupies based on its packed dimensions. A large but light package can have a higher chargeable weight on some routes.', 'Use the official estimator with the estimated box dimensions, weight and destination. Compare the result with the live parcel quote once the final package is measured.'],
        ['实重是包裹打包后的实际重量，体积重是根据打包后长、宽、高折算出来的计费参考。体积大但较轻的包裹，在部分线路上可能按较高的计费重量计算。','使用官网估算器时，填入预计外箱尺寸、重量和目的地。仓库完成最终打包测量后，再对照包裹页面的实际报价。'], 'shipping'],
      ['How do I check whether a product can ship to me?', '怎么确认某件商品能否寄到我的国家或地区？',
        ['Confirm the destination and check the current restrictions for the intended route before buying or submitting a parcel. Items with batteries, liquids, powders or other special characteristics can require a different route or be excluded.', 'If you are unsure how a product is classified, provide its exact listing and material or component information to USFans support. Check the rules displayed for your destination.'],
        ['购买或提交包裹前先确认你的目的地，再查看计划使用线路的实时限制。含电池、液体、粉末或其他特殊成分的商品，可能需要选择不同线路，也可能无法寄送。','不确定商品分类时，把确切商品链接以及材质或成分信息发给 USFans 客服，核对目的地对应的规则。'], 'terms'],
      ['Where do I track a parcel or report a delay?', '在哪里查物流？包裹延迟怎么办？',
        ['Find the parcel in your USFans account after dispatch and copy the tracking number. Check the updates for the selected line or carrier and keep the most recent scan date and location.', 'If the parcel is past the displayed delivery estimate or the carrier shows an exception, contact USFans support with the parcel ID, tracking number and last update.'],
        ['包裹发出后在 USFans 账户里找到对应包裹，复制物流单号，并查看该线路或承运商的跟踪记录。记下最近一次扫描日期和地点。','如果超过页面显示的预计时效，或承运商显示异常，请向 USFans 客服提供包裹编号、物流单号和最后一次更新。'], 'support'],
    ]],
  ];

  const escape = text => String(text).replace(/[&<>"']/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[ch]);
  const languageIndex = lang => lang === 'ZH-CN' ? 2 : 1;
  const pageLink = lang => '/faq?' + new URLSearchParams({lang});

  function answer(row, zh, full) {
    const [english, chinese, enParagraphs, zhParagraphs, reference] = row;
    const paragraphs = zh ? zhParagraphs : enParagraphs;
    const link = references[reference];
    return `<details><summary>${escape(zh ? chinese : english)}</summary>
      ${(full ? paragraphs : paragraphs.slice(0,1)).map(text => `<p>${escape(text)}</p>`).join('')}
      ${full && link ? `<p class="faq-source"><a href="${escape(link[0])}"${link[0].startsWith('http') ? ' target="_blank" rel="noopener"' : ''}>${escape(link[zh ? 2 : 1])}</a></p>` : ''}
    </details>`;
  }

  globalThis.usfansFaq = {
    supports: lang => lang === 'EN' || lang === 'ZH-CN',
    main(lang) {
      const zh = lang === 'ZH-CN';
      const index = languageIndex(lang);
      return `<main class="page faq-page">
        <h1>${zh ? 'USFans 常见问题' : 'USFans FAQ'}</h1>
        <p class="intro">${zh ? '从搜索、选款、下单到仓库验货、退换货和国际集运，按主题查看实际操作和官网入口。' : 'Find answers on searching, selecting options, placing orders, warehouse checks, returns, and international shipping.'}</p>
        <nav class="faq-topics" aria-label="${zh ? '问题分类' : 'FAQ topics'}">${groups.map(group => `<a href="#faq-${group[0]}">${escape(group[index])}</a>`).join('')}</nav>
        <div class="faq-groups">${groups.map(group => `<section class="faq" id="faq-${group[0]}">
          <h2>${escape(group[index])}</h2>${group[3].map(row => answer(row, zh, true)).join('')}
        </section>`).join('')}</div>
      </main>`;
    },
    home(lang) {
      const zh = lang === 'ZH-CN';
      return `<section class="section home-faq"><div class="rowhead"><h2>${zh ? '常见问题' : 'FAQ'}</h2></div>
        <div class="home-faq-list">${groups.map(group => answer(group[3][0], zh, false)).join('')}</div>
        <a class="home-faq-link" href="${pageLink(lang)}">${zh ? '查看全部 24 个问题' : 'View all 24 questions'}</a>
      </section>`;
    },
  };
})();
