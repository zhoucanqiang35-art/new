import type { Locale } from "./locales";
import localizedGuide from "./shopping-guide-copy.json";

const dictionary: Record<string, Record<string, string>> = localizedGuide;

export function shoppingCopy(locale: Locale, text: string) {
  return dictionary[locale === "zh-tw" ? "zh" : locale]?.[text] ?? text;
}

export const shoppingTitle = "Shopping Guide";
export const shoppingIntro = "Follow the steps from finding a product on this spreadsheet to receiving your parcel. The screenshots show the public pages you will use, and the official instructions explain the steps inside your LoloBuy account.";
export const officialHelpLabel = "LoloBuy official shopping instructions";
export const officialHelpUrl = "https://www.lolobuy.com/doc?code=1242296499766165";
