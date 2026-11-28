import { useEffect, useRef, useState } from "react";
import heroImg from "@/assets/hero-salmon.jpg";
import beefImg from "@/assets/meal-beef.jpg";
import bowlImg from "@/assets/meal-bowl.jpg";
import chickenImg from "@/assets/meal-chicken.jpg";
import { useCountUp } from "./use-count-up";

const HERO_ITEMS = [
  {
    id: "014",
    img: heroImg,
    title: "Saumon grille, riz sauvage",
    macros: { kcal: 487, p: 42, c: 38, f: 14 },
  },
  {
    id: "021",
    img: beefImg,
    title: "Boeuf epice, patates douces",
    macros: { kcal: 512, p: 48, c: 45, f: 16 },
  },
  {
    id: "033",
    img: bowlImg,
    title: "Poke bowl vegetarien",
    macros: { kcal: 420, p: 22, c: 55, f: 12 },
  },
  {
    id: "008",
    img: chickenImg,
    title: "Poulet roti, quinoa",
    macros: { kcal: 450, p: 45, c: 35, f: 11 },
  },
];

export function Hero({ onOpenCustomOrder }: { onOpenCustomOrder?: () => void }) {
  const imgRef = useRef<HTMLDivElement>(null);
  const [offset, setOffset] = useState(0);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const y = window.scrollY;
        if (y < window.innerHeight) setOffset(y * 0.4);
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_ITEMS.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const activeItem = HERO_ITEMS[activeIndex];

  const kcal = useCountUp(activeItem.macros.kcal, { duration: 1300 });
  const p = useCountUp(activeItem.macros.p, { duration: 1300 });
  const c = useCountUp(activeItem.macros.c, { duration: 1300 });
  const f = useCountUp(activeItem.macros.f, { duration: 1300 });

  return (
    <section className="relative min-h-[100svh] w-full overflow-hidden pt-16">
      <div className="relative grid min-h-[calc(100svh-4rem)] lg:grid-cols-[55fr_45fr]">
        <div
          ref={imgRef}
          className="relative grain overflow-hidden lg:min-h-full lg:border-r hairline min-h-[45svh] sm:min-h-[55svh]"
        >
          <div
            className="absolute inset-0 -top-[10%] -bottom-[10%] will-change-transform"
            style={{ transform: `translate3d(0, ${offset}px, 0)` }}
          >
            {HERO_ITEMS.map((item, idx) => (
              <img
                key={item.id}
                src={item.img}
                alt={item.title}
                className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-1000 ease-in-out ${
                  idx === activeIndex ? "opacity-100" : "opacity-0"
                }`}
                fetchPriority={idx === 0 ? "high" : "auto"}
              />
            ))}
          </div>
          <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-background/10 to-transparent lg:hidden" />
          <div className="absolute left-6 top-6 chip text-foreground transition-all duration-500 lg:left-8 lg:top-8">
            <span className="h-1.5 w-1.5 rounded-full bg-primary animate-pulse" />
            Plat {activeItem.id} · {activeItem.title}
          </div>
        </div>

        <div className="relative flex flex-col justify-between px-6 py-10 lg:px-14 lg:py-16">
          <div className="micro-label">KitchenFit - precision nutritionnelle</div>

          <div className="mt-10 lg:mt-0">
            <h1 className="hero-headline text-balance">
              Repas <span className="italic text-primary">healthy</span>,
              <br />
              livres.
            </h1>

            <p className="mt-8 max-w-[36ch] text-[15px] leading-relaxed text-muted-foreground text-pretty lg:text-[17px]">
              Tes macros, nos recettes. Cuisines frais, scelles sous vide, livres en 24h. Prets en 3 minutes.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href="/custom-order"
                onClick={(event) => {
                  if (onOpenCustomOrder) {
                    event.preventDefault();
                    onOpenCustomOrder();
                  }
                }}
                className="chip !border-primary/25 !bg-primary/10 !px-4 !py-2 text-foreground transition-transform duration-300 hover:-translate-y-0.5 hover:!bg-primary/16"
              >
                <span className="h-2 w-2 rounded-full bg-accent" />
                Nouveau: compose ton plat ingredient par ingredient
              </a>
            </div>

            <div className="mt-10 border-t border-b hairline py-5">
              <div className="micro-label mb-3">Profil nutritionnel · par repas</div>
              <div className="tabular flex flex-wrap items-baseline gap-x-7 gap-y-2">
                <Stat label="kcal" value={kcal} big />
                <Divider />
                <Stat label="P" value={p} suffix="g" />
                <Divider />
                <Stat label="C" value={c} suffix="g" />
                <Divider />
                <Stat label="F" value={f} suffix="g" />
              </div>
            </div>

            <div className="mt-9 flex flex-wrap items-center gap-5">
              <a href="#programmes" className="ghost-btn btn-cta border-primary bg-primary text-primary-foreground">
                Voir les programmes
                <span aria-hidden>→</span>
              </a>
              <a
                href="/custom-order"
                onClick={(event) => {
                  if (onOpenCustomOrder) {
                    event.preventDefault();
                    onOpenCustomOrder();
                  }
                }}
                className="ghost-btn border-primary/25 text-foreground hover:bg-primary hover:text-primary-foreground"
              >
                Composer mon plat
                <span aria-hidden>→</span>
              </a>
              <div className="flex items-center gap-2 text-[13px] text-muted-foreground">
                <span className="h-2 w-2 rounded-full bg-primary" />
                plusieurs clients aiment le service
              </div>
            </div>
          </div>

          <div className="mt-15 flex items-end justify-between text-[11px] uppercase tracking-[0.22em] text-muted-foreground lg:mt-5">
            <a
              href="#livraison"
              className="transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
            >
              Tanger · Maroc
            </a>
            <span className="hidden lg:inline">↓ scroll</span>
          </div>
        </div>
      </div>
    </section>
  );
}

function Stat({ label, value, suffix, big = false }: { label: string; value: number; suffix?: string; big?: boolean }) {
  return (
    <div className="flex items-baseline gap-1.5">
      <span className={big ? "text-4xl font-medium tracking-tight lg:text-5xl" : "text-2xl font-medium lg:text-3xl"}>
        {value}
        {suffix}
      </span>
      <span className="text-[11px] uppercase tracking-[0.18em] text-muted-foreground">{label}</span>
    </div>
  );
}

function Divider() {
  return <span className="h-5 w-px bg-border" aria-hidden />;
}
