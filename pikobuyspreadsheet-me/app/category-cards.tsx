import { catalogCategories } from "./catalog-categories";
import { prefix, type Language } from "./catalog-language";
import { Footprints, Gem, Glasses, Layers3, PanelTop, Shirt, ShoppingBag, Watch } from "lucide-react";

const labels = {
  en: ["Shoes", "Sneakers", "Shirts", "Hoodies", "Jackets", "Pants", "Bags", "Shorts", "Accessories", "Jewelry", "Watches", "Sweaters"],
  de: ["Schuhe", "Sneaker", "Shirts", "Hoodies", "Jacken", "Hosen", "Taschen", "Shorts", "Accessoires", "Schmuck", "Uhren", "Pullover"],
  fr: ["Chaussures", "Baskets", "T-shirts", "Sweats", "Vestes", "Pantalons", "Sacs", "Shorts", "Accessoires", "Bijoux", "Montres", "Pulls"],
  es: ["Zapatos", "Zapatillas", "Camisetas", "Sudaderas", "Chaquetas", "Pantalones", "Bolsos", "Shorts", "Accesorios", "Joyería", "Relojes", "Suéteres"],
  it: ["Scarpe", "Sneaker", "Magliette", "Felpe", "Giacche", "Pantaloni", "Borse", "Shorts", "Accessori", "Gioielli", "Orologi", "Maglioni"],
  pt: ["Sapatos", "Ténis", "Camisas", "Sweatshirts", "Casacos", "Calças", "Malas", "Calções", "Acessórios", "Joias", "Relógios", "Camisolas"],
  nl: ["Schoenen", "Sneakers", "Shirts", "Hoodies", "Jassen", "Broeken", "Tassen", "Shorts", "Accessoires", "Sieraden", "Horloges", "Truien"],
  pl: ["Buty", "Sneakersy", "Koszulki", "Bluzy", "Kurtki", "Spodnie", "Torby", "Szorty", "Akcesoria", "Biżuteria", "Zegarki", "Swetry"],
} as const;

const categoryData = [
  { id: "shoes", icon: Footprints },
  { id: "sneakers", icon: Footprints },
  { id: "t-shirts", icon: Shirt },
  { id: "hoodies", icon: Shirt },
  { id: "jackets", icon: Layers3 },
  { id: "pants", icon: PanelTop },
  { id: "bags", icon: ShoppingBag },
  { id: "shorts", icon: PanelTop },
  { id: "accessories", icon: Glasses },
  { id: "jewelry", icon: Gem },
  { id: "watches", icon: Watch },
  { id: "sweaters", icon: Shirt },
] as const;

export default function CategoryCards({ lang = "en" }: { lang?: Language }) {
  const root = prefix(lang);
  const names = lang in labels ? labels[lang as keyof typeof labels] : categoryData.map(({id}) => catalogCategories(lang).find(row => row.id === id)?.name);

  return <div className="category-icon-grid">
    {categoryData.map(({ id, icon: Icon }, index) => <a
      className="category-icon-card"
      href={`${root}/search?category=${id}`}
      key={id}
    >
      <span className="category-icon"><Icon size={29} strokeWidth={1.8}/></span>
      <strong>{names[index]}</strong>
    </a>)}
  </div>;
}
