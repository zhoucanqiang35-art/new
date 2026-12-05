export const displayedFaqs = [
  {
    question: 'What is this LitBuy spreadsheet?',
    paragraphs: ['It is an independent FindSpreadsheet catalogue with product records, pictures and buying links. Browse a category or search by name or Weidian item ID, then open the item to see its reference price and available photos. You register, pay and manage orders on LitBuy.'],
    zh: ['这个 LitBuy 商品表是什么？', '这是使用 FindSpreadsheet 商品数据的独立目录，提供商品记录、图片和购买链接。你可以按分类、名称或微店编号找到商品，再查看参考价和可用照片。注册、付款和管理订单都在 LitBuy 完成。'],
  },
  {
    question: 'How do I find something if I only have a photo?',
    paragraphs: ['Use Image Search on the homepage or its dedicated page. Upload a JPG, PNG or WebP up to 15 MB. The photo stays in your browser and results are ranked by visual similarity. Open a promising result and verify the item ID, style and size before buying.'],
    zh: ['手上只有图片，怎么找商品？', '在首页或独立图片搜索页上传不超过 15 MB 的 JPG、PNG 或 WebP。照片保留在你的浏览器内，结果按视觉相似度排列。下单前打开最接近的结果，核对商品编号、款式和尺码。'],
  },
  {
    question: 'How do LitBuy and other agent links open the right item?',
    paragraphs: ['For records with a Weidian ID, the LitBuy button and the other shopping agent buttons carry that same ID. Compare the ID with the source listing on the destination page. If FindSpreadsheet has no source ID, the product page cannot generate a reliable buying link.'],
    zh: ['怎样确认购买按钮打开的是同一件商品？', '对有微店编号的记录，LitBuy 和其他代购按钮都会携带同一个编号。打开目标平台后，请核对它显示的商品编号。如果主站未提供编号，该记录无法生成可靠的购买链接。'],
  },
  {
    question: 'Why can the LitBuy checkout price differ from the spreadsheet?',
    paragraphs: ['The spreadsheet uses an imported source price and shows a currency conversion. A specific colour, size, pack quantity or updated seller price can change the actual item cost. At checkout, confirm the selected variant, product charge and any domestic delivery charge. International shipping is a separate quote.'],
    zh: ['为什么 LitBuy 结算价和商品表价格可能不同？', '商品表以导入的来源价格换算显示。颜色、尺码、套装数量或卖家调价都可能改变实际商品费用。付款前请核对所选规格、商品费用和中国境内运费。国际运费另行报价。'],
  },
  {
    question: 'Are product photos the same as LitBuy warehouse QC?',
    paragraphs: ['A listing photo shows the seller’s product. A warehouse inspection photo documents the item received. The catalogue can show seller images when it has no warehouse photos. For a paid order, look in your LitBuy account for inspection photos and compare the visible label, colour and quantity with the order.'],
    zh: ['商品图片是 LitBuy 仓库验货图吗？', '卖家商品图展示商品外观，仓库验货图记录实际收到的货品。目录缺少仓库照片时会展示卖家商品图。已经付款的商品，请在 LitBuy 账户里查看可用验货图，核对可见标签、颜色和数量。'],
  },
  {
    question: 'Can I combine several arrivals in one parcel?',
    paragraphs: ['LitBuy offers warehouse consolidation. Review each stored item and its storage date, then select the items to ship together in your account. Compare one parcel with separate shipments if the items have different deadlines, route restrictions or packing requirements.'],
    zh: ['不同时间入库的商品可以一起发吗？', 'LitBuy 提供仓库合包服务。先在账户中核对每件商品的入库状态和存放日期，再选择一起寄出的商品。如果商品的寄送期限、线路限制或包装要求不同，也可以比较拆成多个包裹的费用。'],
  },
  {
    question: 'How long can items stay in the LitBuy warehouse?',
    paragraphs: ['LitBuy’s Help Center lists 90 days of free storage. Open your warehouse record for the item’s deadline and review current overdue fees and handling rules before waiting for more orders.'],
    zh: ['商品可以在 LitBuy 仓库存放多久？', 'LitBuy 帮助中心列出 90 天免费仓储。等其他订单到仓前，请在自己的仓库记录里确认该商品的截止日期，并查看当前超期费用及处理规则。'],
  },
  {
    question: 'How do I estimate LitBuy international shipping?',
    paragraphs: ['In the Freight Estimator, select your destination and enter a parcel weight and dimensions if requested. Compare the available routes and how they calculate chargeable weight. Once the parcel is packed, use the final weight, dimensions and quote in LitBuy to confirm the cost.'],
    zh: ['怎样估算 LitBuy 国际运费？', '在运费估算器中选择目的地，并按表单要求填写包裹重量和尺寸。对比可用线路和各自的计费重量规则。完成打包后，以 LitBuy 显示的最终重量、尺寸和报价确认费用。'],
  },
  {
    question: 'When can I track a LitBuy parcel?',
    paragraphs: ['Use the tracking number shown for the submitted parcel in your LitBuy account. Distinguish seller delivery to the warehouse from international carrier tracking. If the parcel is delayed, give support the parcel number, carrier, chosen route and the last scan you can see.'],
    zh: ['什么时候可以追踪 LitBuy 包裹？', '用 LitBuy 账户中已提交包裹对应的追踪号查询。卖家寄到仓库的物流与国际承运商的物流分开看。若包裹延误，联系支持时附上包裹号、承运商、所选线路和最后一次扫描记录。'],
  },
  {
    question: 'What should I check on a tax-free shipping line?',
    paragraphs: ['Read the route’s current terms for your destination, including how it handles clearance and taxes, and check restrictions on the parcel contents. Confirm the full amount shown at checkout before submitting the parcel.'],
    zh: ['选择免税线路时要核对什么？', '查看该线路针对目的地的最新条款，确认清关和税费如何处理，并核对包裹内容限制。提交包裹前再确认结算总金额。'],
  },
  {
    question: 'What should I do if the wrong item arrives or I need a refund?',
    paragraphs: ['Open the order’s after-sales request in LitBuy and include the item ID, selected variant, photos and a short description of the issue. Check current return deadlines, eligibility and refund terms for the item’s stage before submitting the parcel for international shipment.'],
    zh: ['商品发错了或需要退款，该怎么办？', '在 LitBuy 打开对应订单的售后申请，附上商品编号、所选规格、照片和简要问题描述。提交国际发货前，先查看当前订单阶段适用的退货时限、条件和退款条款。'],
  },
  {
    question: 'How do I tell whether an item is allowed on my route?',
    paragraphs: ['Check the exact product against LitBuy’s prohibited-items list and the rules of the destination and shipping line before buying. Flag batteries, liquids or other special contents when checking available routes. The presence of a product in the directory does not establish shipment eligibility.'],
    zh: ['怎样确认商品能走我选的线路？', '付款前按实际商品核对 LitBuy 禁运品清单、目的地规则和所选线路要求。查询时如实提供电池、液体等特殊内容。商品出现在目录里，并不能证明它适用于你的线路。'],
  },
];

export const chineseFaq = displayedFaqs.map(({ zh: [question, answer] }) => ({ question, answer }));
