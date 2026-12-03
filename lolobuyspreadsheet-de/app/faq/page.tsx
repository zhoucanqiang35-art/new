import type { Metadata } from "next";
import SectionPage from "../components/SectionPage";
import { faqIntro, faqTitle } from "../data/faq";
import { localeCodes, localizedPath } from "../data/locales";

export const metadata: Metadata = {
  title: `${faqTitle} | LoloBuy Spreadsheet`,
  description: faqIntro,
  alternates: {
    canonical: "/faq",
    languages: {
      ...Object.fromEntries(localeCodes.map(locale => [locale, localizedPath(locale, "faq")])),
      "x-default": "/faq",
    },
  },
};

export default function Page() {
  return <SectionPage locale="en" section="faq" />;
}
