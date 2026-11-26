import { useEffect, useRef, useState } from "react";
import { Plus, Check, ChevronLeft, ChevronRight, ShoppingBag, Star } from "lucide-react";
import { useInView } from "./use-count-up";
import { useCart } from "@/components/cart-provider";

// Static image imports
import proteins_poulet_grille from "@/assets/CustomizedMenu/proteins_poulet_grille.png";
import proteins_boeuf_maigre from "@/assets/CustomizedMenu/proteins_boeuf_maigre.png";
import proteins_saumon_grille from "@/assets/CustomizedMenu/proteins_saumon_grille.png";
import proteins_crevettes_grillees from "@/assets/CustomizedMenu/proteins_crevettes_grillees.png";
import proteins_falafel_tofu from "@/assets/CustomizedMenu/proteins_falafel_tofu.png";

import glucides_riz_basmati from "@/assets/CustomizedMenu/glucides_riz_basmati.png";
import glucides_riz_complet from "@/assets/CustomizedMenu/glucides_riz_complet.png";
import glucides_patate_douce from "@/assets/CustomizedMenu/glucides_patate_douce.png";
import glucides_pates_completes from "@/assets/CustomizedMenu/glucides_pates_completes.png";
import glucides_quinoa from "@/assets/CustomizedMenu/glucides_quinoa.png";

import legumes_brocoli from "@/assets/CustomizedMenu/legumes_brocoli.png";
import legumes_haricots_verts from "@/assets/CustomizedMenu/legumes_haricots_verts.png";
import legumes_courgettes from "@/assets/CustomizedMenu/legumes_courgettes.png";
import legumes_carottes from "@/assets/CustomizedMenu/legumes_carottes.png";
import legumes_salade_verte from "@/assets/CustomizedMenu/legumes_salade_verte.png";
import legumes_epinards from "@/assets/CustomizedMenu/legumes_epinards.png";

type ProteinItem = {
  id: string;
  name: string;
  price: number;
  image: string;
  badge?: string;
};

type GlucideItem = {
  id: string;
  name: string;
  extraPrice: number;
  image?: string;
};

type VegItem = {
  id: string;
  name: string;
  image: string;
};

type SauceItem = {
  id: string;
  name: string;
  color: string;
};

type ToppingItem = {
  id: string;
  name: string;
  price: number;
};

const proteins: ProteinItem[] = [
  { id: "poulet", name: "Poulet Grillé", price: 59, image: proteins_poulet_grille },
  { id: "boeuf", name: "Bœuf Maigre", price: 65, image: proteins_boeuf_maigre },
  { id: "saumon", name: "Saumon Grillé", price: 83, image: proteins_saumon_grille },
  { id: "crevettes", name: "Crevettes Grillées", price: 79, image: proteins_crevettes_grillees },
  { id: "vegetarien", name: "Option Végétarienne (falafels ou tofu)", price: 49, image: proteins_falafel_tofu }
];

const glucides: GlucideItem[] = [
  { id: "basmati", name: "Riz Basmati", extraPrice: 0, image: glucides_riz_basmati },
  { id: "complet", name: "Riz Complet", extraPrice: 0, image: glucides_riz_complet },
  { id: "patate", name: "Patate Douce", extraPrice: 0, image: glucides_patate_douce },
  { id: "pates", name: "Pâtes Complètes", extraPrice: 0, image: glucides_pates_completes },
  { id: "quinoa", name: "Quinoa", extraPrice: 5, image: glucides_quinoa },
  { id: "no_glucide", name: "Légumes Uniquement (sans glucides)", extraPrice: 0, image: legumes_salade_verte }
];

const legumes: VegItem[] = [
  { id: "brocoli", name: "Brocoli", image: legumes_brocoli },
  { id: "haricots", name: "Haricots Verts", image: legumes_haricots_verts },
  { id: "courgettes", name: "Courgettes", image: legumes_courgettes },
  { id: "carottes", name: "Carottes", image: legumes_carottes },
  { id: "salade", name: "Salade Verte", image: legumes_salade_verte },
  { id: "epinards", name: "Épinards", image: legumes_epinards }
];

const sauces: SauceItem[] = [
  { id: "no_sauce", name: "Sans sauce", color: "bg-zinc-100 text-zinc-700 dark:bg-zinc-800/60 dark:text-zinc-200 border-zinc-200 dark:border-zinc-700/50" },
  { id: "ail_citron", name: "Yaourt Ail-Citron", color: "bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300 border-blue-200 dark:border-blue-900/40" },
  { id: "moutarde_miel", name: "Moutarde Miel Légère", color: "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-300 border-yellow-200 dark:border-yellow-900/40" },
  { id: "bbq", name: "Sauce Barbecue Légère", color: "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-300 border-red-200 dark:border-red-900/40" },
  { id: "curry", name: "Sauce Curry Légère", color: "bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-300 border-amber-200 dark:border-amber-900/40" },
  { id: "fromage_blanc", name: "Sauce Fromage Blanc Herbes", color: "bg-emerald-100 text-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-300 border-emerald-200 dark:border-emerald-900/40" }
];

