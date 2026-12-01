import { prefix, type Language } from "./catalog-language";

type Entry = [question: string, answer: string];
type Topic = { title: string; items: Entry[]; source?: [label: string, href: string] };

const guide = "https://www.pikobuy.com/guide";
const shipping = "https://www.pikobuy.com/protocol/shipping";
const estimate = "https://www.pikobuy.com/shipping-cost";
const returns = "https://www.pikobuy.com/protocol/returns";

const en: Topic[] = [
  {title:"Finding products", items:[
    ["What does the Pikobuy Spreadsheet do?", "Use this independent catalog to discover and compare listings from FindSpreadsheet. Product pages show reference prices, seller images and available variants. The agent you choose handles ordering, payments and parcels."],
    ["Can I search using a Weidian link or item number?", "Yes. Paste the full Weidian URL or its numeric item ID into Browse products. If you only know the style or name, start with a short keyword and use the category row. Clear the category filter if an exact ID returns no match."],
    ["How do I look up a product from a photo?", "Open Image Search and choose or drop a clear photo. Crop out busy backgrounds and keep the entire product in view. Open a candidate and compare the listing images and source ID before you buy. Similar-looking results may come from different sellers."],
    ["Does a category card show every listing in that category?", "Each card opens an on-site filtered catalog. Move through the numbered pages to see the rest of the matching listings. Specific groups such as Bags, Jewelry, Watches, Shorts and Sweaters use listing names as well as available category data."],
    ["How do the other purchase platforms work?", "Each agent button builds a link for the same Weidian item ID. Compare availability, converted cost, domestic delivery and route terms on the agent you choose. Profiles, carts, wallet balances and after-sales requests belong to each agent’s own account."],
  ]},
  {title:"Placing and paying for an order", source:["Pikobuy shopping guide",guide], items:[
    ["How do I place my first order on Pikobuy?", "Open a product here and select Buy on Pikobuy. On Pikobuy, sign in, check the merchant listing, choose color, size and quantity, then review the total. Submit the order only after the agent page shows the exact version you intend to buy."],
    ["Which stores does Pikobuy support?", "Pikobuy’s guide names platforms including Taobao, Tmall, 1688, Weidian and Yupoo. The purchase page must still recognize the exact listing. If the agent cannot import the link, use its official support to ask what information it needs."],
    ["Why is the price on Pikobuy different from the spreadsheet?", "The catalog price is a reference that can change with the listing, variant and currency rate. The agent may also include domestic shipping or other order charges. Read the item and domestic delivery lines separately and use the total shown at checkout."],
    ["What does the currency selector change?", "It changes displayed reference prices on this site. Your payment currency, accepted methods and final exchange rate depend on the agent and payment provider shown at checkout. The language selection is independent."],
    ["Why are there two separate payments?", "The first payment covers the purchase order, with any domestic charges displayed by the agent. After the items reach the warehouse, you choose which ones to ship and pay the international parcel charge separately."],
    ["What should I do if the seller is out of stock?", "Check the item status and any message from the agent. Keep your order number and confirm whether the seller can supply the same variant or whether the order is being canceled. Review refund progress in the account where you paid."],
  ]},
  {title:"Warehouse photos and checks", source:["Pikobuy shopping guide",guide], items:[
    ["What is the difference between seller photos and warehouse QC?", "Seller photos describe the listing or a variant. Warehouse QC pictures show an item that was received and photographed. Photos from another order are reference material. Once your order arrives, compare the photos attached to your own warehouse record."],
    ["What should I check before approving an item for shipping?", "Confirm the color, quantity, visible size labels, requested accessories and obvious scratches or stains. For shoes, compare both sides and the outsole. For clothing, compare actual measurements with a garment that fits you. Ask for a specific missing view while the item is in the warehouse."],
    ["Where can I find the warehouse photos for my order?", "Once the warehouse check is complete, open the order in the account you used to buy the item. Use the photos attached to that order to inspect your own received item before shipping."],
    ["Can warehouse photos confirm authenticity, fit or electronics performance?", "Photographs are best for visible details. They cannot reliably establish authenticity, fit, hidden damage or whether electronics function. Ask the agent what checks it can perform and compare the photos with the exact listing before forwarding."],
  ]},
  {title:"Shipping and tracking", source:["Pikobuy shipping estimator",estimate], items:[
    ["How do I estimate shipping to the United States?", "Use the official estimator with the United States as the destination, the goods type, the packed weight and the parcel’s outer dimensions. Compare the available routes only after entering realistic measurements. Use the final parcel quote when you are ready to pay."],
    ["Why does the shipping quote change after the parcel is packed?", "An early estimate uses the measurements you provide. Repacking can change the measured weight, dimensions and routes available. Check which weight or size rule the chosen route applies and compare the confirmed parcel data with the estimate."],
    ["Can several purchases ship together?", "When eligible items have arrived, select them together in the agent’s warehouse and review the proposed parcel. Compare the combined cost and routes with separate parcels, especially if a shared parcel exceeds a size limit or mixes different goods types."],
    ["What should I compare when choosing a shipping route?", "Compare the final amount, measurement rules, destination coverage, estimated times and the terms that apply to the parcel. Check the goods type with the agent and read the carrier’s conditions shown for that route before paying."],
    ["When should tracking appear and what if it stops updating?", "Pikobuy’s guide gives a tracking-availability window of up to three days after dispatch. A label or tracking number can appear before the next carrier scan. Check the parcel record and the carrier, and provide both numbers to official support if you need help."],
    ["Does the site promise a shipping date, customs outcome or all-inclusive cost?", "The catalog cannot promise these outcomes. Check the agent’s published shipping terms, the selected carrier’s conditions and the final price breakdown. If a charge or condition is unclear, ask the agent before submitting the parcel."],
  ]},
  {title:"Returns, refunds and support", source:["Pikobuy returns and exchanges policy",returns], items:[
    ["How much time do I have to request a warehouse return?", "The published return policy describes a five-day warehouse window for qualifying items. Check the deadline displayed on your order as soon as the item arrives. Eligibility depends on the seller’s terms, item condition and product type."],
    ["Are socks and other intimate apparel returnable?", "Pikobuy lists intimate apparel such as socks among the items generally excluded from the standard return guarantee. Other exclusions and seller conditions also apply. Check the exact item before ordering and ask support promptly if the delivered goods differ from your order."],
    ["What can a return cost and when is a refund issued?", "Domestic return postage, original delivery or a service charge can apply depending on the return reason and policy. Request a breakdown before confirming. Watch the agent’s after-sales status and verify where the refund is posted in the account that paid."],
    ["What if I sent goods to the warehouse myself, or already shipped the parcel overseas?", "For self-forwarded goods, Pikobuy’s forwarding terms direct you to the original sender or seller for after-sales support. Once an international parcel has been submitted, contact the agent with the order and parcel numbers to learn what options are available at that stage."],
  ]},
];

