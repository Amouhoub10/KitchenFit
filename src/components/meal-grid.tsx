import { useState, type ComponentType } from "react";
import { Plus, Cookie, GlassWater, Leaf, Sunrise, X } from "lucide-react";
import { useInView } from "./use-count-up";
import { useCart } from "@/components/cart-provider";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";

import salmonImg from "@/assets/Menu/Salmon.jpg";
import pouletImg from "@/assets/Menu/PouletGrille.jpg";
import bolognaiseImg from "@/assets/Menu/bolognaise.jpg";
import gambaImg from "@/assets/Menu/Gamba.jpg";
import falafelImg from "@/assets/Menu/Falafel.jpg";
import cremeDeRizImg from "@/assets/Menu/cremeDeRiz.jpg";

import desserts_creme_riz_fruits_rouges from "@/assets/Menu/desserts_creme_riz_fruits_rouges.png";
import desserts_creme_riz_banane_cacahuete from "@/assets/Menu/desserts_creme_riz_banane_cacahuete.png";
import desserts_creme_riz_chocolat from "@/assets/Menu/desserts_creme_riz_chocolat.png";
import boissons_shake_vanille from "@/assets/Menu/boissons_shake_vanille.png";
import boissons_shake_chocolat from "@/assets/Menu/boissons_shake_chocolat.png";
import boissons_shake_fraise from "@/assets/Menu/boissons_shake_fraise.png";
import boissons_shake_cafe from "@/assets/Menu/boissons_shake_cafe.png";
import boissons_shake_cacao from "@/assets/Menu/boissons_shake_cacao.png";
import boissons_berry_boost from "@/assets/Menu/boissons_berry_boost.png";
import boissons_tropical_mango from "@/assets/Menu/boissons_tropical_mango.png";
import boissons_green_detox from "@/assets/Menu/boissons_green_detox.png";
import boissons_peanut_power from "@/assets/Menu/boissons_peanut_power.png";
import desserts_avocado_toast from "@/assets/Menu/desserts_avocado_toast.png";
import desserts_pancakes_proteines from "@/assets/Menu/desserts_pancakes_proteines.png";
import desserts_omelette_fit from "@/assets/Menu/desserts_omelette_fit.png";
import desserts_bowl_yaourt_grec from "@/assets/Menu/desserts_bowl_yaourt_grec.png";

type MenuItem = {
  id: string;
  name: string;
  price: number;
  category: "plats" | "desserts" | "shakes" | "smoothies" | "brunch";
  image: string;
  description: string;
  ingredients: string[];
  nutrition: {
    calories: string;
    protein: string;
    carbs: string;
    fats: string;
    highlights: string[];
  };
};

type MenuCategory = MenuItem["category"] | "all";

