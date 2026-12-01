import Link from "next/link";
import { AlertTriangle, ArrowRight, BookOpen, Box, Boxes, Calculator, Camera, Clock3, CreditCard, Hourglass, Landmark, Link2, ListChecks, MapPinned, Package, PackageCheck, PackageSearch, RotateCcw, ShieldCheck, Truck } from "lucide-react";
import { SiteFooter, SiteHeader } from "./site-chrome";
import SeoParitySections from "./seo-parity-sections";

import { labels, prefix, type Language } from "./catalog-language";

const articles = [
  { icon: BookOpen, tag: "SPREADSHEET RESEARCH", title: "PikoBuy Spreadsheet 2026: Build a Useful Finds List", description: "Turn PikoBuy finds and links into a current, evidence-led list with clear source, variant, QC and parcel checks.", href: "/pikobuy-spreadsheet-2026", time: "9 min read" },
  { icon: Link2, tag: "SOURCE LINKS", title: "PikoBuy Weidian, Taobao and 1688 Links: Check the Source", description: "Compare a live source listing, selected option and PikoBuy order result before treating a spreadsheet row as ready.", href: "/pikobuy-weidian-taobao-1688", time: "9 min read" },
  { icon: Truck, tag: "UK SHIPPING", title: "PikoBuy to the UK: Plan Shipping With Real Parcel Data", description: "Use destination, measured weight, dimensions, packaging and current route terms instead of copied shipping promises.", href: "/pikobuy-uk-shipping-guide", time: "9 min read" },
  { icon: AlertTriangle, tag: "PROHIBITED ITEMS", title: "PikoBuy Prohibited Items Guide 2026: Check Before Ordering", description: "Verify the exact product, destination, truthful product type and current route before paying, then protect return options if eligibility remains unclear.", href: "/pikobuy-prohibited-items", time: "10 min read" },
  { icon: ShieldCheck, tag: "SHIPPING INSURANCE", title: "PikoBuy Shipping Insurance Guide 2026: Check Coverage Before You Pay", description: "Read the live route terms, separate logistics risks, record any coverage wording and preserve evidence for damage or loss without assuming compensation.", href: "/pikobuy-shipping-insurance", time: "10 min read" },
  { icon: Boxes, tag: "PARCEL CONSOLIDATION", title: "PikoBuy Parcel Consolidation Guide 2026: Combine Orders Carefully", description: "Verify warehouse items, resolve returns, test product and route compatibility, compare combined and split scenarios, then audit the final parcel.", href: "/pikobuy-parcel-consolidation", time: "10 min read" },
  { icon: Hourglass, tag: "SHIPPING TIMES", title: "PikoBuy Shipping Times 2026: Build a Realistic Timeline", description: "Separate seller movement, warehouse decisions, parcel dispatch and tracking so route estimates are not mistaken for delivery promises.", href: "/pikobuy-shipping-times", time: "10 min read" },
  { icon: PackageCheck, tag: "PARCEL SUBMISSION", title: "PikoBuy Parcel Submission Guide 2026: Check Before You Ship", description: "Verify warehouse items, protect return options, choose packaging and a live route, then separate submission from dispatch and tracking.", href: "/pikobuy-parcel-submission", time: "10 min read" },
  { icon: Clock3, tag: "ORDER STATUS", title: "PikoBuy Order Status Guide 2026: Follow Every Stage", description: "Separate product orders, warehouse items, submitted parcels and shipped tracking so every update leads to the right next action.", href: "/pikobuy-order-status", time: "10 min read" },
  { icon: PackageSearch, tag: "WAREHOUSE PROCESS", title: "PikoBuy Warehouse Guide 2026: Inspect, Decide, Then Ship", description: "Follow the warehouse evidence, return, packaging and parcel decisions without inventing storage limits or service promises.", href: "/pikobuy-warehouse", time: "10 min read" },
  { icon: Box, tag: "PARCEL PACKAGING", title: "PikoBuy Packaging Guide 2026: Minimal vs Reinforced Requests", description: "Choose packaging after warehouse checks, preserve return eligibility and recheck packed weight and dimensions before shipping.", href: "/pikobuy-packaging", time: "10 min read" },
  { icon: Landmark, tag: "CUSTOMS PREPARATION", title: "PikoBuy Customs Guide 2026: Prepare an Honest Parcel Record", description: "Prepare accurate contents and value evidence, understand carrier and customs roles, and avoid unsupported tax or clearance promises.", href: "/pikobuy-customs", time: "10 min read" },
  { icon: MapPinned, tag: "PARCEL TRACKING", title: "PikoBuy Tracking Guide 2026: Read Parcel Updates Without Guessing", description: "Know when tracking information should appear, how to separate parcel stages and when a missing update belongs with official support.", href: "/pikobuy-tracking", time: "10 min read" },
  { icon: Package, tag: "FORWARDING", title: "PikoBuy Forwarding Guide 2026: Send Your Own Orders to the Warehouse", description: "Follow the official address, form, warehouse receipt and parcel steps while keeping seller after-sales responsibility clear.", href: "/pikobuy-forwarding-guide", time: "10 min read" },
  { icon: CreditCard, tag: "PAYMENTS", title: "PikoBuy Payment Methods 2026: Two Payments Explained", description: "Understand the first product payment, later international shipping payment, displayed card logos, refunds and account-balance boundaries.", href: "/pikobuy-payment-methods", time: "10 min read" },
  { icon: Calculator, tag: "SHIPPING ESTIMATOR", title: "PikoBuy Shipping Calculator Guide 2026: Estimate a Parcel", description: "Use destination, product type, weight and dimensions correctly, then replace early guesses with current warehouse and parcel data.", href: "/pikobuy-shipping-calculator", time: "10 min read" },
  { icon: Link2, tag: "PRODUCT LINKS", title: "PikoBuy Product Links Guide 2026: Find and Verify Items", description: "A step-by-step guide to finding source links, matching exact variants, checking the live order and verifying warehouse evidence.", href: "/pikobuy-product-links", time: "10 min read" },
  { icon: RotateCcw, tag: "RETURNS & REFUNDS", title: "PikoBuy Return Policy 2026: Warehouse Returns Explained", description: "A practical guide to the five-day warehouse window, eligibility, fees, seller responsibility, packaging rules and return evidence.", href: "/pikobuy-return-policy", time: "10 min read" },
  { icon: ListChecks, tag: "SPREADSHEET GUIDE", title: "How to Use a PikoBuy Spreadsheet Without Buying Blind", description: "A new 1,500-word workflow for verifying source links, variants, live prices, warehouse evidence and parcel impact before each decision.", href: "/how-to-use-pikobuy-spreadsheet", time: "10 min read" },
  { icon: PackageSearch, tag: "BEGINNER GUIDE", title: "How PikoBuy Works: From Product Link to International Parcel", description: "A 1,300-word, fact-checked explanation of link search, first payment, warehouse photos, parcel submission and international shipping.", href: "/how-pikobuy-works", time: "9 min read" },
  { icon: Camera, tag: "QUALITY CONTROL", title: "PikoBuy QC Photos: What to Inspect Before Parcel Submission", description: "A 1,300-word guide to order matching, measurements, category-specific photo checks, extra images and the return clock.", href: "/qc-guide", time: "9 min read" },
  { icon: Truck, tag: "SHIPPING", title: "PikoBuy Shipping Planning for the US, UK, Canada and Europe", description: "A 1,300-word guide to weight, dimensions, packaging, estimates, route comparison, forwarding and tracking.", href: "/shipping-guide", time: "9 min read" },
  { icon: ShieldCheck, tag: "BUYER CHECKLIST", title: "The Seven-Point PikoBuy Spreadsheet Buyer Checklist", description: "A 1,400-word human-readable filter for sources, options, QC evidence, sizing, price, parcel impact and return timing.", href: "/buyer-checklist", time: "10 min read" },
  { icon: BookOpen, tag: "DIRECT ANSWERS", title: "PikoBuy FAQ: Orders, QC, Returns and Shipping", description: "Eighteen short answers based on PikoBuy’s public beginner guide, estimate form, shipping terms and returns policy.", href: "/faq", time: "7 min read" },
];

