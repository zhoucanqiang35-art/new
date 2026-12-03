import type { Metadata } from "next";
import SectionPage from "../components/SectionPage";
import { localeCodes, localizedPath } from "../data/locales";
import { shoppingIntro, shoppingTitle } from "../data/shopping-guide-copy";

export const metadata: Metadata = {
  title: `${shoppingTitle} | LoloBuy Spreadsheet`,
  description: shoppingIntro,
  alternates: {
    canonical: "/guides",
    languages: {
      ...Object.fromEntries(localeCodes.map(locale => [locale, localizedPath(locale, "guides")])),
      "x-default": "/guides",
    },
  },
};

export default function Page() {
  return <SectionPage locale="en" section="guides" />;
}
