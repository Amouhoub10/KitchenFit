import { useState } from "react";
import { useInView } from "./use-count-up";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import salmon from "@/assets/hero-salmon.jpg";
import chicken from "@/assets/meal-chicken.jpg";
import tuna from "@/assets/meal-tuna.jpg";
import beef from "@/assets/meal-beef.jpg";
import eggs from "@/assets/meal-eggs.jpg";
import bowl from "@/assets/meal-bowl.jpg";
import { useCart } from "@/components/cart-provider";

type Meal = {
  id: string;
  plate: string;
  name: string;
  tag: string;
  img: string;
  kcal: number;
  p: number;
  c: number;
  f: number;
  description: string;
  ingredients: string[];
  prepTime: string;
  allergens?: string;
  featured?: boolean;
};

const meals: Meal[] = [
  {
    id: "m1",
    plate: "01",
    name: "Saumon grillé, riz sauvage",
    tag: "Performance",
    img: salmon,
    kcal: 487,
    p: 42,
    c: 38,
    f: 14,
    featured: true,
    description:
      "Filet de saumon atlantique grillé, riz sauvage et broccolini rôtis au citron. Ratio protéines optimal pour la récupération post-entraînement.",
    ingredients: ["Saumon atlantique", "Riz sauvage", "Broccolini", "Citron", "Huile d'olive", "Sel de mer"],
    prepTime: "3 min · four ou micro-ondes",
    allergens: "Poisson",
  },
  {
    id: "m2",
    plate: "02",
    name: "Poulet, quinoa, patate douce",
    tag: "Lean",
    img: chicken,
    kcal: 512,
    p: 48,
    c: 44,
    f: 12,
    description:
      "Blanc de poulet fermier, quinoa tricolore et patate douce rôtie. Faible en gras, riche en protéines complètes.",
    ingredients: ["Poulet fermier", "Quinoa tricolore", "Patate douce", "Romarin", "Ail"],
    prepTime: "3 min · micro-ondes",
  },
  {
    id: "m3",
    plate: "03",
    name: "Thon mi-cuit, soba, edamame",
    tag: "Récupération",
    img: tuna,
    kcal: 538,
    p: 44,
    c: 52,
    f: 16,
    description:
      "Thon rouge mi-cuit, nouilles soba au sésame et edamame. Oméga-3 et glucides à index glycémique modéré.",
    ingredients: ["Thon rouge", "Soba", "Edamame", "Sésame", "Sauce tamari"],
    prepTime: "2 min · cru ou micro-ondes",
    allergens: "Poisson, gluten, soja",
  },
  {
    id: "m4",
    plate: "04",
    name: "Filet de bœuf, légumes rôtis",
    tag: "Prise de masse",
    img: beef,
    kcal: 612,
    p: 52,
    c: 28,
    f: 28,
    description:
      "Filet de bœuf tendre, légumes de saison rôtis et jus réduit. Apport calorique élevé pour les phases de surplus.",
    ingredients: ["Bœuf", "Courgette", "Poivron", "Oignon rouge", "Thym"],
    prepTime: "4 min · four",
  },
  {
    id: "m5",
    plate: "05",
    name: "Œufs pochés, avocat, sourdough",
    tag: "Matin",
    img: eggs,
    kcal: 421,
    p: 24,
    c: 36,
    f: 22,
    description:
      "Œufs pochés, avocat crémeux et pain au levain grillé. Petit-déjeuner équilibré, riche en graisses saines.",
    ingredients: ["Œufs bio", "Avocat", "Pain au levain", "Piment d'Espelette"],
    prepTime: "2 min · micro-ondes",
    allergens: "Œufs, gluten",
  },
  {
    id: "m6",
    plate: "06",
    name: "Bowl chou-fleur, pois chiches",
    tag: "Plant-based",
    img: bowl,
    kcal: 458,
    p: 22,
    c: 58,
    f: 16,
    description:
      "Riz de chou-fleur, pois chiches rôtis et tahini. 100 % végétal, fibres et protéines végétales complètes.",
    ingredients: ["Chou-fleur", "Pois chiches", "Tahini", "Citron", "Cumin"],
    prepTime: "3 min · micro-ondes",
    allergens: "Sésame",
  },
  {
    id: "m7",
    plate: "07",
    name: "Dinde, patate douce, haricots verts",
    tag: "Lean",
    img: chicken,
    kcal: 445,
    p: 46,
    c: 40,
    f: 10,
    description:
      "Escalope de dinde, patate douce et haricots verts vapeur. Option légère pour les jours de déficit calorique.",
    ingredients: ["Dinde", "Patate douce", "Haricots verts", "Herbes de Provence"],
    prepTime: "3 min · micro-ondes",
  },
  {
    id: "m8",
    plate: "08",
    name: "Crevettes, riz jasmin, pak choï",
    tag: "Performance",
    img: tuna,
    kcal: 402,
    p: 38,
    c: 48,
    f: 8,
    description:
      "Crevettes sautées, riz jasmin parfumé et pak choï wok. Léger, rapide à digérer avant une séance.",
    ingredients: ["Crevettes", "Riz jasmin", "Pak choï", "Gingembre", "Sauce soja"],
    prepTime: "2 min · micro-ondes",
    allergens: "Crustacés, soja",
  },
];

