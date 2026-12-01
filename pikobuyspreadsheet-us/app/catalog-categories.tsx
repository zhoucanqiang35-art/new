import { Cpu, Footprints, Gem, Layers3, Package, Shirt, ShoppingBag, Watch } from "lucide-react";
import Link from "next/link";
import { labels, prefix, type Language } from "./catalog-language";
import uiEnglish from "./ui-en.json";
import uiTranslations from "./ui-translations.json";

const existingKeys = ["shoes", "t-shirts", "hoodies-sweaters", "jackets", "pants-shorts", "bags", "shorts", "accessories", "jewelry", "watches", "sweaters"];
const addedKeys = ["ShortSets", "headwear", "electronics", "other-stuff", "jersey"];
const extra: Record<Language, string> = {
  en: "All categories|Short Sets|Headwear|Electronics|Other Items|Jerseys",
  de: "Alle Kategorien|Kurze Sets|Kopfbedeckungen|Elektronik|Sonstiges|Trikots",
  fr: "Toutes les catégories|Ensembles courts|Couvre-chefs|Électronique|Autres articles|Maillots",
  es: "Todas las categorías|Conjuntos cortos|Gorras y sombreros|Electrónica|Otros artículos|Camisetas deportivas",
  it: "Tutte le categorie|Completi corti|Copricapi|Elettronica|Altri articoli|Maglie sportive",
  pt: "Todas as categorias|Conjuntos curtos|Bonés e chapéus|Eletrónica|Outros artigos|Camisolas desportivas",
  nl: "Alle categorieën|Korte sets|Hoofddeksels|Elektronica|Overige artikelen|Sportshirts",
  pl: "Wszystkie kategorie|Krótkie komplety|Nakrycia głowy|Elektronika|Inne produkty|Koszulki sportowe",
  sv: "Alla kategorier|Korta set|Huvudbonader|Elektronik|Övrigt|Matchtröjor",
  zh: "所有类别|短款套装|帽子|电子产品|其他商品|球衣",
  ja: "すべてのカテゴリー|ショートセット|帽子|電子機器|その他の商品|ユニフォーム",
  ko: "모든 카테고리|반바지 세트|모자|전자제품|기타 상품|스포츠 유니폼",
  ar: "جميع الفئات|أطقم قصيرة|قبعات|إلكترونيات|منتجات أخرى|قمصان رياضية",
  ru: "Все категории|Короткие комплекты|Головные уборы|Электроника|Прочее|Спортивные майки",
  tr: "Tüm kategoriler|Kısa takımlar|Şapka ve bereler|Elektronik|Diğer ürünler|Formalar",
  da: "Alle kategorier|Korte sæt|Hovedbeklædning|Elektronik|Andre varer|Sportstrøjer",
  no: "Alle kategorier|Korte sett|Hodeplagg|Elektronikk|Andre varer|Sportsdrakter",
  fi: "Kaikki kategoriat|Lyhyet asusetit|Päähineet|Elektroniikka|Muut tuotteet|Pelipaidat",
  cs: "Všechny kategorie|Krátké komplety|Pokrývky hlavy|Elektronika|Ostatní zboží|Dresy",
  ro: "Toate categoriile|Seturi scurte|Șepci și pălării|Electronice|Alte articole|Tricouri sportive",
  hu: "Minden kategória|Rövid szettek|Fejfedők|Elektronika|Egyéb termékek|Sportmezek",
  el: "Όλες οι κατηγορίες|Κοντά σετ|Καπέλα|Ηλεκτρονικά|Άλλα προϊόντα|Αθλητικές φανέλες",
};

