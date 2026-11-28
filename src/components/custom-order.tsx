import { useState } from "react";
import { Plus, X } from "lucide-react";
import { useInView } from "./use-count-up";
import { useCart } from "@/components/cart-provider";
import chickenImg from "@/assets/meal-chicken.jpg";
import beefImg from "@/assets/meal-beef.jpg";
import salmonImg from "@/assets/hero-salmon.jpg";
import tunaImg from "@/assets/meal-tuna.jpg";
import eggsImg from "@/assets/meal-eggs.jpg";
import bowlImg from "@/assets/meal-bowl.jpg";

type Ingredient = {
  id: string;
  name: string;
  group: string;
  image: string;
  grams: number;
  step: number;
  max: number;
  note: string;
};

const ingredientImages = {
  chicken: chickenImg,
  beef: beefImg,
  salmon: salmonImg,
  rice: bowlImg,
  potato: tunaImg,
  sweetPotato: eggsImg,
  broccoli: salmonImg,
  mixedVeg: bowlImg,
  sauce: chickenImg,
} as const;

const ingredientGroups: { title: string; caption: string; items: Ingredient[] }[] = [
  {
    title: "Proteines",
    caption: "Choisis uniquement ce que tu veux vraiment ajouter.",
    items: [
      { id: "chicken", name: "Poulet grille", group: "Proteines", image: ingredientImages.chicken, grams: 150, step: 50, max: 300, note: "Lean et rassasiant" },
      { id: "beef", name: "Boeuf tendre", group: "Proteines", image: ingredientImages.beef, grams: 100, step: 50, max: 250, note: "Plus gourmand" },
      { id: "salmon", name: "Saumon", group: "Proteines", image: ingredientImages.salmon, grams: 100, step: 50, max: 250, note: "Riche en omega-3" },
    ],
  },
  {
    title: "Glucides",
    caption: "Ajoute une seule base ou combine plusieurs options.",
    items: [
      { id: "rice", name: "Riz", group: "Glucides", image: ingredientImages.rice, grams: 150, step: 50, max: 300, note: "Texture legere" },
      { id: "potato", name: "Pommes de terre", group: "Glucides", image: ingredientImages.potato, grams: 100, step: 50, max: 300, note: "Comfort food propre" },
      { id: "sweet-potato", name: "Patate douce", group: "Glucides", image: ingredientImages.sweetPotato, grams: 100, step: 50, max: 300, note: "Douce et nutritive" },
    ],
  },
  {
    title: "Legumes & extras",
    caption: "Garde seulement les accompagnements utiles a ton assiette.",
    items: [
      { id: "broccoli", name: "Brocoli", group: "Legumes", image: ingredientImages.broccoli, grams: 100, step: 50, max: 250, note: "Croquant et fibre" },
      { id: "mixed-veg", name: "Legumes mixes", group: "Legumes", image: ingredientImages.mixedVeg, grams: 100, step: 50, max: 250, note: "Couleurs et micronutrients" },
      { id: "sauce", name: "Sauce maison", group: "Sauces", image: ingredientImages.sauce, grams: 50, step: 50, max: 150, note: "La touche finale" },
    ],
  },
];

const nutrientMap: Record<string, { protein: number; carbs: number; fat: number; kcal: number }> = {
  chicken: { protein: 31, carbs: 0, fat: 3.6, kcal: 165 },
  beef: { protein: 26, carbs: 0, fat: 12, kcal: 217 },
  salmon: { protein: 25, carbs: 0, fat: 13, kcal: 208 },
  rice: { protein: 2.7, carbs: 28, fat: 0.3, kcal: 130 },
  potato: { protein: 2, carbs: 17, fat: 0.1, kcal: 77 },
  "sweet-potato": { protein: 1.6, carbs: 20, fat: 0.1, kcal: 86 },
  broccoli: { protein: 2.8, carbs: 7, fat: 0.4, kcal: 35 },
  "mixed-veg": { protein: 1.8, carbs: 8, fat: 0.3, kcal: 42 },
  sauce: { protein: 0.8, carbs: 6, fat: 4, kcal: 60 },
};