export function MealGrid() {
  const { ref, inView } = useInView<HTMLDivElement>();
  const [selected, setSelected] = useState<Meal | null>(null);

  return (
    <section id="repas" ref={ref} className={`relative py-28 lg:py-36 bg-surface fade-up ${inView ? "in" : ""}`}>
      <div className="mx-auto max-w-[1200px] px-6 lg:px-10">
        <div className="mb-10 lg:mb-12">
          <div className="micro-label">La carte</div>
          <h2 className="mt-4 text-[clamp(34px,4.5vw,60px)] leading-[0.96] font-serif">Notre menu.</h2>
          <p className="mt-4 max-w-[48ch] text-[15px] text-muted-foreground">
            Cliquez sur un plat pour voir le détail. Le saumon est notre signature de la semaine.
          </p>
        </div>

        {/*
          Stable bento: featured m1 spans 2×2 top-left; others fill in DOM order.
          lg: 4 cols × fixed row height — no manual col-start / tilts.
        */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4 lg:grid-flow-dense lg:auto-rows-[minmax(252px,auto)] lg:gap-5">
          {meals.map((m, i) => (
            <MealCard key={m.id} meal={m} index={i} onOpen={() => setSelected(m)} />
          ))}
        </div>
      </div>

      <MealDetailDialog meal={selected} onClose={() => setSelected(null)} />
    </section>
  );
}

function MealDetailDialog({ meal, onClose }: { meal: Meal | null; onClose: () => void }) {
  const { addItem } = useCart();
  if (!meal) return null;

  const total = meal.p * 4 + meal.c * 4 + meal.f * 9;

  return (
    <Dialog open={!!meal} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="max-h-[min(88vh,640px)] w-[calc(100%-2rem)] max-w-[400px] gap-0 overflow-hidden overflow-y-auto p-0 sm:rounded-xl border hairline">
        <div className="relative h-36 shrink-0 overflow-hidden sm:h-40">
          <img src={meal.img} alt={meal.name} className="h-full w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
          <span className="absolute bottom-3 left-3 chip !bg-black/50 !text-white !border-white/25 text-[10px]">
            {meal.tag} · {meal.kcal} kcal
          </span>
        </div>

        <div className="space-y-4 p-4 sm:p-5">
          <DialogHeader className="space-y-1.5 text-left">
            <p className="font-mono text-[10px] tracking-[0.24em] text-muted-foreground uppercase">Plat {meal.plate}</p>
            <DialogTitle className="font-serif text-xl leading-snug pr-6">{meal.name}</DialogTitle>
            <DialogDescription className="text-[13px] leading-relaxed line-clamp-3">{meal.description}</DialogDescription>
          </DialogHeader>

          <div className="grid grid-cols-4 gap-2 rounded-lg border hairline p-3 tabular text-center">
            <MacroStat label="kcal" value={meal.kcal} highlight />
            <MacroStat label="P" value={meal.p} unit="g" />
            <MacroStat label="C" value={meal.c} unit="g" />
            <MacroStat label="F" value={meal.f} unit="g" />
          </div>

          <div>
            <p className="micro-label mb-2">Ingrédients</p>
            <p className="text-[12px] leading-relaxed text-muted-foreground">{meal.ingredients.join(" · ")}</p>
          </div>

          <div className="flex flex-wrap gap-x-3 gap-y-1 border-t hairline pt-3 text-[11px] text-muted-foreground">
            <span>{meal.prepTime}</span>
            {meal.allergens && <span>· {meal.allergens}</span>}
            <span className="tabular">
              · {Math.round((meal.p * 4) / total * 100)}% P / {Math.round((meal.c * 4) / total * 100)}% C /{" "}
              {Math.round((meal.f * 9) / total * 100)}% F
            </span>
          </div>

          <button
            type="button"
            className="ghost-btn w-full justify-center !py-2.5 text-[13px] bg-primary text-primary-foreground border-primary"
            onClick={() => {
              addItem({
                key: `meal:${meal.id}`,
                title: meal.name,
                subtitle: `${meal.kcal} kcal · ${meal.tag}`,
                details: [`P ${meal.p}g`, `C ${meal.c}g`, `F ${meal.f}g`],
                image: meal.img,
              });
              onClose();
            }}
          >
            + Ajouter au panier
          </button>
        </div>
      </DialogContent>
    </Dialog>
  );
}

function MacroStat({
  label,
  value,
  unit,
  highlight = false,
}: {
  label: string;
  value: number;
  unit?: string;
  highlight?: boolean;
}) {
  return (
    <div>
      <p className="micro-label !text-[9px] mb-0.5">{label}</p>
      <p className={`font-medium ${highlight ? "text-lg text-primary" : "text-sm"}`}>
        {value}
        {unit}
      </p>
    </div>
  );
}

function MealCard({ meal, index, onOpen }: { meal: Meal; index: number; onOpen: () => void }) {
  const featured = meal.featured === true;

  return (
    <article
      role="button"
      tabIndex={0}
      onClick={onOpen}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onOpen();
        }
      }}
      className={[
        "group relative flex h-full min-h-[268px] flex-col overflow-hidden rounded-xl border hairline bg-background cursor-pointer",
        "shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
        featured ? "sm:col-span-2 lg:col-span-2 lg:row-span-2 lg:min-h-[524px]" : "",
      ].join(" ")}
      style={{ animationDelay: `${index * 60}ms` }}
    >
      <img
        src={meal.img}
        alt=""
        aria-hidden
        loading="lazy"
        className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black via-black/35 to-black/10" />

      <div className="relative z-10 flex items-start justify-between gap-2 p-3.5">
        <span className="font-mono text-[10px] tracking-[0.2em] text-white/80">{meal.plate}</span>
        <span className="chip !border-white/20 !bg-black/50 !text-white text-[10px] backdrop-blur-sm">{meal.tag}</span>
      </div>

      <div className="relative z-10 mt-auto bg-black/65 p-3.5 backdrop-blur-sm sm:p-4">
        <p className="mb-1 font-mono text-[10px] tabular text-white/75">{meal.kcal} kcal</p>
        <h3
          className={[
            "font-serif leading-snug text-white",
            featured ? "text-[1.35rem] sm:text-[1.65rem] lg:text-[1.85rem]" : "text-[1.1rem] sm:text-[1.2rem]",
          ].join(" ")}
        >
          {meal.name}
        </h3>
        <div className="mt-2.5 flex items-center justify-between gap-2 border-t border-white/15 pt-2.5">
          <p className="text-[11px] tabular text-white/80">
            P {meal.p} · C {meal.c} · F {meal.f}
          </p>
          <span className="text-[10px] uppercase tracking-wider text-white/60 group-hover:text-primary">
            Voir →
          </span>
        </div>
      </div>
    </article>
  );
}