const catalogNames: Partial<Record<Language, string>> = {
  zh: "鞋履|T 恤|卫衣与毛衣|外套|裤子与短裤|包袋|短裤|配饰|首饰|手表|毛衣",
  ja: "シューズ|Tシャツ|パーカーとセーター|ジャケット|パンツとショーツ|バッグ|ショーツ|アクセサリー|ジュエリー|腕時計|セーター",
  ko: "신발|티셔츠|후드티와 스웨터|재킷|바지와 반바지|가방|반바지|액세서리|주얼리|시계|스웨터",
  ar: "أحذية|قمصان|سترات وكنزات|معاطف|سراويل|حقائب|سراويل قصيرة|إكسسوارات|مجوهرات|ساعات|كنزات",
  ru: "Обувь|Футболки|Худи и свитеры|Куртки|Брюки и шорты|Сумки|Шорты|Аксессуары|Украшения|Часы|Свитеры",
  tr: "Ayakkabı|Tişört|Kapüşonlular ve kazaklar|Ceket|Pantolon ve şort|Çanta|Şort|Aksesuar|Takı|Saat|Kazak",
  da: "Sko|T-shirts|Hættetrøjer og sweatre|Jakker|Bukser og shorts|Tasker|Shorts|Tilbehør|Smykker|Ure|Sweatre",
  no: "Sko|T-skjorter|Hettegensere og gensere|Jakker|Bukser og shorts|Vesker|Shorts|Tilbehør|Smykker|Klokker|Gensere",
  fi: "Kengät|T-paidat|Hupparit ja neuleet|Takit|Housut ja shortsit|Laukut|Shortsit|Asusteet|Korut|Kellot|Neuleet",
  cs: "Obuv|Trička|Mikiny a svetry|Bundy|Kalhoty a šortky|Tašky|Šortky|Doplňky|Šperky|Hodinky|Svetry",
  ro: "Încălțăminte|Tricouri|Hanorace și pulovere|Jachete|Pantaloni și șorturi|Genți|Șorturi|Accesorii|Bijuterii|Ceasuri|Pulovere",
  hu: "Cipők|Pólók|Kapucnis felsők és pulóverek|Dzsekik|Nadrágok és rövidnadrágok|Táskák|Rövidnadrágok|Kiegészítők|Ékszerek|Órák|Pulóverek",
  el: "Παπούτσια|Μπλουζάκια|Φούτερ και πουλόβερ|Μπουφάν|Παντελόνια και σορτς|Τσάντες|Σορτς|Αξεσουάρ|Κοσμήματα|Ρολόγια|Πουλόβερ",
};

function categoryOptions(lang: Language) {
  const existingNames = catalogNames[lang]?.split("|")
    ?? uiTranslations[lang as keyof typeof uiTranslations]?.categories
    ?? uiEnglish.categories;
  const [all, ...addedNames] = extra[lang].split("|");
  const names = [...existingNames, ...addedNames];
  return [["", all], ...[...existingKeys, ...addedKeys].map((key, i) => [key, names[i]])];
}

const gridIcons = {
  shoes: Footprints, "t-shirts": Shirt, "hoodies-sweaters": Shirt, jackets: Shirt,
  "pants-shorts": Layers3, bags: ShoppingBag, shorts: Layers3, accessories: Package,
  jewelry: Gem, watches: Watch, sweaters: Shirt, electronics: Cpu,
};

export function CategoryGrid({ lang, compact = false }: { lang: Language; compact?: boolean }) {
  const names = Object.fromEntries(categoryOptions(lang));
  return <div className={`category-grid${compact ? " compact" : ""}`}>
    {Object.entries(gridIcons).map(([key, Icon]) => <Link href={prefix(lang) + "/products?category=" + key} className="category-card" key={key}>
      <span className="category-icon"><Icon aria-hidden="true"/></span><h3>{names[key]}</h3>
    </Link>)}
  </div>;
}

export default function CatalogCategories({ lang, query, selected }: { lang: Language; query: string; selected: string }) {
  const options = categoryOptions(lang);
  return <nav className="piko-category-row" aria-label={labels(lang).categories}>
    {options.map(([key, name]) => {
      const queryString = new URLSearchParams();
      if (query) queryString.set("q", query);
      if (key) queryString.set("category", key);
      const suffix = queryString.size ? "?" + queryString : "";
      return <Link key={key} href={prefix(lang) + "/products" + suffix} aria-current={selected === key ? "page" : undefined}>{name}</Link>;
    })}
  </nav>;
}
