import type { Metadata } from "next";
import { localizedAlternates } from "../seo-metadata";
import ProductDetailsView from "../product-details-view";

export const metadata: Metadata = {
  title: "PikoBuy Product Details | Links, QC, Size & Weight",
  description: "Understand the product details to verify before opening or saving a PikoBuy spreadsheet find.",
  alternates: localizedAlternates("product-details"),
};

export default function ProductDetailsPage() { return <ProductDetailsView/>; }