const zh: Topic[] = [
  {title:"找商品与分类", items:[
    ["Pikobuy Spreadsheet 是做什么的？", "这是独立的选品目录，可浏览来自 FindSpreadsheet 的商品。详情页提供参考价、卖家照片和可用规格。下单、付款、仓库和包裹由你选择的代购平台处理。"],
    ["知道微店链接或商品编号，怎么搜？", "在「浏览商品」搜索框粘贴完整微店链接或输入数字商品编号。仅知道名称时，先输入简短关键词，再用分类筛选。精确编号没有结果时，可先切回「所有类别」再搜。"],
    ["只知道商品长什么样，可以搜图吗？", "打开「图片搜索」，上传或拖入商品照片。尽量裁掉杂乱背景并保留商品轮廓。打开相似结果后，核对卖家图片和商品编号，相似外观也可能来自不同卖家。"],
    ["点首页分类后，怎么查看该类别的全部商品？", "分类卡片会进入子站对应的筛选结果。可翻页看完该类别的匹配商品。包袋、首饰、手表、短裤和毛衣等细分类会结合商品名称和来源分类匹配。"],
    ["其他代购平台按钮会打开同一件商品吗？", "每个按钮都会用同一个微店商品编号生成对应的代购链接。在代购页核对是否能购买、换算价格、国内运费和运输线路。购物车、余额和售后分别由各平台账户管理。"],
  ]},
  {title:"下单与付款",source:["Pikobuy 官方购物指南",guide],items:[
    ["第一次在 Pikobuy 下单，具体怎么操作？", "打开子站商品详情，点击「在 Pikobuy 上购买」。在 Pikobuy 登录后，核对卖家商品、颜色、尺码和数量，再检查订单总额。确认是所需版本后再提交订单。"],
    ["Pikobuy 支持哪些来源？", "官网指南列出了淘宝、天猫、1688、微店和 Yupoo 等来源。能否下单以购买页识别出的具体链接为准。如果无法导入，向平台客服确认需要补充哪些商品资料。"],
    ["为什么子站显示的价格和购买页面不同？", "子站价格是参考价，会受商品更新、款式和汇率影响。代购页还可能计入国内运费或其他费用。分别查看商品款与国内配送费用，以付款页确认的金额为准。"],
    ["右上角币种按钮会改变实际扣款币种吗？", "币种按钮用于换算子站显示的参考价。实际扣款币种、可用支付方式和汇率以你选择的代购平台及支付渠道为准。语言和币种可以分别选择。"],
    ["为什么要分两次付款？", "第一次支付采购订单，包括付款页列出的商品款和国内费用。商品入仓后，选择要寄出的商品并提交包裹，再单独支付国际运输费用。"],
    ["卖家缺货或规格变更了怎么办？", "查看订单状态和代购平台发来的消息，保留订单号。先确认卖家能否提供同一规格，再选择接受变更或按平台流程取消。退款进度在实际付款的代购账户查看。"],
  ]},
  {title:"仓库验货与实拍",source:["Pikobuy 官方购物指南",guide],items:[
    ["卖家图片和仓库验货图有什么区别？", "卖家图展示商品或规格，仓库图展示实际入库并拍摄的物品。其他订单的验货图可以参考。自己的商品入库后，应核对自己仓库记录里的验货图。"],
    ["验货时具体看什么？", "核对颜色、数量、尺码标签、配件和明显的刮痕或污渍。鞋子可对照两侧和鞋底，衣服可将实测尺寸与合身衣物比较。缺少重要角度时，趁商品仍在仓库向平台提出具体的补拍需求。"],
    ["在哪里查看我自己订单的仓库验货图？", "代购平台完成入仓检查后，登录当时下单的账户并打开对应订单。发货前使用该订单的实拍图核对自己收到的商品。"],
    ["仓库图能证明真伪、合身或电子产品正常吗？", "照片适合核对看得见的细节，无法可靠确认真伪、上身效果、内部瑕疵或通电功能。先向平台确认能做的检查，再根据商品页和实际验货信息决定是否寄出。"],
  ]},
  {title:"国际运费与物流",source:["Pikobuy 官方运费估算",estimate],items:[
    ["寄往美国怎么估算运费？", "打开官网运费估算，目的地选美国，填入货物类型、打包重量和外箱尺寸。使用接近实际的数值比较线路。提交包裹时，以平台确认的包裹报价为准。"],
    ["为什么打包后运费会改变？", "早期估算基于自行输入的尺寸和重量。重新打包后，包裹重量、外箱尺寸以及可选线路都可能改变。核对包裹实测数据，并查看所选线路采用的计重规则。"],
    ["不同卖家的商品可以合成一个包裹吗？", "符合条件的商品入库后，可在仓库页面一起勾选并检查合包方案。比较合包和分寄的价格及线路，特别留意合包是否超过尺寸限制，或者混合了不同类型的货物。"],
    ["选运输线路时应该比较哪些内容？", "比较最终费用、计重方法、目的地覆盖、预估时效，以及适用于该包裹的渠道条款。付款前核对货物类型，并确认平台页面列出的线路限制和服务范围。"],
    ["什么时候有物流追踪？更新停了怎么办？", "官网指南写的是发出后三天内可查追踪信息。运单生成与承运商下一次扫描之间可能有间隔。先核对包裹记录和承运商追踪页，需要客服协助时提供包裹号与运单号。"],
    ["网站能保证送达日期、清关结果或费用全包吗？", "这些结果取决于代购平台、运输渠道和实际运输情况。提交前核对线路条款与费用明细。对费用或条件有疑问时，向代购平台确认后再付款。"],
  ]},
  {title:"售后、退款与客服",source:["Pikobuy 官方退换政策",returns],items:[
    ["入仓后多久可以申请退货？", "Pikobuy 公布的标准规则对符合条件的商品设有入仓后五天的申请窗口。商品一入库就查看订单显示的截止时间。能否退货还取决于卖家条款、商品状态和商品类型。"],
    ["袜子一类贴身用品可以按标准规则退吗？", "Pikobuy 将袜子等贴身用品列为通常不适用标准退货保障的类别。也可能有其他限制。下单前看具体商品规则，如果入仓商品和订单不一致，应尽快联系平台。"],
    ["退货可能产生哪些费用，退款去哪里查？", "根据申请原因与售后规则，可能需要承担退回国内运费、原发货费用或服务费。确认退货前，先要求平台列明费用。在实际付款的账户里跟踪售后状态并核对退款入账。"],
    ["自行寄到仓库，或包裹已经国际发出，还有哪些售后途径？", "官网转运条款说明，自行转寄到仓的商品应联系原卖家或发件人处理售后。已经进入国际运输流程的包裹，需提供订单号和包裹号，向实际承运的代购平台确认现阶段可用的服务。"],
  ]},
];