const menuItems: MenuItem[] = [
  {
    id: "m1",
    name: "Saumon grillé",
    price: 95,
    category: "plats",
    image: salmonImg,
    description:
      "Saumon grillé à la perfection, accompagné de pommes de terre grillées, légumes frais et sauce crémeuse à l’ail et aux herbes.",
    ingredients: ["Saumon grillé – 200g", "Pommes de terre grillées – 300g", "Huile d’olive extra vierge – 15g", "Sauce crémeuse à l’ail et herbes"],
    nutrition: {
      calories: "680 kcal",
      protein: "48 g",
      carbs: "60 g",
      fats: "28 g",
      highlights: ["Oméga-3", "Plat signature", "Très rassasiant"],
    },
  },
  {
    id: "m2",
    name: "Poulet grillé",
    price: 65,
    category: "plats",
    image: pouletImg,
    description: "Blanc de poulet mariné grillé à la perfection, accompagné de riz complet, légumes frais et sauce maison.",
    ingredients: ["Blanc de poulet", "Riz complet", "Légumes frais", "Sauce maison"],
    nutrition: {
      calories: "470 kcal",
      protein: "42 g",
      carbs: "45 g",
      fats: "12 g",
      highlights: ["Simple et équilibré", "Riche en protéines", "Repas clean"],
    },
  },
  {
    id: "m3",
    name: "Penne bolognaise",
    price: 85,
    category: "plats",
    image: bolognaiseImg,
    description: "Viande hachée mijotée dans une sauce tomate maison aux herbes, accompagnée de légumes frais grillés.",
    ingredients: ["Viande hachée – 150g", "Penne complètes – 200g", "Sauce tomate maison – 100g", "Légumes grillés – 150g", "Huile d’olive extra vierge – 10g"],
    nutrition: {
      calories: "570 kcal",
      protein: "44 g",
      carbs: "58 g",
      fats: "16 g",
      highlights: ["Classique gourmand", "Énergie durable", "Bon apport protéique"],
    },
  },
  {
    id: "m4",
    name: "Gambas sauce blanche maison",
    price: 95,
    category: "plats",
    image: gambaImg,
    description:
      "Gambas sautées à la perfection, nappées d’une sauce blanche onctueuse faite maison, accompagnées de purée de pommes de terre et de légumes frais croquants.",
    ingredients: ["Gambas – 200g", "Sauce blanche maison – 100g", "Purée de pommes de terre – 200g", "Légumes frais – 150g"],
    nutrition: {
      calories: "580 kcal",
      protein: "42 g",
      carbs: "40 g",
      fats: "24 g",
      highlights: ["Sauce maison", "Marine et frais", "Plat premium"],
    },
  },
  {
    id: "m5",
    name: "Falafel au four",
    price: 75,
    category: "plats",
    image: falafelImg,
    description:
      "Falafels au four croustillants à base de pois chiches et d’herbes, accompagnés de frites de pomme de terre au four et de légumes frais, servis avec une sauce tahini citron onctueuse et légère.",
    ingredients: ["Falafel au four – 150g", "Frites de pommes de terre au four – 150g", "Sauce tahini citron maison – 40g", "Légumes frais – 100g"],
    nutrition: {
      calories: "520 kcal",
      protein: "32 g",
      carbs: "58 g",
      fats: "20 g",
      highlights: ["Végétarien", "Four croustillant", "Sauce légère"],
    },
  },
  {
    id: "m6",
    name: "Crème de riz ultra gourmand",
    price: 45,
    category: "plats",
    image: cremeDeRizImg,
    description: "Crème de riz onctueuse, riche en glucides complexes pour une énergie durable et des performances optimales.",
    ingredients: ["Crème de riz – 100g", "Whey protéine – 30g", "Banane – 100g", "Beurre de cacahuète – 15g", "Cacao – 5g"],
    nutrition: {
      calories: "420 kcal",
      protein: "22 g",
      carbs: "65 g",
      fats: "10 g",
      highlights: ["Pre-workout", "Énergie durable", "Rapide à digérer"],
    },
  },
  {
    id: "b1",
    name: "Avocado Toast",
    price: 49,
    category: "brunch",
    image: desserts_avocado_toast,
    description: "Pain complet, avocat, œuf poché, graines, salade verte. Un grand classique équilibré.",
    ingredients: ["Pain complet", "Avocat", "Œuf poché", "Graines", "Salade verte"],
    nutrition: {
      calories: "≈ 490 kcal",
      protein: "21 g",
      carbs: "32 g",
      fats: "29 g",
      highlights: ["Fibres", "Potassium", "Bonnes graisses"],
    },
  },
  {
    id: "b2",
    name: "Pancakes Protéinés",
    price: 49,
    category: "brunch",
    image: desserts_pancakes_proteines,
    description: "Flocons d'avoine, banane, fruits, sirop d'érable. Des pancakes sains et rassasiants.",
    ingredients: ["Flocons d'avoine", "Banane", "Fruits frais", "Sirop d'érable"],
    nutrition: {
      calories: "≈ 470 kcal",
      protein: "24 g",
      carbs: "48 g",
      fats: "16 g",
      highlights: ["Énergie longue durée", "Riche en avoine", "Brunch gourmand"],
    },
  },
  {
    id: "b3",
    name: "Omelette Fit",
    price: 45,
    category: "brunch",
    image: desserts_omelette_fit,
    description: "Blancs d'œufs, légumes de saison, pain complet, avocat. Une omelette protéinée et légère.",
    ingredients: ["Blancs d'œufs", "Légumes de saison", "Pain complet", "Avocat"],
    nutrition: {
      calories: "≈ 420 kcal",
      protein: "30 g",
      carbs: "18 g",
      fats: "22 g",
      highlights: ["Fer", "Vitamine A", "Très rassasiant"],
    },
  },
  {
    id: "b4",
    name: "Bowl Yaourt Grec",
    price: 40,
    category: "brunch",
    image: desserts_bowl_yaourt_grec,
    description: "Fruits frais, granola maison, miel, amandes. Fraîcheur et onctuosité au rendez-vous.",
    ingredients: ["Yaourt grec", "Fruits frais", "Granola maison", "Miel", "Amandes"],
    nutrition: {
      calories: "≈ 390 kcal",
      protein: "20 g",
      carbs: "38 g",
      fats: "13 g",
      highlights: ["Calcium", "Probiotiques", "Très frais"],
    },
  },
  {
    id: "d1",
    name: "Crème de Riz aux Fruits Rouges + ISO Whey",
    price: 40,
    category: "desserts",
    image: desserts_creme_riz_fruits_rouges,
    description: "Crème de riz onctueuse parfumée aux fruits rouges et enrichie en protéines ISO Whey.",
    ingredients: ["Crème de riz", "Fruits rouges", "ISO Whey", "Lait léger"],
    nutrition: {
      calories: "≈ 410 kcal",
      protein: "30 g",
      carbs: "43 g",
      fats: "7 g",
      highlights: ["Recharge post-training", "Antioxydants", "Texture douce"],
    },
  },
  {
    id: "d2",
    name: "Crème de Riz Banane & Beurre de Cacahuète",
    price: 42,
    category: "desserts",
    image: desserts_creme_riz_banane_cacahuete,
    description: "Crème de riz gourmande avec de la banane fraîche et du beurre de cacahuète crémeux.",
    ingredients: ["Crème de riz", "Banane", "Beurre de cacahuète", "Cannelle"],
    nutrition: {
      calories: "≈ 435 kcal",
      protein: "28 g",
      carbs: "45 g",
      fats: "12 g",
      highlights: ["Satiété durable", "Bon apport en énergie", "Saveur gourmande"],
    },
  },
  {
    id: "d3",
    name: "Crème de Riz Chocolat + ISO Whey",
    price: 42,
    category: "desserts",
    image: desserts_creme_riz_chocolat,
    description: "Crème de riz au chocolat intense avec un supplément de protéines ISO Whey.",
    ingredients: ["Crème de riz", "Cacao", "ISO Whey", "Lait léger"],
    nutrition: {
      calories: "≈ 425 kcal",
      protein: "30 g",
      carbs: "41 g",
      fats: "8 g",
      highlights: ["Goût chocolaté", "Protéines élevées", "Énergie régulière"],
    },
  },
  {
    id: "s1",
    name: "Shake ISO Whey Vanille",
    price: 37,
    category: "shakes",
    image: boissons_shake_vanille,
    description: "Shake à base d'isolat de whey protéine de qualité supérieure, parfum vanille classique.",
    ingredients: ["ISO whey", "Lait", "Vanille", "Glaçons"],
    nutrition: {
      calories: "≈ 310 kcal",
      protein: "28 g",
      carbs: "18 g",
      fats: "6 g",
      highlights: ["Digestion légère", "Après séance", "Profil simple et propre"],
    },
  },
  {
    id: "s2",
    name: "Shake ISO Whey Chocolat",
    price: 37,
    category: "shakes",
    image: boissons_shake_chocolat,
    description: "Shake à base d'isolat de whey protéine de qualité supérieure, parfum chocolat gourmand.",
    ingredients: ["ISO whey", "Lait", "Cacao", "Glaçons"],
    nutrition: {
      calories: "≈ 320 kcal",
      protein: "28 g",
      carbs: "18 g",
      fats: "7 g",
      highlights: ["Texture crémeuse", "Goût cacao", "Idéal en collation"],
    },
  },
  {
    id: "s3",
    name: "Shake ISO Whey Fraise",
    price: 37,
    category: "shakes",
    image: boissons_shake_fraise,
    description: "Shake à base d'isolat de whey protéine de qualité supérieure, parfum fraise fraîche.",
    ingredients: ["ISO whey", "Lait", "Fraise", "Glaçons"],
    nutrition: {
      calories: "≈ 305 kcal",
      protein: "28 g",
      carbs: "19 g",
      fats: "5 g",
      highlights: ["Fraîcheur fruitée", "Rapide à emporter", "Bonne récupération"],
    },
  },
  {
    id: "s4",
    name: "Shake ISO Whey Café",
    price: 37,
    category: "shakes",
    image: boissons_shake_cafe,
    description: "Shake à base d'isolat de whey protéine de qualité supérieure, saveur café énergisante.",
    ingredients: ["ISO whey", "Lait", "Café", "Glaçons"],
    nutrition: {
      calories: "≈ 315 kcal",
      protein: "28 g",
      carbs: "17 g",
      fats: "7 g",
      highlights: ["Boost caféiné", "Avant l'effort", "Goût équilibré"],
    },
  },
  {
    id: "s5",
    name: "Shake ISO Whey cacao coco",
    price: 37,
    category: "shakes",
    image: boissons_shake_cacao,
    description: "Shake à base d'isolat de whey protéine de qualité supérieure, parfum cacao coco.",
    ingredients: ["ISO whey", "Lait", "cacao", "coco", "Glaçons"],
    nutrition: {
      calories: "≈ 310 kcal",
      protein: "28 g",
      carbs: "18 g",
      fats: "6 g",
      highlights: ["Digestion légère", "Après séance", "Profil simple et propre"],
    },
  },
  {
    id: "sm1",
    name: "Berry Boost",
    price: 40,
    category: "smoothies",
    image: boissons_berry_boost,
    description: "Fruits rouges, banane, lait d'amande. Un plein d'antioxydants pour faire le plein d'énergie.",
    ingredients: ["Fruits rouges", "Banane", "Lait d'amande", "Miel léger"],
    nutrition: {
      calories: "≈ 280 kcal",
      protein: "6 g",
      carbs: "44 g",
      fats: "5 g",
      highlights: ["Antioxydants", "Hydratation", "Très fruité"],
    },
  },
  {
    id: "sm2",
    name: "Tropical Mango",
    price: 40,
    category: "smoothies",
    image: boissons_tropical_mango,
    description: "Mangue, ananas, banane, lait de coco. Un régal tropical doux et vitaminé.",
    ingredients: ["Mangue", "Ananas", "Banane", "Lait de coco"],
    nutrition: {
      calories: "≈ 275 kcal",
      protein: "4 g",
      carbs: "48 g",
      fats: "4 g",
      highlights: ["Vitamine C", "Goût tropical", "Ultra frais"],
    },
  },
  {
    id: "sm3",
    name: "Green Detox",
    price: 35,
    category: "smoothies",
    image: boissons_green_detox,
    description: "Épinard, pomme, concombre, citron, gingembre. Idéal pour purifier l'organisme.",
    ingredients: ["Épinard", "Pomme", "Concombre", "Citron", "Gingembre"],
    nutrition: {
      calories: "≈ 230 kcal",
      protein: "4 g",
      carbs: "30 g",
      fats: "4 g",
      highlights: ["Fibres", "Léger", "Profil vert et frais"],
    },
  },
  {
    id: "sm4",
    name: "Peanut Power",
    price: 42,
    category: "smoothies",
    image: boissons_peanut_power,
    description: "Banane, beurre de cacahuète, cacao, lait d'amande. Idéal avant ou après l'effort.",
    ingredients: ["Banane", "Beurre de cacahuète", "Cacao", "Lait d'amande"],
    nutrition: {
      calories: "≈ 360 kcal",
      protein: "12 g",
      carbs: "34 g",
      fats: "18 g",
      highlights: ["Magnésium", "Bonnes graisses", "Énergie soutenue"],
    },
  },
];

