import { useEffect, useRef, useState } from "react";
import heroImg from "@/assets/hero-salmon.jpg";
import { useCountUp } from "./use-count-up";

export function Hero() {
  const imgRef = useRef<HTMLDivElement>(null);
  const [offset, setOffset] = useState(0);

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

  const kcal = useCountUp(487, { duration: 1300 });
  const p = useCountUp(42, { duration: 1300 });
  const c = useCountUp(38, { duration: 1300 });
  const f = useCountUp(14, { duration: 1300 });

  return (
    <section className="relative min-h-[100svh] w-full overflow-hidden pt-16">
      <div className="relative grid lg:grid-cols-[55fr_45fr] min-h-[calc(100svh-4rem)]">
        {/* LEFT — hero photo */}
        <div
          ref={imgRef}
          className="relative grain overflow-hidden lg:border-r hairline min-h-[60svh] lg:min-h-full"
        >
          <div
            className="absolute inset-0 -top-[10%] -bottom-[10%] will-change-transform"
            style={{ transform: `translate3d(0, ${offset}px, 0)` }}
          >
            <img
              src={heroImg}
              alt="Filet de saumon grillé, riz sauvage, broccolini"
              className="h-full w-full object-cover"
              fetchPriority="high"
            />
          </div>
          <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-background/10 to-transparent lg:hidden" />
          <div className="absolute top-6 left-6 lg:top-8 lg:left-8 chip text-foreground">
            <span className="h-1.5 w-1.5 rounded-full bg-primary animate-pulse" />
            Plat 014 · Saumon grillé, riz sauvage
          </div>
        </div>

        {/* RIGHT — content */}
        <div className="relative flex flex-col justify-between px-6 lg:px-14 py-10 lg:py-16">
          <div className="micro-label">KitchenFit — précision nutritionnelle</div>

          <div className="mt-10 lg:mt-0">
            <h1 className="hero-headline text-balance">
              Repas <span className="italic text-primary">healthy</span>,<br />
              livrés.
            </h1>

            <p className="mt-8 max-w-[36ch] text-[15px] lg:text-[17px] leading-relaxed text-muted-foreground text-pretty">
              Tes macros, nos recettes. Cuisinés frais, scellés sous vide,
              livrés en 24h. Prêts en 3 minutes.
            </p>

            {/* macro ticker */}
            <div className="mt-10 border-t border-b hairline py-5">
              <div className="micro-label mb-3">Profil nutritionnel · par repas</div>
              <div className="flex items-baseline flex-wrap gap-x-7 gap-y-2 tabular">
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
              <a href="#programmes" className="ghost-btn btn-cta bg-primary text-primary-foreground border-primary">
                Voir les programmes
                <span aria-hidden>→</span>
              </a>
              <div className="flex items-center gap-2 text-[13px] text-muted-foreground">
                <span className="h-2 w-2 rounded-full bg-primary" />
                412 clients actifs cette semaine
              </div>
            </div>
          </div>

          <div className="mt-12 lg:mt-0 flex items-end justify-between text-[11px] tracking-[0.22em] uppercase text-muted-foreground">
            <span>v.2026 · Paris · Lyon · Marseille</span>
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
      <span className={big ? "text-4xl lg:text-5xl font-medium tracking-tight" : "text-2xl lg:text-3xl font-medium"}>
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