const faqAnchors = ["finding-products", "placing-and-paying-for-an-order", "warehouse-photos-and-checks", "shipping-and-tracking", "returns,-refunds-and-support"];

export default function ShoppingFaq({lang}: {lang: Language}) {
  const chinese = lang === "zh";
  const topics = chinese ? zh : en;
  return <div className="piko-faq-expanded" lang={chinese ? "zh" : "en"} dir="ltr">
    {lang !== "en" && !chinese && <h2>Complete FAQ · English</h2>}
    <div className="piko-faq-topics">
      {topics.map((topic, index) => <a href={"#" + faqAnchors[index]} key={topic.title}>{topic.title}</a>)}
    </div>
    {topics.map((topic, index) => <section key={topic.title} id={faqAnchors[index]}>
      <h2>{topic.title}</h2>
      {topic.items.map(([question, answer]) => <details key={question}>
        <summary>{question}</summary>
        <p>{answer}</p>
      </details>)}
      {topic.source && <p className="piko-faq-source"><a href={topic.source[1]}>{topic.source[0]}</a></p>}
    </section>)}
    <div className="piko-faq-topics">
      <a href={prefix(lang) + "/guides"}>{chinese ? "购买指南" : "Shopping guide"}</a>
      <a href={prefix(lang) + "/products"}>{chinese ? "浏览商品" : "Browse products"}</a>
      <a href={shipping}>{chinese ? "Pikobuy 官方转运条款" : "Pikobuy forwarding terms"}</a>
    </div>
  </div>;
}
