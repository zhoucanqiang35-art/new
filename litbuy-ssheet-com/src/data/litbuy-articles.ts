import { litbuySources } from './litbuy-sources';
import { articleDepth } from './litbuy-article-depth';

type SourceKey = keyof typeof litbuySources;
type Copy = [english: string, chinese: string];
type Section = { heading: string; paragraphs: string[] };

function guide(
  number: number, slug: string, title: Copy, description: Copy, keyword: string,
  sections: [heading: Copy, ...paragraphs: Copy[]][], references: SourceKey[],
) {
  const edition = (locale: 0 | 1) => ({
    title: title[locale],
    description: description[locale],
    sections: [...sections, ...articleDepth[number]].map(([heading, ...paragraphs]): Section => ({
      heading: heading[locale],
      paragraphs: paragraphs.map((paragraph) => paragraph[locale]),
    })),
  });
  return { number, slug, keyword, ...edition(0), zh: edition(1), sources: references.map((key) => litbuySources[key]) };
}

export const litbuyArticles = [
  guide(1, 'how-litbuy-shopping-agent-orders-work',
    ['How to Order with the LitBuy Spreadsheet', '如何用 LitBuy 商品表下单'],
    ['Find an item by name, category or photo, then confirm its Weidian listing and options before ordering on LitBuy.', '按名称、分类或图片找到商品，在 LitBuy 核实微店商品和规格后再下单。'],
    'LitBuy spreadsheet',
    [
      [['Find the exact listing', '先找对商品'],
        ['Start in Product finds. Search by name or paste the digits from a Weidian item link. If you have a photo, use Image Search, then open a close result and compare its ID and photos. A similar result may be a different listing.', '先打开商品目录，输入名称或粘贴微店链接中的商品编号。只有图片时可先搜图，再打开接近的结果核对编号和图片。外观相似的商品可能来自不同链接。']],
      [['Confirm the order on LitBuy', '在 LitBuy 核对订单'],
        ['Open Buy with LitBuy from the detail page. Compare the listing, selected colour and size, quantity, item price and any domestic delivery fee in the live order. Save the exact source link and option so you can check the arrival later.', '从详情页选择「在 LitBuy 购买」，在订单页面核对链接、颜色、尺码、数量、商品金额和可能的境内运费。保存原链接和所选规格，方便入库后复核。']],
      [['Review the arrival before shipping', '发货前检查到仓商品'],
        ['After the seller ships to the warehouse, match the arrival to your saved order and review any available inspection photos. Decide what to include in the parcel, then review the actual international quote and shipping line before submitting it.', '卖家寄到仓库后，把到仓商品和保存的订单进行比对，并查看可用的验货图。决定合包内容后，核对国际运费报价和线路，再提交包裹。']],
    ], ['guide', 'help']),

  guide(2, 'how-to-read-litbuy-qc-photos',
    ['LitBuy QC Photos: What to Check Before Shipping', 'LitBuy 验货图：国际发货前检查什么'],
    ['Compare the exact warehouse item with your order using its label, colour, quantity and visible condition.', '用标签、颜色、数量和可见成色，把到仓实物和所下订单逐项对照。'],
    'LitBuy QC photos',
    [
      [['Find the right inspection record', '找到对应的验货记录'],
        ['The spreadsheet can show a seller gallery even where it has no warehouse photos. For a paid order, use the photos attached to that specific item in your LitBuy warehouse or order record.', '商品表在没有仓库照片时也会展示卖家图片。已下单的商品应在 LitBuy 仓库或订单记录里查看与该件商品绑定的照片。']],
      [['Check visible details', '检查照片中看得见的细节'],
        ['Start with the variant and quantity, then inspect the size label, packaging and visible marks. Check each relevant angle. If a dimension, accessory or defect is unclear, identify the exact photo and ask support about that specific point before shipping.', '先核对规格和数量，再看尺码标签、包装与明显瑕疵。逐个检查有关角度。如果尺寸、配件或瑕疵看不清，发货前把对应照片和具体问题交给客服核实。']],
      [['Decide whether to send the item', '决定是否把该商品放进包裹'],
        ['Keep the original order record and useful photos until delivery. Inspection photos document visible details. Fit, internal operation and long-term durability require other evidence.', '收货前保留原订单和相关照片。验货图记录可见细节。合身程度、内部功能和耐用性需要另外核实。']],
    ], ['home', 'help']),

  guide(3, 'litbuy-shipping-times-explained',
    ['LitBuy Shipping Time and Tracking by Order Stage', 'LitBuy 运送时间与物流追踪'],
    ['Track seller delivery, warehouse processing and international transit as separate stages.', '分别查看卖家寄仓、仓库处理和国际运输三个阶段。'],
    'LitBuy shipping time',
    [
      [['Start the right clock', '分清计时从哪一步开始'],
        ['Record the seller dispatch, warehouse arrival, parcel submission and carrier handoff separately. The seller’s Chinese domestic shipment and the warehouse queue usually occur before the route’s estimated transit period.', '分别记下卖家发货、到仓、提交包裹和交给承运商的时间。境内送仓和仓库处理通常发生在国际线路预计运输时段之前。']],
      [['Use the estimate shown for your route', '以所选线路当前预计时效为准'],
        ['Compare the delivery estimate on the line available for your destination and parcel contents. Save its name and quote date. Customs processing, carrier schedules and local delivery can shift arrival.', '对比适用于目的地和包裹内容的可用线路时效，保存线路名和报价日期。清关、承运商班次和末端配送都可能影响抵达时间。']],
      [['Read the international tracking number', '用国际包裹号查物流'],
        ['Open the international parcel record in LitBuy and use the carrier and tracking number shown there. If scans stop, send support the tracking number, route and the date and location of the last visible update.', '打开 LitBuy 的国际包裹记录，用页面提供的承运商和运单号查询。物流停更时，将运单号、线路、最后一次更新的时间和地点提供给客服。']],
    ], ['shipping', 'help']),

  guide(4, 'litbuy-customs-tax-free-shipping-channels',
    ['LitBuy Tax-Free Shipping: What to Compare at Checkout', 'LitBuy 免税线路：结算时怎么比较'],
    ['Compare the available shipping line, destination coverage, clearance terms and total parcel charge.', '比较可用线路、目的地范围、清关条款和包裹总费用。'],
    'LitBuy tax-free shipping',
    [
      [['Open the current terms for the specific line', '打开这条线路的当前条款'],
        ['A tax-free label belongs to a particular route. Read the checkout description for your destination and check who handles duties, taxes or clearance. The wording on a different line cannot establish the terms of this parcel.', '免税标识对应具体线路。请阅读该线路针对目的地的结算说明，确认由谁处理关税、税费或清关。其他线路的说明不能代替本包裹的条款。']],
      [['Check contents and total together', '同时核对包裹内容和总费用'],
        ['Confirm that the route supports the exact goods and parcel dimensions. Compare the final parcel charge with any additional options selected at checkout. If the route terms are unclear, ask LitBuy support before submitting the parcel.', '确认线路接受实际商品与包裹尺寸，再核对含所选附加服务的最终费用。如果线路条款不清楚，请先询问 LitBuy 客服。']],
    ], ['shipping', 'restrictions', 'help']),

  guide(5, 'litbuy-warehouse-consolidation-storage',
    ['LitBuy Warehouse Storage and Parcel Consolidation', 'LitBuy 仓储期限与合包流程'],
    ['Use warehouse status and storage deadlines to decide when to combine items for international shipping.', '结合入库状态和仓储期限，决定什么时候合包发国际快递。'],
    'LitBuy warehouse storage',
    [
      [['Check when each item entered storage', '查看每件商品的入库时间'],
        ['LitBuy’s Help Center lists 90 days of free storage. Use the deadline displayed for each item and check the current overdue rules if you are waiting for new arrivals. Different items can have different deadlines.', 'LitBuy 帮助中心列出 90 天免费仓储。等待其他商品到仓前，请在账户内查看每件商品的截止日期和当前超期规则。不同商品的期限可能不同。']],
      [['Build a parcel around compatible items', '把适合同行的商品合包'],
        ['Choose which arrived items to include after checking their inspection records. Compare consolidation with separate parcels when the contents need different packaging or routes. Final dimensions can change the price, so confirm the packed quote in LitBuy.', '查看相关验货记录后再选合包商品。商品需要不同包装或线路时，可比较合包和拆包方案。打包后的尺寸会影响运费，请核对 LitBuy 的最终报价。']],
    ], ['help', 'home', 'estimator']),

  guide(6, 'litbuy-refunds-original-payment-method',
    ['LitBuy Refunds and Returns: What to Submit', 'LitBuy 退款退货：应该提交哪些资料'],
    ['Identify the order stage and prepare the evidence needed for a LitBuy after-sales request.', '先确认订单阶段，再准备 LitBuy 售后申请需要的资料。'],
    'LitBuy refunds',
    [
      [['Identify the order stage first', '先确认订单阶段'],
        ['An item awaiting purchase, an arrival at the warehouse and an international parcel in transit call for different support requests. Check the applicable deadlines and terms in LitBuy before requesting cancellation or return.', '尚未采购、已经到仓和国际运输中的包裹，对应的售后申请不同。申请取消或退货前，请查看 LitBuy 当前适用的时限和条款。']],
      [['Send one clear request', '提交清楚可核对的申请'],
        ['Include the order or parcel number, exact item ID, variant, quantity and dated photos or tracking evidence. Ask which charges are eligible and how an approved refund is credited under the published terms. Keep correspondence with the order record.', '提供订单号或包裹号、准确的商品编号、规格、数量，以及有日期的照片或物流记录。按现行条款确认哪些费用可退、退款如何到账，并保留沟通记录。']],
    ], ['refunds', 'help']),

  guide(7, 'litbuy-prohibited-items-checklist',
    ['LitBuy Prohibited Items and Shipping Eligibility Checklist', 'LitBuy 禁运品与线路资格检查清单'],
    ['Check the exact contents and destination before assuming a catalogue listing can be shipped.', '发货前核对实际包裹内容和目的地要求。'],
    'LitBuy prohibited items',
    [
      [['Check the exact item', '按实际商品核对'],
        ['Review LitBuy’s prohibited-items statement before purchase. Describe the actual contents, including any battery, liquid or other feature that can affect routing. Check both the platform’s rules and the destination’s import requirements.', '购买前查看 LitBuy 禁运品声明。按实际内容说明电池、液体或其他可能影响运输的特征，并检查平台规则和目的地进口要求。']],
      [['Repeat the check when packing', '打包时再核对一次'],
        ['Confirm the chosen line after the items reach the warehouse. A parcel with a new item or a different destination can have a different set of routes. Ask the Help Center about any uncertain item before paying for international shipping.', '商品入库后再次确认所选线路。增加商品或更改目的地后，可用线路可能改变。国际运费付款前，向帮助中心核实不能确认的商品。']],
    ], ['restrictions', 'shipping', 'help']),

  guide(8, 'how-to-budget-a-litbuy-order',
    ['LitBuy Shipping Calculator and Full Order Budget', 'LitBuy 运费计算与整单预算'],
    ['Estimate product charges, domestic delivery and international postage using the right numbers at each stage.', '分阶段核对商品金额、中国境内运费和国际运费。'],
    'LitBuy shipping calculator',
    [
      [['Start with the live item total', '先核对商品费用'],
        ['Use the spreadsheet’s price to compare finds. In LitBuy, record the live unit price for the exact option, quantity and domestic delivery charge if shown. Keep product costs separate from international shipping while comparing choices.', '用商品表参考价比较商品。打开 LitBuy 后记录实际所选规格的单价、数量和页面显示的境内运费。比较方案时，把商品费用与国际运费分开记录。']],
      [['Estimate a parcel, then confirm its packed quote', '先估运费，打包后确认实际报价'],
        ['Enter the destination, expected weight and parcel dimensions in the Freight Estimator when requested. Compare the first weight unit and later increments for available routes. After packing, review the final quote, selected services and any applicable route charges before paying.', '在运费估算器按要求填写目的地、预计重量和包裹尺寸。比较可用线路的首重与续重规则。打包后再核对最终报价、所选服务和线路附加费用。']],
    ], ['estimator', 'shipping']),

  guide(9, 'how-to-check-a-litbuy-product-link',
    ['LitBuy Product Links: Find and Verify a Weidian Item ID', 'LitBuy 商品链接：查找并核对微店编号'],
    ['Use the product ID to verify the exact item even when different shopping agents format the links differently.', '不同代购平台链接不同，用微店编号确认它们对应的商品。'],
    'LitBuy product links',
    [
      [['Start from the numeric ID', '先找数字编号'],
        ['The Weidian item ID appears after itemID in a direct Weidian link. Search those digits in the product catalogue and verify the record. Picture search can help discover a candidate when all you have is an image.', '直接微店链接的 itemID 后面是商品编号。把这串数字输入商品目录，核对找到的记录。只有照片时可以先用搜图找候选结果。']],
      [['Compare the agent page with the original listing', '把代购页和原商品对照'],
        ['Open the LitBuy or other agent button and verify the same item ID and images on the destination. Compare the selected item option and visible stock before paying. A product record without a source ID cannot be linked reliably to an exact live item.', '打开 LitBuy 或其他代购按钮后，在目标平台核对编号和图片。支付前确认所选规格和可见库存。缺少来源编号时，就无法可靠地对应到准确的在售商品。']],
    ], ['guide', 'help']),

  guide(10, 'litbuy-first-order-faq-checklist',
    ['LitBuy First-Order Checklist: From Find to Parcel', 'LitBuy 首单清单：从找商品到收包裹'],
    ['Keep a short record of your source listing, warehouse photos, shipping quote and tracking number.', '把来源链接、仓库照片、运费报价和追踪号保存到同一份记录中。'],
    'LitBuy first order checklist',
    [
      [['Before ordering', '下单前'],
        ['Save the original item link, ID, selected style and size, quantity and live LitBuy price. Decide whether the exact item and destination fit a supported shipping route before submitting a purchase.', '保存原商品链接、编号、款式、尺码、数量和 LitBuy 当前商品价。提交采购前，先确认实际商品和目的地适用于可用线路。']],
      [['After the warehouse arrival', '商品到仓后'],
        ['Open the order record and check any inspection photos against your saved options. Check the storage deadline and decide whether to combine arrivals. Record anything you need to ask support about before packing.', '在订单里按已保存的规格核对可用验货图，确认仓储截止日期，并决定是否合包。有疑问时记下来，在打包前找客服核实。']],
      [['Before and after international shipment', '国际发货前后'],
        ['Confirm the packed dimensions, charge and route. Once the parcel has a tracking number, save it with the carrier and shipment date, separate from domestic seller tracking. Keep the record until delivery and any follow-up are complete.', '确认打包尺寸、费用和线路。包裹生成追踪号后，将它与承运商、发货日期一并保存，并和卖家的境内运单分开。收货及后续处理完成前保留这些记录。']],
    ], ['guide', 'help', 'estimator']),
];

export type LitbuyArticle = (typeof litbuyArticles)[number];
export const chineseArticles = Object.fromEntries(litbuyArticles.map(({ slug, zh }) => [slug, zh]));
