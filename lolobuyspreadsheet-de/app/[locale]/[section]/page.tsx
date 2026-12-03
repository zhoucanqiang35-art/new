import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { faqCopy, faqIntro, faqTitle } from "../../components/FaqTopics";
import SectionPage from "../../components/SectionPage";
import { isLocale, isSection, localeCodes, localeText, localizedPath, sectionKeys } from "../../data/locales";
import { shoppingCopy, shoppingIntro, shoppingTitle } from "../../data/shopping-guide-copy";
import { uiCopy } from "../../data/ui-copy";

export function generateStaticParams() {
  return localeCodes.filter(locale => locale !== "en").flatMap(locale => sectionKeys.map(section => ({ locale, section })));
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string; section: string }> }): Promise<Metadata> {
  const { locale, section } = await params;
  if (!isLocale(locale) || locale === "en" || !isSection(section)) return {};
  const index = sectionKeys.indexOf(section);
  const title = section === "faq" ? faqCopy(locale, faqTitle) : section === "guides" ? shoppingCopy(locale, shoppingTitle) : localeText[locale].nav[index];
  return {
    title: `${title} | LoloBuy Spreadsheet`,
    description: section === "guides" ? shoppingCopy(locale, shoppingIntro) : section === "faq" ? faqCopy(locale, faqIntro) : uiCopy(locale).leads[section],
    alternates: {
      canonical: localizedPath(locale, section),
      languages: Object.fromEntries(localeCodes.map(code => [code, localizedPath(code, section)])),
    },
  };
}

export default async function Page({ params }: { params: Promise<{ locale: string; section: string }> }) {
  const { locale, section } = await params;
  if (!isLocale(locale) || locale === "en" || !isSection(section)) notFound();
  return <SectionPage locale={locale} section={section} />;
}
