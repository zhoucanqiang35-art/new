import homeProducts from "./data/home-products.json";
import { catalogPath, storefrontLocales } from "./data/storefront";
import type { MetadataRoute } from "next";
import { guideData, guideOrder } from "./data/guides";
import { localeCodes, localizedPath, sectionKeys } from "./data/locales";

const siteUrl = "https://lolobuyspreadsheet.de";
const lastModified = new Date("2026-10-03T00:00:00.000Z");
const sourceRecords = ["platform-materials", "app-listing"] as const;

function absolute(path: string) {
  return new URL(path, siteUrl).href;
}

export default function sitemap(): MetadataRoute.Sitemap {
  const homes: MetadataRoute.Sitemap = localeCodes.map((locale) => ({
    url: absolute(localizedPath(locale)),
    lastModified,
    changeFrequency: "weekly",
    priority: locale === "en" ? 1 : 0.9,
  }));

  const sections: MetadataRoute.Sitemap = localeCodes.flatMap((locale) =>
    sectionKeys.map((section) => ({
      url: absolute(localizedPath(locale, section)),
      lastModified,
      changeFrequency: "weekly" as const,
      priority: 0.8,
    })),
  );

  const guides: MetadataRoute.Sitemap = localeCodes.flatMap((locale) =>
    guideOrder.map((slug) => ({
      url: absolute(localizedPath(locale, `guide/${slug}`)),
      lastModified: new Date(`${guideData[slug].modified ?? guideData[slug].published ?? "2026-08-18"}T00:00:00.000Z`),
      changeFrequency: "monthly" as const,
      priority: guideData[slug].modified === "2026-10-14" ? 0.85 : 0.7,
    })),
  );

  const sources: MetadataRoute.Sitemap = localeCodes.flatMap((locale) =>
    sourceRecords.map((record) => ({
      url: absolute(localizedPath(locale, `sources/${record}`)),
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.5,
    })),
  );

  const storefront: MetadataRoute.Sitemap = storefrontLocales.flatMap(locale =>
    ["/search", "/image-search"].map(path => ({
      url: absolute(catalogPath(locale, path)),
      changeFrequency: "weekly" as const,
      priority: 0.8,
    })),
  );

  const featured = [homeProducts.spotlight, ...homeProducts.products].flatMap(({ id }) =>
    (["en", "de"] as const).map(locale => ({ url: absolute(catalogPath(locale, `/product/${id}`)) })),
  );

  return [...homes, ...sections, ...guides, ...sources, ...storefront, ...featured];
}