export function SeoArticleCards({lang, exclude = []}: {lang: Language; exclude?: string[]}) {
  return <div className="article-card-grid" lang="en" dir="ltr">
    {articles.filter(article=>!exclude.includes(article.href)).map(({icon:Icon,tag,title,description,href,time}) => <Link href={prefix(lang)+href} className="article-card" key={href}><div className="article-icon"><Icon/></div><span>{tag} · {time}</span><h2>{title}</h2><p>{description}</p><b>Read full article <ArrowRight size={15}/></b></Link>)}
  </div>;
}

export default function SeoArticlesView({lang = "en", intro, embedded = false}: {lang?: Language; intro?: string; embedded?: boolean}) {
  const Wrapper = embedded ? "div" : "main";
  const Heading = embedded ? "h3" : "h1";
  return <Wrapper>
    {!embedded && <SiteHeader lang={lang} />}
    <section className="directory-hero seo-hub-hero"><p className="kicker">SEO ARTICLE LIBRARY</p><Heading>{lang === "en" ? "Useful PikoBuy answers, not keyword filler." : labels(lang).articles}</Heading><p lang={intro ? lang : "en"}>{intro || "Each long-form article is written in plain English, follows one search intent and separates PikoBuy’s published process from independent buying checks."}</p></section>
    <section className="section article-hub">
      <div className="article-featured" lang="en" dir="ltr"><div><p className="kicker">NEW GUIDE · 28 SEPTEMBER 2026</p><h2>Check product eligibility before ordering.</h2><p>Use the exact item, destination, truthful product type and current route instead of relying on a copied prohibited-items list.</p></div><Link href={prefix(lang)+"/pikobuy-prohibited-items"}>Read the new guide <ArrowRight size={16}/></Link></div>
      <SeoArticleCards lang={lang}/>
    </section>
    <SeoParitySections lang="en"/>
    <section className="editorial-standard" lang="en" dir="ltr"><div><p className="kicker">EDITORIAL STANDARD</p><h2>How these articles are written</h2></div><ul><li>One clear search question per article</li><li>Official facts kept separate from independent advice</li><li>No fixed shipping claims without live route context</li><li>No copied customer reviews or invented experience</li><li>Links and categories lead to FindSpreadsheet</li></ul></section>
    {!embedded && <SiteFooter lang={lang} />}
  </Wrapper>;
}