const toppings: ToppingItem[] = [
  { id: "avocat", name: "Avocat", price: 8 },
  { id: "oeuf_dur", name: "Œuf Dur", price: 5 },
  { id: "feta", name: "Fromage Feta", price: 7 },
  { id: "noix_amandes", name: "Noix / Amandes", price: 6 },
  { id: "houmous", name: "Houmous", price: 6 }
];

const gramOptions = [50, 100, 150, 200, 250, 300] as const;

const steps = [
  { id: 1, label: "Protéine", title: "Choisis ta Protéine (1 incluse)" },
  { id: 2, label: "Glucide", title: "Choisis ton Glucide (1 inclus)" },
  { id: 3, label: "Légumes", title: "Choisis tes Légumes (2 inclus, +6 DH au-delà)" },
  { id: 4, label: "Sauce & Toppings", title: "Choisis ta Sauce & Toppings" }
] as const;

export function CustomOrder() {
  const { ref } = useInView<HTMLDivElement>();
  const { addItem } = useCart();
  const wizardTopRef = useRef<HTMLDivElement>(null);

  // Step wizard state
  const [step, setStep] = useState<number>(1);

  // Selections state
  const [selectedProtein, setSelectedProtein] = useState<ProteinItem | null>(null);
  const [proteinGrams, setProteinGrams] = useState<number>(100);
  const [selectedGlucide, setSelectedGlucide] = useState<GlucideItem | null>(null);
  const [glucideGrams, setGlucideGrams] = useState<number>(100);
  const [selectedLegumes, setSelectedLegumes] = useState<VegItem[]>([]);
  const [selectedSauces, setSelectedSauces] = useState<SauceItem[]>([]);
  const [selectedToppings, setSelectedToppings] = useState<ToppingItem[]>([]);

  // Mobile drawer state
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    wizardTopRef.current?.scrollIntoView({
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
      block: "start",
    });
  }, [step]);

  // Validation per step
  const isStepValid = (currentStep: number) => {
    if (currentStep === 1) return selectedProtein !== null;
    if (currentStep === 2) return selectedGlucide !== null;
    if (currentStep === 3) return true; // Légumes are optional or max 2, but 0 is okay
    if (currentStep === 4) return selectedSauces.length > 0;
    return false;
  };

  // Selection toggle logic
  const handleSelectProtein = (protein: ProteinItem) => {
    setSelectedProtein(protein);
    setProteinGrams(100);
  };

  const handleSelectGlucide = (glucide: GlucideItem) => {
    setSelectedGlucide(glucide);
    setGlucideGrams(100);
  };

  const handleToggleLegume = (legume: VegItem) => {
    setSelectedLegumes((current) => {
      const isSelected = current.some((item) => item.id === legume.id);
      if (isSelected) {
        return current.filter((item) => item.id !== legume.id);
      }
      return [...current, legume];
    });
  };

  const handleSelectSauce = (sauce: SauceItem) => {
    setSelectedSauces((current) => {
      const isSelected = current.some((item) => item.id === sauce.id);

      if (sauce.id === "no_sauce") {
        return isSelected ? [] : [sauce];
      }

      const withoutNoSauce = current.filter((item) => item.id !== "no_sauce");

      if (isSelected) {
        return withoutNoSauce.filter((item) => item.id !== sauce.id);
      }

      return [...withoutNoSauce, sauce];
    });
  };

  const handleToggleTopping = (topping: ToppingItem) => {
    setSelectedToppings((current) => {
      const isSelected = current.some((item) => item.id === topping.id);
      if (isSelected) {
        return current.filter((item) => item.id !== topping.id);
      }
      return [...current, topping];
    });
  };

  // Calculations
  const proteinPrice = selectedProtein ? Math.round((selectedProtein.price * proteinGrams) / 100) : 0;
  const glucideExtra = selectedGlucide ? Math.round((selectedGlucide.extraPrice * glucideGrams) / 100) : 0;
  const selectedLegumeCount = selectedLegumes.length;
  const legumeExtra = Math.max(0, selectedLegumeCount - 2) * 6;
  const selectedSauceCount = selectedSauces.filter((sauce) => sauce.id !== "no_sauce").length;
  const sauceExtra = Math.max(0, selectedSauceCount - 2) * 6;
  const toppingsTotal = selectedToppings.reduce((sum, top) => sum + top.price, 0);
  const totalPrice = proteinPrice + glucideExtra + legumeExtra + sauceExtra + toppingsTotal;

  const resetSelections = () => {
    setSelectedProtein(null);
    setProteinGrams(100);
    setSelectedGlucide(null);
    setGlucideGrams(100);
    setSelectedLegumes([]);
    setSelectedSauces([]);
    setSelectedToppings([]);
    setStep(1);
    setDrawerOpen(false);
  };

  const handleAddToCart = () => {
    if (!selectedProtein || !selectedGlucide || selectedSauces.length === 0) return;

    const sauceNames = selectedSauces.map((sauce) => sauce.name);

    const details = [
      `Protéine : ${selectedProtein.name} (${proteinGrams}g${proteinPrice > 0 ? `, ${proteinPrice} DH` : ""})`,
      `Glucide : ${selectedGlucide.name} (${glucideGrams}g${glucideExtra > 0 ? `, +${glucideExtra} DH` : ""})`,
      `Légumes : ${selectedLegumes.map((l) => l.name).join(", ") || "Aucun"}${legumeExtra > 0 ? ` (+${legumeExtra} DH)` : ""}`,
      `Sauces : ${sauceNames.join(", ")}${sauceExtra > 0 ? ` (+${sauceExtra} DH)` : ""}`,
    ];

    if (selectedToppings.length > 0) {
      details.push(`Extras : ${selectedToppings.map((t) => `${t.name} (+${t.price} DH)`).join(", ")}`);
    }

    addItem({
      key: `custom:${Date.now()}`,
      title: "Assiette sur Mesure",
      subtitle: `${selectedProtein.name} ${proteinGrams}g & ${selectedGlucide.name} ${glucideGrams}g`,
      details,
      price: totalPrice,
      image: selectedProtein.image,
    });

    // Reset wizard
    resetSelections();
  };

  return (
    <section id="custom-order" ref={ref} className="relative overflow-hidden bg-background py-24 pb-40 lg:py-32">
      <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-surface to-transparent" aria-hidden />

      <div className="mx-auto max-w-[1240px] px-6 lg:px-10">
        <div ref={wizardTopRef} className="relative overflow-hidden rounded-[28px] border hairline bg-surface p-6 shadow-sm sm:p-8 lg:p-10">
          <div className="absolute inset-0 dot-grid opacity-40" aria-hidden />

          <div className="relative">
            <div className="mb-10 text-left">
              <div className="micro-label">Section 2</div>
              <h2 className="mt-4 text-[clamp(34px,4.8vw,62px)] leading-[0.94] font-serif text-balance">
                Compose ton assiette au gramme près
              </h2>
              <p className="mt-4 max-w-[58ch] text-[15px] leading-7 text-muted-foreground text-pretty">
                Personnalise ton repas selon tes besoins. Choisis tes sources de protéines, glucides, légumes et sauces légères.
              </p>
            </div>

            {/* Main Layout Grid */}
            <div className="grid gap-8 lg:grid-cols-[1fr_360px] lg:items-start">
              {/* Wizard Steps Column */}
              <div className="rounded-[24px] border hairline bg-background/78 p-5 sm:p-6 shadow-sm">
                {/* Step Indicator Progress Bar */}
                <div className="mb-10">
                  <div className="flex items-center justify-between gap-2">
                    {steps.map((s) => {
                      const isCompleted = step > s.id;
                      const isActive = step === s.id;
                      return (
                        <button
                          key={s.id}
                          onClick={() => {
                            // Allow navigating to previously completed steps or next valid step
                            if (s.id < step || isStepValid(s.id - 1) || s.id === 1) {
                              setStep(s.id);
                            }
                          }}
                          className="flex flex-col items-center flex-1 last:flex-none focus:outline-none group"
                        >
                          <div className="flex items-center w-full">
                            <div
                              className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border text-xs font-semibold transition-all duration-300 ${isCompleted
                                ? "bg-primary text-primary-foreground border-primary"
                                : isActive
                                  ? "border-primary bg-background text-primary font-bold ring-4 ring-primary/10"
                                  : "border-hairline bg-background text-muted-foreground group-hover:border-primary/55"
                                }`}
                            >
                              {isCompleted ? <Check className="h-4 w-4" /> : s.id}
                            </div>
                            {s.id < 4 && (
                              <div
                                className={`h-0.5 flex-1 mx-2 transition-colors duration-300 ${step > s.id ? "bg-primary" : "bg-border"
                                  }`}
                              />
                            )}
                          </div>
                          <span
                            className={`mt-2.5 text-[10px] sm:text-xs font-medium transition-colors ${isActive ? "text-foreground font-semibold" : "text-muted-foreground"
                              }`}
                          >
                            {s.label}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                  <div className="mt-6 border-t hairline pt-4 text-center">
                    <span className="inline-block rounded-full bg-primary/10 px-3 py-1 font-mono text-[11px] font-bold text-primary">
                      Étape {step} de 4
                    </span>
                    <h3 className="mt-2 font-serif text-xl sm:text-2xl font-semibold">
                      {steps[step - 1].title}
                    </h3>
                  </div>
                </div>

                {/* Step Content Area with smooth fade-in */}
                <div key={step} className="min-h-[300px] animate-in fade-in duration-300">
                  {/* STEP 1: Proteins */}
                  {step === 1 && (
                    <>
                    <div className="grid gap-4 sm:grid-cols-2">
                      {proteins.map((p) => {
                        const isSelected = selectedProtein?.id === p.id;
                        return (
                          <div
                            key={p.id}
                            onClick={() => handleSelectProtein(p)}
                            className={`group relative flex flex-col overflow-hidden rounded-2xl border cursor-pointer transition-all duration-300 ${isSelected
                              ? "border-primary bg-primary/5 shadow-md ring-1 ring-primary"
                              : "border-hairline bg-surface/40 hover:-translate-y-0.5 hover:bg-surface"
                              }`}
                          >
                            <div className="relative aspect-[16/10] w-full overflow-hidden bg-muted">
                              <img
                                src={p.image}
                                alt={p.name}
                                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-103"
                              />
                              {isSelected && (
                                <div className="absolute inset-0 bg-primary/10 backdrop-blur-[1px]" />
                              )}
                              {isSelected && (
                                <span className="absolute top-3 right-3 flex h-6 w-6 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-md">
                                  <Check className="h-3.5 w-3.5" />
                                </span>
                              )}
                            </div>
                            <div className="flex flex-1 items-center justify-between p-4 bg-background gap-2">
                              <div className="flex items-center gap-2 min-w-0">
                                <span className="font-semibold text-sm sm:text-base truncate">{p.name}</span>
                                {p.badge && (
                                  <span className="inline-flex items-center gap-1 shrink-0 rounded-full bg-amber-100 dark:bg-amber-900/30 border border-amber-200 dark:border-amber-900/40 px-2 py-0.5 text-[10px] font-semibold text-amber-700 dark:text-amber-300">
                                    <Star className="h-2.5 w-2.5" />
                                    {p.badge}
                                  </span>
                                )}
                              </div>
                              <span className="font-mono text-sm font-bold text-primary shrink-0">{p.price} DH</span>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                    {selectedProtein && (
                      <div className="mt-4 rounded-2xl border border-primary/15 bg-primary/5 p-4">
                        <div className="mb-3 flex items-center justify-between gap-3">
                          <div>
                            <p className="text-[10px] uppercase tracking-wider text-muted-foreground leading-none">Grammes de la protéine</p>
                            <h4 className="mt-1 font-semibold text-sm">{selectedProtein.name}</h4>
                          </div>
                          <span className="font-mono text-sm font-bold text-primary">{proteinPrice} DH</span>
                        </div>
                        <input
                          type="range"
                          min={50}
                          max={300}
                          step={50}
                          value={proteinGrams}
                          onChange={(event) => setProteinGrams(Number(event.target.value))}
                          className="w-full accent-primary"
                        />
                        <div className="mt-2 flex items-center justify-between text-[11px] text-muted-foreground font-mono">
                          {gramOptions.map((gram) => (
                            <span key={gram}>{gram}g</span>
                          ))}
                        </div>
                      </div>
                    )}
                    </>
                  )}

                  {/* STEP 2: Glucides */}
                  {step === 2 && (
                    <>
                    <div className="grid gap-4 sm:grid-cols-2">
                      {glucides.map((g) => {
                        const isSelected = selectedGlucide?.id === g.id;
                        return (
                          <div
                            key={g.id}
                            onClick={() => handleSelectGlucide(g)}
                            className={`group relative flex flex-col overflow-hidden rounded-2xl border cursor-pointer transition-all duration-300 ${isSelected
                              ? "border-primary bg-primary/5 shadow-md ring-1 ring-primary"
                              : "border-hairline bg-surface/40 hover:-translate-y-0.5 hover:bg-surface"
                              }`}
                          >
                            {g.image ? (
                              <div className="relative aspect-[16/10] w-full overflow-hidden bg-muted">
                                <img
                                  src={g.image}
                                  alt={g.name}
                                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-103"
                                />
                                {isSelected && (
                                  <div className="absolute inset-0 bg-primary/10 backdrop-blur-[1px]" />
                                )}
                                {isSelected && (
                                  <span className="absolute top-3 right-3 flex h-6 w-6 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-md">
                                    <Check className="h-3.5 w-3.5" />
                                  </span>
                                )}
                              </div>
                            ) : (
                              <div className="relative aspect-[16/10] w-full flex items-center justify-center bg-muted/30">
                                <span className="text-muted-foreground text-xs font-mono uppercase tracking-wider">Sans glucide</span>
                                {isSelected && (
                                  <span className="absolute top-3 right-3 flex h-6 w-6 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-md">
                                    <Check className="h-3.5 w-3.5" />
                                  </span>
                                )}
                              </div>
                            )}
                            <div className="flex flex-1 items-center justify-between p-4 bg-background">
                              <span className="font-semibold text-sm sm:text-base">{g.name}</span>
                              <span className="font-mono text-sm font-bold text-primary">
                                {g.extraPrice === 0 ? "Inclus" : `+${g.extraPrice} DH`}
                              </span>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                    {selectedGlucide && (
                      <div className="mt-4 rounded-2xl border border-primary/15 bg-primary/5 p-4">
                        <div className="mb-3 flex items-center justify-between gap-3">
                          <div>
                            <p className="text-[10px] uppercase tracking-wider text-muted-foreground leading-none">Grammes du glucide</p>
                            <h4 className="mt-1 font-semibold text-sm">{selectedGlucide.name}</h4>
                          </div>
                          <span className="font-mono text-sm font-bold text-primary">
                            {selectedGlucide.extraPrice === 0 ? "Inclus" : `+${Math.round((selectedGlucide.extraPrice * glucideGrams) / 100)} DH`}
                          </span>
                        </div>
                        <input
                          type="range"
                          min={50}
                          max={300}
                          step={50}
                          value={glucideGrams}
                          onChange={(event) => setGlucideGrams(Number(event.target.value))}
                          className="w-full accent-primary"
                        />
                        <div className="mt-2 flex items-center justify-between text-[11px] text-muted-foreground font-mono">
                          {gramOptions.map((gram) => (
                            <span key={gram}>{gram}g</span>
                          ))}
                        </div>
                      </div>
                    )}
                    </>
                  )}

                  {/* STEP 3: Légumes */}
                  {step === 3 && (
                    <div>
                      <div className="mb-4 flex items-center justify-between">
                        <span className="text-xs text-muted-foreground">Selectionne tes accompagnements. Les 2 premiers sont inclus, puis +6 DH par légume supplémentaire.</span>
                        <span className="font-mono text-xs font-bold text-primary bg-primary/10 px-2 py-0.5 rounded-full">
                          {selectedLegumeCount} choisis
                        </span>
                      </div>
                      <div className="grid gap-4 sm:grid-cols-2">
                        {legumes.map((l) => {
                          const isSelected = selectedLegumes.some((item) => item.id === l.id);
                          return (
                            <div
                              key={l.id}
                              onClick={() => handleToggleLegume(l)}
                              className={`group relative flex flex-col overflow-hidden rounded-2xl border cursor-pointer transition-all duration-300 ${isSelected
                                ? "border-primary bg-primary/5 shadow-md ring-1 ring-primary"
                                : "border-hairline bg-surface/40 hover:-translate-y-0.5 hover:bg-surface"
                                }`}
                            >
                              <div className="relative aspect-[16/10] w-full overflow-hidden bg-muted">
                                <img
                                  src={l.image}
                                  alt={l.name}
                                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-103"
                                />
                                {isSelected && (
                                  <div className="absolute inset-0 bg-primary/10 backdrop-blur-[1px]" />
                                )}
                                {isSelected && (
                                  <span className="absolute top-3 right-3 flex h-6 w-6 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-md">
                                    <Check className="h-3.5 w-3.5" />
                                  </span>
                                )}
                              </div>
                              <div className="flex flex-1 items-center justify-between p-4 bg-background">
                                <span className="font-semibold text-sm sm:text-base">{l.name}</span>
                                <span className="font-mono text-xs text-muted-foreground uppercase tracking-wider">
                                  {isSelected && selectedLegumeCount > 2 ? "+6 DH au-delà de 2" : "Inclus"}
                                </span>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  {/* STEP 4: Sauces & Toppings */}
                  {step === 4 && (
                    <div className="space-y-8">
                      {/* Sauce selection */}
                      <div>
                        <div className="mb-3 flex items-center justify-between gap-3">
                          <h4 className="font-serif text-lg font-bold">Sauces Légères (2 incluses)</h4>
                          <span className="rounded-full bg-primary/10 px-2.5 py-1 font-mono text-[11px] font-bold text-primary">
                            {selectedSauceCount} choisie{selectedSauceCount > 1 ? "s" : ""}
                          </span>
                        </div>
                        <p className="mb-3 text-xs text-muted-foreground">
                          Les 2 premières sauces sont incluses. Chaque sauce supplémentaire coûte 6 DH.
                        </p>
                        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 xl:grid-cols-3">
                          {sauces.map((s) => {
                            const isSelected = selectedSauces.some((item) => item.id === s.id);
                            return (
                              <div
                                key={s.id}
                                onClick={() => handleSelectSauce(s)}
                                className={`relative flex min-h-[58px] items-center justify-between rounded-xl border p-3.5 cursor-pointer transition-all duration-300 ${isSelected
                                  ? "border-primary bg-primary/5 ring-1 ring-primary"
                                  : "border-hairline bg-surface/30 hover:bg-surface"
                                  }`}
                              >
                                <span className={`inline-block max-w-[calc(100%-2rem)] truncate px-3 py-1 rounded-full text-xs font-semibold border ${s.color}`}>
                                  {s.name}
                                </span>
                                <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                                  {isSelected ? <Check className="h-3 w-3" /> : <Plus className="h-3 w-3" />}
                                </span>
                              </div>
                            );
                          })}
                        </div>
                      </div>

                      {/* Extra toppings */}
                      <div className="border-t hairline pt-6">
                        <h4 className="font-serif text-lg font-bold mb-3">Toppings Supplémentaires (Optionnels)</h4>
                        <div className="grid gap-3 sm:grid-cols-2">
                          {toppings.map((t) => {
                            const isSelected = selectedToppings.some((item) => item.id === t.id);
                            return (
                              <div
                                key={t.id}
                                onClick={() => handleToggleTopping(t)}
                                className={`flex items-center justify-between rounded-xl border p-4 cursor-pointer transition-all duration-300 ${isSelected
                                  ? "border-primary bg-primary/5 ring-1 ring-primary"
                                  : "border-hairline bg-surface/30 hover:bg-surface"
                                  }`}
                              >
                                <div className="flex flex-col">
                                  <span className="font-semibold text-sm">{t.name}</span>
                                  <span className="font-mono text-xs text-primary font-bold">+{t.price} DH</span>
                                </div>
                                <div
                                  className={`flex h-6 w-6 items-center justify-center rounded-full border transition-all ${isSelected
                                    ? "bg-primary border-primary text-primary-foreground"
                                    : "border-hairline bg-background text-transparent"
                                    }`}
                                >
                                  <Check className="h-3.5 w-3.5" />
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                {/* Navigation Buttons */}
                <div className="mt-10 flex items-center justify-between border-t hairline pt-5">
                  <button
                    type="button"
                    onClick={() => setStep((current) => Math.max(1, current - 1))}
                    disabled={step === 1}
                    className="ghost-btn justify-center border-hairline hover:bg-muted text-foreground disabled:opacity-30 disabled:pointer-events-none !py-2.5 !px-5"
                  >
                    <ChevronLeft className="h-4 w-4" />
                    Précédent
                  </button>

                  {step < 4 ? (
                    <button
                      type="button"
                      onClick={() => setStep((current) => Math.min(4, current + 1))}
                      disabled={!isStepValid(step)}
                      className="ghost-btn justify-center bg-primary text-primary-foreground border-primary disabled:opacity-40 disabled:pointer-events-none !py-2.5 !px-5"
                    >
                      Suivant
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={handleAddToCart}
                      disabled={!selectedProtein || !selectedGlucide || selectedSauces.length === 0}
                      className="ghost-btn justify-center bg-primary text-primary-foreground border-primary disabled:opacity-40 disabled:pointer-events-none !py-2.5 !px-5"
                    >
                      <ShoppingBag className="h-4 w-4" />
                      Ajouter au panier
                    </button>
                  )}
                </div>
              </div>

              {/* Desktop Sticky Summary Sidebar */}
              <aside className="hidden lg:block sticky top-24 rounded-3xl border border-primary/20 bg-primary text-primary-foreground p-6 shadow-xl overflow-hidden relative">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.15),transparent_60%)]" aria-hidden />
                <div className="relative">
                  <div className="flex items-center justify-between border-b border-primary-foreground/10 pb-4 mb-4">
                    <span className="micro-label !text-primary-foreground/92 dark:!text-primary-foreground/92">Ton assiette</span>
                    <button
                      type="button"
                      onClick={resetSelections}
                      className="text-xs text-primary-foreground/85 hover:text-primary-foreground underline"
                    >
                      Réinitialiser
                    </button>
                  </div>

                  {/* Selected items list */}
                  <div className="space-y-4 mb-6">
                    {/* Protein */}
                    {selectedProtein ? (
                      <div className="flex items-center gap-3">
                        <div className="h-12 w-12 rounded-xl overflow-hidden border border-white/10 shrink-0">
                          <img src={selectedProtein.image} alt={selectedProtein.name} className="h-full w-full object-cover" />
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="text-[10px] uppercase tracking-wider text-primary-foreground/60 leading-none">Protéine</p>
                          <h4 className="font-semibold text-sm truncate mt-1">{selectedProtein.name}</h4>
                          <p className="mt-1 text-xs text-primary-foreground/75 font-mono">
                            {proteinGrams}g · {proteinPrice} DH
                          </p>
                        </div>
                      </div>
                    ) : (
                      <p className="text-xs text-primary-foreground/65 italic">Aucune protéine choisie</p>
                    )}

                    {/* Glucide */}
                    {selectedGlucide ? (
                      <div className="flex items-center gap-3 border-t border-primary-foreground/10 pt-3">
                        {selectedGlucide.image ? (
                          <div className="h-12 w-12 rounded-xl overflow-hidden border border-white/10 shrink-0">
                            <img src={selectedGlucide.image} alt={selectedGlucide.name} className="h-full w-full object-cover" />
                          </div>
                        ) : (
                          <div className="h-12 w-12 rounded-xl border border-dashed border-primary-foreground/20 bg-primary-foreground/8 flex items-center justify-center shrink-0">
                            <span className="text-[10px] text-primary-foreground/60">Veg</span>
                          </div>
                        )}
                        <div className="min-w-0 flex-1">
                          <p className="text-[10px] uppercase tracking-wider text-primary-foreground/60 leading-none">Glucide</p>
                          <h4 className="font-semibold text-sm truncate mt-1">{selectedGlucide.name}</h4>                          <p className="mt-1 text-xs text-primary-foreground/75 font-mono">
                            {glucideGrams}g{glucideExtra > 0 ? ` ? +${glucideExtra} DH` : ""}
                          </p></div>
                      </div>
                    ) : (
                      <p className="text-xs text-primary-foreground/65 italic border-t border-primary-foreground/10 pt-3">Aucun glucide choisi</p>
                    )}

                    {/* Veggies */}
                    <div className="border-t border-primary-foreground/10 pt-3">
                      <div className="mb-2 flex items-center justify-between gap-3">
                        <p className="text-[10px] uppercase tracking-wider text-primary-foreground/60 leading-none">Légumes</p>
                        {legumeExtra > 0 && (
                          <span className="text-[10px] font-mono font-bold text-primary-foreground/90 bg-primary-foreground/10 px-2 py-0.5 rounded-full">
                            +{legumeExtra} DH
                          </span>
                        )}
                      </div>
                      {selectedLegumes.length > 0 ? (
                        <div className="flex flex-wrap gap-2">
                          {selectedLegumes.map((l) => (
                            <div key={l.id} className="flex items-center gap-1.5 bg-primary-foreground/10 rounded-lg p-1.5 pr-2">
                              <img src={l.image} alt={l.name} className="h-5 w-5 rounded-md object-cover" />
                              <span className="text-xs font-medium">{l.name}</span>
                            </div>
                          ))}
                        </div>
                      ) : (
                        <p className="text-xs text-primary-foreground/65 italic">Aucun légume choisi</p>
                      )}
                      <p className="mt-2 text-[11px] text-primary-foreground/65">
                        Les 2 premiers sont inclus, puis 6 DH par légume supplémentaire.
                      </p>
                    </div>

                    {/* Sauce */}
                    {selectedSauces.length > 0 ? (
                      <div className="border-t border-primary-foreground/10 pt-3">
                        <p className="text-[10px] uppercase tracking-wider text-primary-foreground/60 leading-none">Sauces</p>
                        <h4 className="font-semibold text-sm mt-1">
                          {selectedSauces.map((sauce) => sauce.name).join(", ")}
                        </h4>
                        {sauceExtra > 0 && (
                          <p className="mt-1 text-xs text-primary-foreground/75">
                            Supplément sauces : +{sauceExtra} DH
                          </p>
                        )}
                      </div>
                    ) : (
                      <p className="text-xs text-primary-foreground/65 italic border-t border-primary-foreground/10 pt-3">Aucune sauce choisie</p>
                    )}

                    {/* Toppings */}
                    {selectedToppings.length > 0 && (
                      <div className="border-t border-primary-foreground/10 pt-3">
                        <p className="text-[10px] uppercase tracking-wider text-primary-foreground/60 leading-none mb-2">Extras</p>
                        <div className="flex flex-wrap gap-1.5">
                          {selectedToppings.map((t) => (
                            <span key={t.id} className="text-xs bg-primary-foreground/10 rounded-full px-2.5 py-0.5">
                              {t.name} (+{t.price} DH)
                            </span>
                          ))}
                        </div>
                      </div>
                    )}

                  </div>

                  {/* Summary Pricing */}
                  <div className="border-t border-primary-foreground/10 pt-4 mb-5">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-primary-foreground/75">Prix Total</span>
                      <span className="font-mono text-2xl font-bold">{totalPrice} DH</span>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={handleAddToCart}
                    disabled={!selectedProtein || !selectedGlucide || selectedSauces.length === 0}
                    className="w-full flex items-center justify-center gap-2 bg-white text-black font-semibold py-3 px-4 rounded-xl transition-all duration-300 hover:bg-white/90 disabled:opacity-45 disabled:pointer-events-none"
                  >
                    Commander l'assiette
                  </button>
                </div>
              </aside>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Sticky Bottom Summary Drawer */}
      <div className="lg:hidden fixed bottom-0 inset-x-0 z-30 bg-primary text-primary-foreground border-t border-primary-foreground/10 rounded-t-3xl shadow-[0_-8px_30px_rgba(0,0,0,0.2)] p-4 transition-all duration-300">
        <div className="flex items-center justify-between">
          <div onClick={() => setDrawerOpen((o) => !o)} className="cursor-pointer">
            <span className="block text-[10px] uppercase tracking-wider text-primary-foreground/65">Assiette sur mesure</span>
            <div className="flex items-center gap-1.5 mt-0.5">
              <span className="font-mono text-lg font-bold">{totalPrice} DH</span>
              <span className="text-[10px] bg-primary-foreground/10 px-2 py-0.5 rounded-full">
                {selectedProtein ? "1" : "0"}/1 P ? {selectedGlucide ? "1" : "0"}/1 G ? {selectedLegumes.length} L ? {selectedSauceCount}/2 S
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setDrawerOpen((o) => !o)}
              className="text-xs border border-primary-foreground/20 bg-primary-foreground/10 hover:bg-primary-foreground/15 text-primary-foreground rounded-lg px-3 py-2 transition-all"
            >
              {drawerOpen ? "Fermer" : "Détails"}
            </button>
            <button
              type="button"
              onClick={handleAddToCart}
              disabled={!selectedProtein || !selectedGlucide || selectedSauces.length === 0}
              className="bg-white text-black font-semibold text-xs py-2 px-4 rounded-lg transition-all disabled:opacity-40 disabled:pointer-events-none"
            >
              Commander
            </button>
          </div>
        </div>

        {/* Sliding drawer content */}
        {drawerOpen && (
          <div className="mt-4 border-t border-primary-foreground/10 pt-4 max-h-[60vh] overflow-y-auto space-y-4 animate-in slide-in-from-bottom duration-300">
            <div className="flex justify-between items-center">
              <h4 className="font-serif text-base font-bold">Votre composition</h4>
              <button
                type="button"
                onClick={resetSelections}
                className="text-xs text-primary-foreground/65 hover:text-primary-foreground underline"
              >
                Tout effacer
              </button>
            </div>

            {/* Protein */}
            <div className="flex items-center justify-between text-sm">
              <span className="text-primary-foreground/75">Protéine :</span>
              <span className="font-medium text-right max-w-[200px] truncate">
                {selectedProtein ? `${selectedProtein.name} (${proteinGrams}g, ${proteinPrice} DH)` : "Aucune"}
              </span>
            </div>

            {/* Glucide */}
            <div className="flex items-center justify-between text-sm">
              <span className="text-primary-foreground/75">Glucide :</span>
              <span className="font-medium">
                {selectedGlucide ? `${selectedGlucide.name}${selectedGlucide.extraPrice > 0 ? ` (+${selectedGlucide.extraPrice} DH)` : ""}` : "Aucun"}
              </span>
            </div>

            {/* Veggies */}
            <div className="flex items-center justify-between text-sm">
              <span className="text-primary-foreground/75">Légumes :</span>
              <span className="font-medium text-right max-w-[200px] truncate">
                {selectedLegumes.map((l) => l.name).join(", ") || "Aucun"}
              </span>
            </div>

            {/* Sauce */}
            <div className="flex items-center justify-between text-sm">
              <span className="text-primary-foreground/75">Sauces :</span>
              <span className="font-medium text-right max-w-[200px] truncate">
                {selectedSauces.length > 0 ? selectedSauces.map((sauce) => sauce.name).join(", ") : "Aucune"}
              </span>
            </div>
            {sauceExtra > 0 && (
              <div className="flex items-center justify-between text-sm">
                <span className="text-primary-foreground/75">Supplément sauces :</span>
                <span className="font-medium">+{sauceExtra} DH</span>
              </div>
            )}

            {/* Toppings */}
            {selectedToppings.length > 0 && (
              <div className="flex items-center justify-between text-sm">
                <span className="text-primary-foreground/75">Extras :</span>
                <span className="font-medium text-right max-w-[200px] truncate">
                  {selectedToppings.map((t) => t.name).join(", ")}
                </span>
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
