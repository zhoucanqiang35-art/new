import type { Metadata } from "next";
import { localizedAlternates } from "../seo-metadata";
import SeoArticlesView from "../seo-articles-view";

export const metadata: Metadata = {
  title: "PikoBuy Spreadsheet Guides 2026 | QC, Links & Shipping",
  description: "Read independent PikoBuy spreadsheet guides for product finds, Weidian, Taobao and 1688 links, QC photos, UK shipping and parcel planning.",
  alternates: localizedAlternates("seo-articles"),
};

export default function SeoArticlesPage() { return <SeoArticlesView/>; }
