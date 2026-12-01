import HomePagePanels from "./home-page-panels";
import BuyingSteps from "./buying-steps";
import SeoArticlesView from "./seo-articles-view";
import { localeList, prefix } from "./catalog-language";
import { CheckCircle2, Globe2, ShieldCheck } from "lucide-react";
import HomeSearch from "./home-search";
import CategoryCards from "./category-cards";
import { SiteFooter, SiteHeader } from "./site-chrome";

export const metadata = {
  title: "PikoBuy Spreadsheet 2026 | Finds, QC Photos, Links & Shipping",
  description: "Browse independent PikoBuy spreadsheet research for finds, source links, QC photos, sizing and shipping planning without invented seller or delivery claims.",
  alternates: { canonical: "https://pikobuyspreadsheet.me/", languages: Object.fromEntries(localeList.map(code=>[code,prefix(code)||"/"])) },
};

export default function Home() {
  const websiteData = {"@context":"https://schema.org","@type":"WebSite",name:"PikoBuy Spreadsheet Guide",url:"https://pikobuyspreadsheet.me/",description:"Independent PikoBuy spreadsheet research for source links, QC photos, sizing and parcel planning.",inLanguage:localeList};
  return (
    <main className="piko-home" lang="en">
      <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(websiteData)}}/>
      <SiteHeader />

      <HomeSearch lead="Find products by keyword, Weidian link or product ID. Compare listing photos and warehouse QC photos.">
        <div className="trust-row">
          <span><CheckCircle2 size={17}/> Official-process facts checked</span><span><ShieldCheck size={17}/> No “verified seller” claims</span><span><Globe2 size={17}/> Built for US, UK, Canada & Europe</span>
        </div>
      </HomeSearch>

      <section className="section" id="categories">
        <div className="section-heading"><div><h2>Shop by category</h2></div><p>Every category needs different evidence. Use the right checks before opening a product result.</p></div>
        <CategoryCards />
      </section>

      <BuyingSteps lang="en" home/>

      <section className="source-note"><div><span>FACT-CHECKED SCOPE</span><h2>What we can—and cannot—confirm.</h2></div><p>PikoBuy publicly describes product discovery, buy-for-me purchasing, quality inspection, repacking and worldwide delivery. Exact availability, pricing, route eligibility and final shipping costs depend on the live item, parcel, destination and account. This independent guide never turns those variables into made-up guarantees.</p></section>

      <HomePagePanels lang="en" articles={<SeoArticlesView embedded/>}/>
      <SiteFooter />
    </main>
  );
}
