import { useState } from "react";
import { useInView } from "./use-count-up";
import salmon from "@/assets/hero-salmon.jpg";
import chicken from "@/assets/meal-chicken.jpg";
import tuna from "@/assets/meal-tuna.jpg";
import beef from "@/assets/meal-beef.jpg";
import eggs from "@/assets/meal-eggs.jpg";
import bowl from "@/assets/meal-bowl.jpg";

type Meal = {
  id: string;
  name: string;
  tag: string;
  img: string;
  kcal: number;
  p: number;
  c: number;
  f: number;
  span: string;
};

const meals: Meal[] = [
  { id: "m1", name: "Saumon grillé, riz sauvage",      tag: "Performance", img: salmon,  kcal: 487, p: 42, c: 38, f: 14, span: "lg:col-span-2 lg:row-span-2" },
  { id: "m2", name: "Poulet, quinoa, patate douce",    tag: "Lean",        img: chicken, kcal: 512, p: 48, c: 44, f: 12, span: "" },
  { id: "m3", name: "Thon mi-cuit, soba, edamame",     tag: "Récupération",img: tuna,    kcal: 538, p: 44, c: 52, f: 16, span: "" },
  { id: "m4", name: "Filet de bœuf, légumes rôtis",    tag: "Prise de masse",img: beef,  kcal: 612, p: 52, c: 28, f: 28, span: "" },
  { id: "m5", name: "Œufs pochés, avocat, sourdough",  tag: "Matin",       img: eggs,    kcal: 421, p: 24, c: 36, f: 22, span: "lg:col-span-2" },
  { id: "m6", name: "Bowl chou-fleur, pois chiches",   tag: "Plant-based", img: bowl,    kcal: 458, p: 22, c: 58, f: 16, span: "" },
];

export function MealGrid() {
  const { ref, inView } = useInView<HTMLDivElement>();

  return (
    <section id="repas" ref={ref} className={`relative py-28 lg:py-36 bg-surface fade-up ${inView ? "in" : ""}`}>
      <div className="mx-auto max-w-[1400px] px-6 lg:px-10">
        <div className="flex items-end justify-between flex-wrap gap-6 mb-14">
          <div>
            <div className="micro-label">La carte</div>
            <h2 className="mt-4 text-[clamp(38px,5vw,68px)] leading-[0.96] font-serif">
              Le menu de la semaine.
            </h2>
          </div>
          <a href="#" className="ghost-btn text-foreground">
            Voir les 28 recettes <span aria-hidden>→</span>
          </a>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 auto-rows-[260px] lg:auto-rows-[300px] gap-4 lg:gap-6">
          {meals.map((m, i) => (
            <MealCard key={m.id} meal={m} index={i} className={m.span} />
          ))}
        </div>
      </div>
    </section>
  );
}

function MealCard({ meal, index, className = "" }: { meal: Meal; index: number; className?: string }) {
  const [hover, setHover] = useState(false);
  const total = meal.p * 4 + meal.c * 4 + meal.f * 9;
  const pPct = (meal.p * 4) / total;
  const cPct = (meal.c * 4) / total;
  const fPct = (meal.f * 9) / total;

  // donut math (circumference 2πr, r=42 → 263.89)
  const C = 2 * Math.PI * 42;
  const segP = pPct * C;
  const segC = cPct * C;
  const segF = fPct * C;

  return (
    <article
      className={`group relative overflow-hidden rounded-xl border hairline lift-shadow bg-background ${className}`}
      style={{ animationDelay: `${index * 80}ms` }}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
    >
      <img
        src={meal.img}
        alt={meal.name}
        loading="lazy"
        className={`absolute inset-0 h-full w-full object-cover transition-all duration-500 ${
          hover ? "scale-[1.04] blur-[3px] brightness-75 saturate-[0.85]" : ""
        }`}
      />

      {/* base scrim */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent" />

      {/* top chips */}
      <div className="absolute top-3 left-3 right-3 flex items-start justify-between gap-2">
        <span className="chip !bg-black/40 !text-white !border-white/20 backdrop-blur">
          {meal.tag}
        </span>
        <span
          className={`chip !bg-black/40 !text-white !border-white/20 tabular transition-all duration-500 ${
            hover ? "translate-y-1 opacity-0" : "translate-y-0 opacity-100"
          }`}
        >
          P·{meal.p} C·{meal.c} F·{meal.f}
        </span>
      </div>

      {/* Nutrition lens */}
      <div
        className={`absolute inset-0 flex items-center justify-center transition-opacity duration-500 ${
          hover ? "opacity-100" : "opacity-0"
        }`}
      >
        <div className="relative">
          <svg width="180" height="180" viewBox="0 0 100 100" className="rotate-[-90deg]">
            <circle cx="50" cy="50" r="42" fill="none" stroke="rgba(255,255,255,0.12)" strokeWidth="6" />
            <circle
              cx="50" cy="50" r="42" fill="none"
              stroke="#A8D4A0" strokeWidth="6" strokeDasharray={`${segP} ${C - segP}`} strokeDashoffset="0"
              style={{ transition: "stroke-dasharray 600ms ease" }}
            />
            <circle
              cx="50" cy="50" r="42" fill="none"
              stroke="#C97D3A" strokeWidth="6"
              strokeDasharray={`${segC} ${C - segC}`} strokeDashoffset={-segP}
            />
            <circle
              cx="50" cy="50" r="42" fill="none"
              stroke="#F4F0E6" strokeWidth="6"
              strokeDasharray={`${segF} ${C - segF}`} strokeDashoffset={-(segP + segC)}
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center text-white tabular">
            <div className="text-[11px] uppercase tracking-[0.22em] opacity-70">kcal</div>
            <div className="text-3xl font-medium">{meal.kcal}</div>
          </div>
          <div className="mt-4 flex justify-center gap-4 text-[11px] uppercase tracking-[0.16em] text-white/90">
            <span><i className="inline-block h-2 w-2 rounded-full mr-1.5 align-middle" style={{background:"#A8D4A0"}}/>P {meal.p}g</span>
            <span><i className="inline-block h-2 w-2 rounded-full mr-1.5 align-middle" style={{background:"#C97D3A"}}/>C {meal.c}g</span>
            <span><i className="inline-block h-2 w-2 rounded-full mr-1.5 align-middle" style={{background:"#F4F0E6"}}/>F {meal.f}g</span>
          </div>
        </div>
      </div>

      {/* bottom title + add */}
      <div className="absolute left-0 right-0 bottom-0 p-4 lg:p-5 flex items-end justify-between gap-3">
        <h3 className="font-serif text-white text-[20px] lg:text-[24px] leading-tight max-w-[80%] text-balance">
          {meal.name}
        </h3>
        <button
          aria-label={`Ajouter ${meal.name}`}
          className="shrink-0 h-9 px-3 rounded-full border border-white/30 bg-white/10 backdrop-blur text-white text-[12px] tracking-wider hover:bg-primary hover:text-primary-foreground hover:border-primary transition-colors"
        >
          + Ajouter
        </button>
      </div>
    </article>
  );
}