const defaults = ingredientGroups.flatMap((group) => group.items).reduce<Record<string, number>>((acc, item) => {
  acc[item.id] = item.grams;
  return acc;
}, {});

export function CustomOrder() {
  const { ref } = useInView<HTMLDivElement>();
  const { addItem } = useCart();
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [gramsById, setGramsById] = useState<Record<string, number>>(defaults);

  const allItems = ingredientGroups.flatMap((group) => group.items);
  const activeItems = allItems.filter((item) => selectedIds.includes(item.id));
  const totalGrams = activeItems.reduce((sum, item) => sum + gramsById[item.id], 0);
  const estimatedProtein = activeItems.reduce(
    (sum, item) => sum + nutrientMap[item.id].protein * (gramsById[item.id] / 100),
    0
  );
  const estimatedCarbs = activeItems.reduce(
    (sum, item) => sum + nutrientMap[item.id].carbs * (gramsById[item.id] / 100),
    0
  );
  const estimatedFat = activeItems.reduce((sum, item) => sum + nutrientMap[item.id].fat * (gramsById[item.id] / 100), 0);
  const estimatedCalories = activeItems.reduce(
    (sum, item) => sum + nutrientMap[item.id].kcal * (gramsById[item.id] / 100),
    0
  );

  const toggleIngredient = (item: Ingredient) => {
    const isSelected = selectedIds.includes(item.id);

    if (isSelected) {
      setSelectedIds((current) => current.filter((id) => id !== item.id));
      return;
    }

    setSelectedIds((current) => [...current, item.id]);
    setGramsById((current) => ({
      ...current,
      [item.id]: current[item.id] || item.grams,
    }));
  };

  const resetOrder = () => {
    setSelectedIds([]);
    setGramsById(defaults);
  };

  const addCustomPlateToCart = () => {
    if (activeItems.length === 0) return;

    const composition = activeItems.map((item) => `${item.name} ${gramsById[item.id]}g`);

    addItem({
      key: `custom:${composition.join("|")}`,
      title: "Customized order",
      subtitle: `${totalGrams} g · ${Math.round(estimatedCalories)} kcal`,
      details: composition,
      image: activeItems[0]?.image,
    });
  };

  return (
    <section
      id="custom-order"
      ref={ref}
      className="relative overflow-hidden bg-background py-24 lg:py-32"
    >
      <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-surface to-transparent" aria-hidden />

      <div className="mx-auto max-w-[1240px] px-6 lg:px-10">
        <div className="relative overflow-hidden rounded-[28px] border hairline bg-surface p-6 shadow-sm sm:p-8 lg:p-10">
          <div className="absolute inset-0 dot-grid opacity-40" aria-hidden />

          <div className="relative">
            <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_240px] lg:items-start">
              <div>
                <div className="micro-label">Customized order</div>
                <h2 className="mt-4 max-w-[11ch] text-[clamp(34px,4.8vw,62px)] leading-[0.94] font-serif text-balance">
                  Compose ton assiette au gramme pres.
                </h2>
                <p className="mt-4 max-w-[58ch] text-[15px] leading-7 text-muted-foreground text-pretty">
                  1) Choisis les ingredients que tu veux dans chaque section.
                  2) Regle uniquement les grammes des elements ajoutes.
                  3) Verifie le resume et commande quand tu es pret.
                </p>
              </div>
            </div>

            <div className="mt-8 grid gap-3 sm:grid-cols-3">
              <InfoPill label="Etape 1" value="Choisir" />
              <InfoPill label="Etape 2" value="Regler grammes" />
              <InfoPill label="Total" value={`${totalGrams} g`} />
            </div>

            <div className="mt-8 rounded-[24px] border hairline bg-background/78 p-4 sm:p-5">
              <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
                <div>
                  <h3 className="font-serif text-2xl">Choisis seulement ce que tu veux</h3>
                  <p className="text-sm text-muted-foreground">
                    Ajoute un ingredient, puis regle sa quantite. Rien n&apos;est impose par defaut.
                  </p>
                </div>
                <div className="flex flex-wrap gap-2">
                  <span className="chip !bg-transparent">Etape 1: ajouter</span>
                  <span className="chip !bg-transparent">Etape 2: regler les grammes</span>
                </div>
              </div>
            </div>

            <div className="mt-8 space-y-6">
              {ingredientGroups.map((group) => (
                <div key={group.title} className="rounded-[24px] border hairline bg-background/78 p-4 sm:p-5">
                  <div className="mb-4 flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
                    <div>
                      <h3 className="font-serif text-2xl">{group.title}</h3>
                      <p className="text-sm text-muted-foreground">{group.caption}</p>
                    </div>
                    <span className="chip w-fit !bg-transparent">{group.items.length} options</span>
                  </div>

                  <div className="grid gap-3">
                    {group.items.map((item) => {
                      const isSelected = selectedIds.includes(item.id);
                      const grams = gramsById[item.id];
                      const percentage = (grams / item.max) * 100;

                      return (
                        <div
                          key={item.id}
                          className={`group rounded-[22px] border p-4 transition-all duration-300 ${
                            isSelected
                              ? "border-primary/25 bg-primary/6 shadow-[0_18px_45px_-28px_rgba(0,0,0,0.35)]"
                              : "hairline bg-surface/70 hover:-translate-y-1"
                          }`}
                        >
                          <div className="flex flex-col gap-4">
                            <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between lg:gap-5">
                              <div className="flex items-start gap-3 lg:min-w-0 lg:flex-1">
                                <div className="h-16 w-16 shrink-0 overflow-hidden rounded-2xl border hairline bg-background shadow-sm">
                                  <img src={item.image} alt={item.name} loading="lazy" className="h-full w-full object-cover" />
                                </div>
                                <div className="min-w-0">
                                  <div className="flex flex-wrap items-center gap-2">
                                    <span className="text-base font-medium">{item.name}</span>
                                    <span className="chip !bg-background/70">{item.group}</span>
                                  </div>
                                  <p className="mt-1 text-sm text-muted-foreground">{item.note}</p>
                                </div>
                              </div>

                              <button
                                type="button"
                                onClick={() => toggleIngredient(item)}
                                className={`inline-flex items-center justify-center gap-2 rounded-full border px-4 py-2 text-sm transition-colors ${
                                  isSelected
                                    ? "border-primary bg-primary text-primary-foreground"
                                    : "hairline bg-background text-foreground hover:bg-muted"
                                }`}
                              >
                                {isSelected ? <X className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                                {isSelected ? "Retirer" : "Ajouter"}
                              </button>
                            </div>

                            {isSelected ? (
                              <div className="rounded-[20px] border hairline bg-background/78 p-4">
                                <div className="mb-2 flex items-center justify-between gap-3">
                                  <span className="micro-label !text-[10px]">Quantite selectionnee</span>
                                  <span className="rounded-full bg-primary px-3 py-1 font-mono text-xs text-primary-foreground">
                                    {grams} g
                                  </span>
                                </div>

                                <div className="relative">
                                  <div
                                    className="pointer-events-none absolute left-0 top-1/2 h-2 -translate-y-1/2 rounded-full bg-primary/20"
                                    style={{ width: `${percentage}%` }}
                                    aria-hidden
                                  />
                                  <input
                                    type="range"
                                    min={item.step}
                                    max={item.max}
                                    step={item.step}
                                    value={grams}
                                    onChange={(event) =>
                                      setGramsById((current) => ({
                                        ...current,
                                        [item.id]: Number(event.target.value),
                                      }))
                                    }
                                    className="custom-range"
                                    aria-label={`${item.name} en grammes`}
                                  />
                                </div>

                                <div className="mt-2 flex items-center justify-between text-xs text-muted-foreground">
                                  <span>{item.step} g</span>
                                  <span>{item.max} g</span>
                                </div>
                              </div>
                            ) : (
                              <div className="rounded-[20px] border border-dashed hairline bg-background/45 p-4 text-sm text-muted-foreground">
                                Cet ingredient n&apos;est pas dans l&apos;assiette. Clique sur <strong>Ajouter</strong> pour
                                choisir ses grammes.
                              </div>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-8 overflow-hidden rounded-[28px] border border-primary/20 bg-primary text-primary-foreground shadow-[0_28px_80px_-32px_rgba(0,0,0,0.42)]">
          <div className="bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.18),transparent_48%)] p-6 sm:p-8 lg:p-10">
            <div className="micro-label !text-primary-foreground/70">Apercu commande</div>
            <div className="mt-4 grid gap-8 lg:grid-cols-[0.92fr_1.08fr] lg:items-start">
              <div>
                <h3 className="max-w-[12ch] font-serif text-[clamp(28px,3.5vw,46px)] leading-[0.96]">
                  Une assiette faite pour chaque objectif.
                </h3>
                <p className="mt-4 max-w-[42ch] text-sm leading-7 text-primary-foreground/82">
                  Resume instantane pour aider le client a visualiser sa composition avant validation.
                </p>

                <div className="mt-8 grid grid-cols-2 gap-3">
                  <SummaryCard label="Total" value={`${totalGrams} g`} />
                  <SummaryCard label="Calories" value={`${Math.round(estimatedCalories)} kcal`} />
                  <SummaryCard label="Proteines" value={`${Math.round(estimatedProtein)} g`} />
                  <SummaryCard label="Glucides" value={`${Math.round(estimatedCarbs)} g`} />
                </div>

                <div className="mt-3">
                  <SummaryCard label="Lipides" value={`${Math.round(estimatedFat)} g`} fullWidth />
                </div>
              </div>

              <div className="rounded-[24px] border border-white/15 bg-black/10 p-5 backdrop-blur-sm">
                <div className="flex items-center justify-between gap-3">
                  <span className="micro-label !text-primary-foreground/70">Ta composition</span>
                  <span className="chip !border-white/20 !bg-white/8 !text-primary-foreground">
                    {activeItems.length} lignes
                  </span>
                </div>

                {activeItems.length > 0 ? (
                  <div className="mt-4 space-y-3">
                    {activeItems.map((item) => (
                      <div
                        key={item.id}
                        className="flex items-center justify-between gap-4 border-b border-white/10 pb-3 text-sm last:border-b-0 last:pb-0"
                      >
                        <span className="text-primary-foreground/82">{item.name}</span>
                        <span className="font-mono text-primary-foreground">{gramsById[item.id]} g</span>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="mt-4 rounded-[20px] border border-dashed border-white/20 bg-white/5 p-4 text-sm text-primary-foreground/78">
                    Aucun ingredient ajoute pour le moment. Selectionne une option plus haut et on mettra le resume a
                    jour automatiquement.
                  </div>
                )}

                <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                  {activeItems.length > 0 && (
                    <button
                      type="button"
                      onClick={resetOrder}
                      className="ghost-btn justify-center border-red-500 bg-red-600 text-white hover:!bg-red-700 hover:!text-white dark:border-red-400 dark:bg-red-500 dark:hover:!bg-red-400"
                    >
                      Annuler
                    </button>
                  )}
                  {activeItems.length > 0 && (
                    <button
                      type="button"
                      onClick={addCustomPlateToCart}
                      className="ghost-btn justify-center border-white/25 text-primary-foreground hover:!bg-white/10 hover:!text-black dark:hover:!bg-white/10 dark:hover:!text-black"
                    >
                      Commander
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function InfoPill({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-[20px] border hairline bg-background/80 p-4">
      <p className="micro-label">{label}</p>
      <p className="mt-2 text-lg font-medium">{value}</p>
    </div>
  );
}

function SummaryCard({ label, value, fullWidth = false }: { label: string; value: string; fullWidth?: boolean }) {
  return (
    <div className={`rounded-[20px] border border-white/15 bg-white/8 p-4 ${fullWidth ? "w-full" : ""}`}>
      <p className="micro-label !text-primary-foreground/70">{label}</p>
      <p className="mt-2 text-xl font-medium">{value}</p>
    </div>
  );
}