const categories: { id: MenuCategory; label: string; Icon: ComponentType<{ className?: string }> }[] = [
  { id: "all", label: "All", Icon: X },
  { id: "plats", label: "Plats signatures", Icon: Plus },
  { id: "brunch", label: "Brunch Healthy", Icon: Sunrise },
  { id: "desserts", label: "Desserts", Icon: Cookie },
  { id: "shakes", label: "Shakes ISO Whey", Icon: GlassWater },
  { id: "smoothies", label: "Smoothies", Icon: Leaf },
];

export function MealGrid() {
  const { ref, inView } = useInView<HTMLDivElement>();
  const [activeCategory, setActiveCategory] = useState<MenuItem["category"] | "all">("all");
  const [selectedItem, setSelectedItem] = useState<MenuItem | null>(null);
  const { items, addItem, updateQuantity } = useCart();

  const filteredItems = activeCategory === "all" ? menuItems : menuItems.filter((item) => item.category === activeCategory);
  const selectedCartKey = selectedItem ? `menu:${selectedItem.id}` : "";
  const selectedCartEntry = selectedItem ? items.find((entry) => entry.key === selectedCartKey) : undefined;
  const selectedQuantity = selectedCartEntry?.quantity ?? 0;

  const openDetails = (item: MenuItem) => {
    setSelectedItem(item);
  };

  const closeDetails = (open: boolean) => {
    if (!open) {
      setSelectedItem(null);
    }
  };

  const addMenuItem = (item: MenuItem) => {
    const itemKey = `menu:${item.id}`;
    addItem({
      key: itemKey,
      title: item.name,
      subtitle: `${item.price} DH`,
      details: [...item.ingredients.slice(0, 3), item.nutrition.highlights[0]],
      price: item.price,
      image: item.image,
    });
  };

  return (
    <section
      id="repas"
      ref={ref}
      className={`relative py-28 lg:py-36 bg-surface fade-up ${inView ? "in" : ""} max-md:!opacity-100 max-md:!translate-y-0`}
    >
      <div className="mx-auto max-w-[1200px] px-6 lg:px-10">
        <div className="mb-10 flex flex-col gap-6 md:flex-row md:items-end md:justify-between lg:mb-12">
          <div>
            <div className="micro-label">Notre Menu</div>
            <h2 className="mt-4 text-[clamp(34px,4.5vw,60px)] leading-[0.96] font-serif">
              Les Plats Classiques
            </h2>
            <p className="mt-4 max-w-[48ch] text-[15px] text-muted-foreground">
              Découvrez nos recettes saines et gourmandes préparées avec soin pour soutenir vos objectifs.
            </p>
          </div>

          <div className="flex max-w-full flex-wrap gap-2 overflow-x-auto pb-2 scroll-bar-hidden">
            {categories.map((cat) => {
              const isActive = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`inline-flex items-center gap-2 rounded-full border px-5 py-2.5 text-xs font-medium transition-all duration-300 sm:text-sm ${isActive
                    ? "border-primary bg-primary text-primary-foreground shadow-sm"
                    : "border-hairline bg-background text-muted-foreground hover:bg-muted hover:text-foreground"
                    }`}
                >
                  <cat.Icon className="h-4 w-4 shrink-0" />
                  <span>{cat.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filteredItems.map((item) => {
            const itemKey = `menu:${item.id}`;
            const cartEntry = items.find((entry) => entry.key === itemKey);
            const qty = cartEntry?.quantity ?? 0;

            return (
              <article
                key={item.id}
                role="button"
                tabIndex={0}
                aria-label={`Voir les détails de ${item.name}`}
                onClick={() => openDetails(item)}
                onKeyDown={(event) => {
                  if (event.key === "Enter" || event.key === " ") {
                    event.preventDefault();
                    openDetails(item);
                  }
                }}
                className="group relative flex cursor-pointer flex-col overflow-hidden rounded-[24px] border hairline bg-card transition-all duration-300 hover:-translate-y-1 hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background"
              >
                <div className="relative aspect-[1.08/1] w-full overflow-hidden bg-[radial-gradient(circle_at_50%_35%,_rgba(255,255,255,0.98)_0%,_rgba(247,242,232,0.94)_42%,_rgba(232,221,200,0.82)_100%)]">
                  <img
                    src={item.image}
                    alt={item.name}
                    loading="lazy"
                    className="h-full w-full object-cover object-center transform-gpu transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                  {qty > 0 && (
                    <span className="absolute left-3 top-3 flex h-7 w-7 items-center justify-center rounded-full bg-primary font-mono text-xs font-bold text-primary-foreground shadow-md animate-in zoom-in duration-200">
                      {qty}
                    </span>
                  )}
                  <span className="absolute bottom-3 right-3 rounded-full border border-white/60 bg-background/85 px-3 py-1 text-[11px] font-medium text-foreground opacity-0 shadow-sm transition-opacity duration-300 group-hover:opacity-100">
                    Cliquer pour voir
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-5">
                  <h3 className="mb-1.5 flex min-h-[2.5rem] items-center font-serif text-base font-bold leading-snug text-foreground">
                    {item.name}
                  </h3>
                  <p className="mb-6 min-h-[3rem] text-[12px] leading-relaxed text-muted-foreground line-clamp-3">
                    {item.description}
                  </p>

                  <div className="mt-auto flex items-center justify-between gap-3">
                    <span className="inline-flex items-center rounded-full bg-primary/10 px-3 py-1 font-mono text-xs font-bold text-slate-900 dark:bg-primary/20 dark:text-slate-100">
                      {item.price} DH
                    </span>

                    {qty === 0 ? (
                      <button
                        type="button"
                        onClick={(event) => {
                          event.stopPropagation();
                          addMenuItem(item);
                        }}
                        className="ghost-btn !py-2 !px-4 !text-xs !bg-primary !text-primary-foreground border-primary hover:scale-[1.02] flex items-center gap-1.5"
                      >
                        <Plus className="h-3.5 w-3.5" />
                        Ajouter
                      </button>
                    ) : (
                      <div className="inline-flex items-center rounded-full border hairline bg-background p-1 shadow-sm">
                        <button
                          type="button"
                          onClick={(event) => {
                            event.stopPropagation();
                            updateQuantity(itemKey, qty - 1);
                          }}
                          className="flex h-7 w-7 items-center justify-center rounded-full text-xs font-bold transition-colors hover:bg-muted"
                          aria-label="Diminuer la quantité"
                        >
                          -
                        </button>
                        <span className="min-w-6 text-center font-mono text-xs font-bold">{qty}</span>
                        <button
                          type="button"
                          onClick={(event) => {
                            event.stopPropagation();
                            updateQuantity(itemKey, qty + 1);
                          }}
                          className="flex h-7 w-7 items-center justify-center rounded-full text-xs font-bold transition-colors hover:bg-muted"
                          aria-label="Augmenter la quantité"
                        >
                          +
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      <Dialog open={Boolean(selectedItem)} onOpenChange={closeDetails}>
        {selectedItem ? (
          <DialogContent className="w-[min(94vw,40rem)] max-h-[calc(100vh-1.5rem)] overflow-hidden border hairline bg-background p-0 sm:rounded-[28px]">
            <div className="flex max-h-[calc(100vh-1.5rem)] flex-col">
              <div className="relative bg-[radial-gradient(circle_at_50%_40%,_rgba(255,255,255,0.98)_0%,_rgba(247,242,232,0.96)_45%,_rgba(232,221,200,0.88)_100%)] px-4 py-4 sm:px-6 sm:py-5">
                <button
                  type="button"
                  onClick={() => closeDetails(false)}
                  className="absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-full border hairline bg-background/90 text-muted-foreground shadow-sm transition-colors hover:bg-background hover:text-foreground"
                  aria-label="Fermer la fenêtre"
                >
                  <X className="h-4 w-4" />
                </button>
                <div className="aspect-[4/3] w-full overflow-hidden rounded-[22px] border hairline bg-white/75 shadow-[0_18px_36px_-20px_rgba(0,0,0,0.35)]">
                  <img
                    src={selectedItem.image}
                    alt={selectedItem.name}
                    className="h-full w-full object-cover object-center"
                  />
                </div>
              </div>

              <div className="min-h-0 overflow-y-auto p-5 sm:p-6">
                <DialogHeader className="space-y-2 text-left">
                  <div className="micro-label">Infos du plat</div>
                  <DialogTitle className="font-serif text-[clamp(1.35rem,4vw,1.95rem)] leading-tight">
                    {selectedItem.name}
                  </DialogTitle>
                  <DialogDescription className="text-sm leading-6 text-muted-foreground">
                    {selectedItem.description}
                  </DialogDescription>
                </DialogHeader>

                <div className="mt-4 flex flex-wrap gap-2">
                  <span className="chip !bg-primary/10 !text-slate-900 dark:!text-slate-100">{selectedItem.price} DH</span>
                  <span className="chip !bg-background/80">Panier: {selectedQuantity > 0 ? selectedQuantity : '0'}</span>
                  <span className="chip !bg-background/80">{selectedItem.nutrition.calories}</span>
                </div>

                <div className="mt-5 grid grid-cols-2 gap-3">
                  {[
                    ['Protéines', selectedItem.nutrition.protein],
                    ['Glucides', selectedItem.nutrition.carbs],
                    ['Lipides', selectedItem.nutrition.fats],
                    ['Micros', selectedItem.nutrition.highlights[0]],
                  ].map(([label, value]) => (
                    <div key={label} className="rounded-2xl border hairline bg-surface/60 px-3 py-3">
                      <span className="block text-[10px] uppercase tracking-[0.18em] text-muted-foreground">{label}</span>
                      <span className="mt-1.5 block text-[13px] font-semibold text-foreground">{value}</span>
                    </div>
                  ))}
                </div>

                <div className="mt-5 rounded-3xl border hairline bg-surface/60 p-4 sm:p-5">
                  <p className="micro-label">Micros clés</p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {selectedItem.nutrition.highlights.map((highlight) => (
                      <span key={highlight} className="chip !bg-background/80">
                        {highlight}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-5 rounded-3xl border hairline bg-background/80 p-4 sm:p-5">
                  <p className="micro-label">Ingrédients</p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {selectedItem.ingredients.map((ingredient) => (
                      <span key={ingredient} className="chip !bg-background/80">
                        {ingredient}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-6">
                  <button
                    type="button"
                    onClick={() => addMenuItem(selectedItem)}
                    className="ghost-btn w-full justify-center !bg-primary !text-primary-foreground border-primary"
                  >
                    <Plus className="h-4 w-4" />
                    Ajouter au panier
                  </button>
                </div>
              </div>
            </div>
          </DialogContent>
        ) : null}
      </Dialog>
    </section>
  );
}
